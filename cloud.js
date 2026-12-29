// ACCOUNTS: Google sign-in, and progress saved online with Firebase.
// Uses the state and helpers in app.js and today.js. Switched on by cloud_config.js.
//
// The browser always holds the working copy, so ticking never waits for the internet.
// To save, three copies are compared:
//   base   - the copy at the last save
//   mine   - the copy in this browser now
//   theirs - the copy online now, which another phone or laptop may have changed

const FIREBASE_SDK = 'https://www.gstatic.com/firebasejs/13.5.1/';
const SESSION_KEY = 'account_session_v1'; // { uid, name, email, photo, base }: whose progress is on the page
const PARKED_KEY = 'account_parked_v1';   // progress put aside: { guest: state, <uid>: { base, state } }

const SAVE_DELAY = 1500;      // quick ticks are saved together
const LOOK_AGAIN = 30000;     // coming back to the page looks for changes from other devices, at most this often
const NETWORK_LIMIT = 15000;
const RETRY_FIRST = 30000;    // doubles after every failure, up to RETRY_MAX
const RETRY_MAX = 600000;
const NETWORK_ERRORS = ['timeout', 'unavailable', 'unknown', 'auth/network-request-failed'];

let firebaseTools = null;     // promise of the Firebase tools, once they have been asked for
let isFirebaseLoading = false;
let accountStatus = 'saved';  // 'saved', 'saving', 'offline', 'problem' or 'signedout'
let accountNote = '';         // a message inside the account window
let accountBusy = '';         // 'in' while signing in, 'leaving' and then 'out' while signing out
let guestQuestion = null;     // { text, answer } while the question about unsaved progress is open

let isShowingState = false;
let runningSync = null;       // promise of the sync going on now
let waitingSync = null;       // promise of the one that starts right after it
let saveTimer = null;
let refreshTimer = null;
let failedSyncs = 0;
let lastLook = 0;

// ---------- Copies of the progress ----------

const isSame = (a, b) => JSON.stringify(a) === JSON.stringify(b);

// Puts a copy in one fixed layout, so that equal progress is always equal text.
// Broken values are dropped. Fields from a newer version of the site are kept.
function arrangeState(raw) {
  const { completedStriver, completedCustom, revise, cppWatched, javaWatched, config, ...newerFields } = raw;
  const list = value => (Array.isArray(value) ? value : []);
  const ids = value => [...new Set(value.filter(Number.isInteger))].sort((a, b) => a - b);
  const texts = value => list(value).filter(text => typeof text === 'string');

  const striverIds = ids(list(completedStriver).map(id => striverRetiredIds[id] || id));
  const customIds = ids(list(completedCustom).filter(id => !customRemovedIds.has(id)));
  const reviseEntries = (entries, solved) => {
    const result = {};
    solved.forEach(id => {
      const entry = entries && entries[id];
      if (!entry || !Number.isInteger(entry.last) || !Number.isInteger(entry.stage)) return;
      result[id] = { last: entry.last, stage: entry.stage };
      if (entry.old) result[id].old = true;
    });
    return result;
  };

  const rev = revise || {};
  const done = rev.doneToday || {};
  const cfg = config || {};
  return {
    ...newerFields,
    completedStriver: striverIds,
    completedCustom: customIds,
    revise: {
      STRIVER: reviseEntries(rev.STRIVER, striverIds),
      CUSTOM: reviseEntries(rev.CUSTOM, customIds),
      doneToday: { day: Number(done.day) || 0, STRIVER: Number(done.STRIVER) || 0, CUSTOM: Number(done.CUSTOM) || 0 }
    },
    cppWatched: [...new Set(texts(cppWatched))].sort(),
    javaWatched: [...new Set(texts(javaWatched))].sort(),
    config: {
      startDay: cleanDayNumbers([cfg.startDay])[0] || 1,
      zeroProblemDays: cleanDayNumbers(cfg.zeroProblemDays),
      oneProblemDays: cleanDayNumbers(cfg.oneProblemDays),
      striverTopicOrder: Array.isArray(cfg.striverTopicOrder) ? texts(cfg.striverTopicOrder) : undefined,
      customTopicOrder: Array.isArray(cfg.customTopicOrder) ? texts(cfg.customTopicOrder) : undefined
    }
  };
}

function emptyState() {
  return arrangeState({});
}

// What the page shows now
function pageState() {
  const { version, ...backup } = getFullBackup();
  return arrangeState({ ...backup, config: configToSave() });
}

// What is stored in this browser. Differs from the page when another tab has saved something.
function storedState() {
  const read = key => {
    try { return JSON.parse(localStorage.getItem(key)); } catch (e) { return null; }
  };
  return arrangeState({
    completedStriver: read(STORAGE_KEYS.COMPLETED_STRIVER),
    completedCustom: read(STORAGE_KEYS.COMPLETED_CUSTOM),
    revise: read(REVISE_KEY),
    cppWatched: read('cpp_revision_done_v1'),
    javaWatched: read('java_revision_done_v1'),
    config: configToSave(normalizeConfig(read(STORAGE_KEYS.CONFIG) || read(STORAGE_KEYS.CONFIG_V10)))
  });
}

function showState(state) {
  const { config, ...known } = readBackup({ backup: { ...state, config: { version: CONFIG_VERSION, ...state.config } } });
  if (isSame(arrangeState({ ...known, config: configToSave(normalizeConfig(config)) }), pageState())) return;

  isShowingState = true;
  applyBackup({ ...known, config: config });
  isShowingState = false;
}

// ---------- Joining two copies ----------

// Ticks and unticks made here are put on top of the copy online
function mergeList(base, mine, theirs) {
  const before = new Set(base);
  const now = new Set(mine);
  return [...theirs.filter(x => now.has(x) || !before.has(x)), ...mine.filter(x => !before.has(x))];
}

// The same for { key: value }. `choose` decides when both sides changed the same key; without it, this browser wins.
function mergeFields(base, mine, theirs, choose) {
  const result = { ...theirs };
  Object.keys({ ...base, ...mine }).forEach(key => {
    if (isSame(mine[key], base[key])) return;
    const bothChanged = theirs[key] !== undefined && !isSame(theirs[key], base[key]);
    if (mine[key] === undefined) delete result[key];
    else result[key] = choose && bothChanged ? choose(mine[key], theirs[key]) : mine[key];
  });
  return result;
}

const laterRevision = (a, b) => (b.last > a.last || (b.last === a.last && b.stage > a.stage) ? b : a);

function mergeDoneToday(base, mine, theirs) {
  if (isSame(mine, base)) return theirs;
  if (isSame(theirs, base)) return mine;
  if (mine.day !== theirs.day) return mine.day > theirs.day ? mine : theirs;
  return { day: mine.day, STRIVER: Math.max(mine.STRIVER, theirs.STRIVER), CUSTOM: Math.max(mine.CUSTOM, theirs.CUSTOM) };
}

function mergeStates(base, mine, theirs) {
  const revise = mode => mergeFields(base.revise[mode], mine.revise[mode], theirs.revise[mode], laterRevision);
  return arrangeState({
    ...theirs,
    completedStriver: mergeList(base.completedStriver, mine.completedStriver, theirs.completedStriver),
    completedCustom: mergeList(base.completedCustom, mine.completedCustom, theirs.completedCustom),
    revise: {
      STRIVER: revise('STRIVER'),
      CUSTOM: revise('CUSTOM'),
      doneToday: mergeDoneToday(base.revise.doneToday, mine.revise.doneToday, theirs.revise.doneToday)
    },
    cppWatched: mergeList(base.cppWatched, mine.cppWatched, theirs.cppWatched),
    javaWatched: mergeList(base.javaWatched, mine.javaWatched, theirs.javaWatched),
    config: mergeFields(base.config, mine.config, theirs.config)
  });
}

// ---------- What this browser remembers ----------

function readStored(key) {
  try { return JSON.parse(localStorage.getItem(key)); } catch (e) { return null; }
}

// Copies stored by an older version of the site can lack a newer field, so they are arranged on the way in
function readSession() {
  const session = readStored(SESSION_KEY);
  return session && { ...session, base: arrangeState(session.base) };
}

function readParked() {
  const parked = readStored(PARKED_KEY) || {};
  Object.keys(parked).forEach(key => {
    parked[key] = key === 'guest'
      ? arrangeState(parked.guest)
      : { base: arrangeState(parked[key].base), state: arrangeState(parked[key].state) };
  });
  return parked;
}

const store = (key, value) => localStorage.setItem(key, JSON.stringify(value));

function hasUnsaved() {
  const session = readSession();
  return Boolean(session) && !isSame(pageState(), session.base);
}

// Undo steps belong to the progress that was on the page, so they end when it is swapped
function forgetUndo() {
  actionHistoryStack = [];
  updateUndoButtonState();
  document.getElementById('undoToast').classList.add('hidden');
}

// ---------- Firebase ----------

function loadFirebase() {
  if (firebaseTools) return firebaseTools;

  isFirebaseLoading = true;
  firebaseTools = Promise.all(['app', 'auth', 'firestore-lite'].map(part => import(`${FIREBASE_SDK}firebase-${part}.js`)))
    .then(async ([appTools, authTools, dbTools]) => {
      const app = appTools.initializeApp(firebaseConfig);
      const auth = authTools.getAuth(app);
      await auth.authStateReady();
      authTools.onAuthStateChanged(auth, user => {
        if (user && accountBusy !== 'in') syncNow(); // signIn() does this itself
        if (!user && readSession()) setAccountStatus('signedout');
      });
      return { auth, authTools, dbTools, db: dbTools.getFirestore(app) };
    })
    .catch(error => {
      firebaseTools = null; // so the next try starts again
      throw error;
    })
    .finally(() => {
      isFirebaseLoading = false;
      drawAccount();
    });
  return firebaseTools;
}

function withLimit(promise) {
  return Promise.race([
    promise,
    new Promise((resolve, reject) => setTimeout(() => reject({ code: 'timeout' }), NETWORK_LIMIT))
  ]);
}

const documentOf = (tools, user) => tools.dbTools.doc(tools.db, 'users', user.uid);

// The progress in an online document, or null if there is none that can be read
function readOnline(snapshot) {
  try {
    const raw = snapshot.exists() ? JSON.parse(snapshot.data().progress) : null;
    return raw && typeof raw === 'object' ? arrangeState(raw) : null;
  } catch (e) {
    return null;
  }
}

// ---------- Saving ----------

// Joins this browser's progress with the copy online, and shows the result.
async function saveOnline(tools, user) {
  const session = readSession();
  const mine = pageState();
  const place = documentOf(tools, user);
  // A missing copy is put back from this browser. It never counts as "everything was unticked elsewhere".
  const join = snapshot => {
    const online = readOnline(snapshot);
    const joined = mergeStates(session.base, mine, online || session.base);
    return { joined, isNew: !online || !isSame(joined, online) };
  };

  let result = null;
  if (!hasUnsaved()) result = join(await withLimit(tools.dbTools.getDoc(place)));
  if (!result || result.isNew) {
    result = await withLimit(tools.dbTools.runTransaction(tools.db, async transaction => {
      const latest = join(await transaction.get(place));
      if (latest.isNew) {
        transaction.set(place, {
          name: user.displayName || '',
          email: user.email || '',
          striverSolved: latest.joined.completedStriver.length,
          mySheetSolved: latest.joined.completedCustom.length,
          progress: JSON.stringify(latest.joined),
          updatedAt: tools.dbTools.serverTimestamp()
        });
      }
      return latest;
    }));
  }

  // While waiting, the person may have signed out, or ticked more questions
  if ((readSession() || {}).uid !== user.uid) return;
  refreshFromStorage();
  const now = pageState();
  let base = mine;
  if (!isSame(result.joined, mine)) {
    showState(result.joined);
    base = pageState();
  }
  store(SESSION_KEY, { ...session, base: base });
  if (!isSame(now, mine)) showState(mergeStates(mine, now, base));
}

async function syncOnce() {
  const tools = await loadFirebase();
  const user = tools.auth.currentUser;
  refreshFromStorage();
  if (!user) {
    setAccountStatus('signedout');
    return;
  }
  if (accountBusy === 'out') return;

  if ((readSession() || {}).uid !== user.uid) {
    // Another tab started this sign-in and takes care of it. (On phones the tab that started it can still be behind Google's.)
    if (document.hidden && accountBusy !== 'in') return;
    await openAccount(tools, user);
  }
  await saveOnline(tools, user);
  setAccountStatus('saved');
  if (hasUnsaved()) queueSave();
}

// One sync at a time. The promise settles when a sync that began after this call is done; it never fails.
function syncNow() {
  if (!runningSync) return startSync();
  if (!waitingSync) {
    waitingSync = runningSync.then(() => {
      waitingSync = null;
      return startSync();
    });
  }
  return waitingSync;
}

function startSync() {
  clearTimeout(saveTimer);
  lastLook = Date.now();
  setAccountStatus('saving');
  runningSync = syncOnce()
    .then(() => {
      failedSyncs = 0;
      accountNote = '';
    })
    .catch(error => {
      const isNetworkError = error.code ? NETWORK_ERRORS.includes(error.code) : /fetch|network|load|import/i.test(error.message);
      const isOffline = !navigator.onLine || isNetworkError;
      accountNote = isOffline ? '' : savingMessage(error.code || error.message);
      accountStatus = isOffline ? 'offline' : 'problem';
      if (readSession()) saveTimer = setTimeout(syncNow, Math.min(RETRY_MAX, RETRY_FIRST * 2 ** failedSyncs++));
    })
    .then(() => {
      runningSync = null;
      drawAccount();
    });
  return runningSync;
}

// Called after every change on the page
function queueSave() {
  if (isShowingState || !readSession() || accountStatus === 'signedout') return;
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => (hasUnsaved() ? syncNow() : setAccountStatus('saved')), SAVE_DELAY);
  setAccountStatus('saving');
}

// Another tab may have saved something newer in this browser
function refreshFromStorage() {
  showState(storedState());
}

// ---------- Signing in and out ----------

function countText(count, one, many) {
  return `${count} ${count === 1 ? one : many}`;
}

function describeProgress(state) {
  const solved = state.completedStriver.length + state.completedCustom.length;
  const videos = state.cppWatched.length + state.javaWatched.length;
  return [
    solved && countText(solved, 'solved question', 'solved questions'),
    videos && countText(videos, 'watched video', 'watched videos')
  ].filter(Boolean).join(' and ');
}

// Swaps the page to this person's progress. Whatever was on the page is kept.
async function openAccount(tools, user) {
  const online = readOnline(await withLimit(tools.dbTools.getDoc(documentOf(tools, user))));
  const session = readSession();
  const parked = readParked();
  const kept = parked[user.uid] || { base: emptyState(), state: emptyState() };

  let guest = session ? null : pageState();
  let addGuest = false;
  if (guest) {
    const text = describeProgress(guest);
    addGuest = text ? await askAboutGuest(text) : !online; // no ticks: a new account still keeps the exam days and topic order
    if ((readSession() || {}).uid === user.uid) return;    // answered in another tab
    guest = pageState();
  }

  if (session && !isSame(pageState(), session.base)) parked[session.uid] = { base: session.base, state: pageState() };
  if (guest && !addGuest && !isSame(guest, emptyState())) parked.guest = guest;
  delete parked[user.uid];

  showState(online || kept.base);
  const base = pageState();
  let progress = mergeStates(kept.base, kept.state, base);
  if (addGuest) {
    // An account that already exists keeps its own exam days and topic order
    const added = online ? { ...guest, config: emptyState().config } : guest;
    progress = mergeStates(emptyState(), added, progress);
  }
  showState(progress);

  store(PARKED_KEY, parked);
  store(SESSION_KEY, {
    uid: user.uid,
    name: user.displayName || user.email || 'My account',
    email: user.email || '',
    photo: user.photoURL || '',
    base: base
  });
  forgetUndo();
}

// Takes this person's progress off the page and puts the guest progress back.
// Changes that could not be saved online wait here for the next sign-in.
function closeAccount() {
  const session = readSession();
  const parked = readParked();
  const state = pageState();
  if (session && !isSame(state, session.base)) parked[session.uid] = { base: session.base, state: state };

  localStorage.removeItem(SESSION_KEY);
  showState(parked.guest || emptyState());
  delete parked.guest;
  store(PARKED_KEY, parked);
  forgetUndo();
}

function askAboutGuest(text) {
  return new Promise(resolve => {
    guestQuestion = {
      text: text,
      answer: add => {
        guestQuestion = null;
        drawAccount();
        resolve(add);
      }
    };
    openAccountWindow();
  });
}

async function signIn() {
  accountNote = '';
  accountBusy = 'in';
  drawAccount();
  try {
    const { auth, authTools } = await loadFirebase();
    const google = new authTools.GoogleAuthProvider();
    google.setCustomParameters({ prompt: 'select_account' }); // friends may share a laptop
    await authTools.signInWithPopup(auth, google);
    await syncNow();

    const session = readSession();
    const hasFailed = accountStatus === 'offline' || accountStatus === 'problem';
    if (session && !hasFailed) {
      closeAccountWindow();
      showNotificationToast(`Signed in as ${session.name}`);
    } else if (!session && accountStatus === 'offline') {
      accountNote = signInMessage('auth/network-request-failed');
    }
  } catch (error) {
    accountNote = signInMessage(error.code || error.message);
  }
  accountBusy = '';
  drawAccount();
}

async function signOutOfAccount() {
  accountBusy = 'leaving';
  drawAccount();
  if (hasUnsaved()) await Promise.race([syncNow(), new Promise(resolve => setTimeout(resolve, 6000))]);
  const isAllSaved = !hasUnsaved();

  accountBusy = 'out';
  closeAccount();
  try {
    const { auth, authTools } = await loadFirebase();
    await authTools.signOut(auth);
  } catch (error) {} // the account is already off the page
  clearTimeout(saveTimer);
  accountBusy = '';
  accountNote = '';
  closeAccountWindow();
  drawAccount();
  showNotificationToast(isAllSaved
    ? 'Signed out. Your progress is saved online.'
    : 'Signed out. Your last changes will be saved online when you sign in here again.');
}

function signInMessage(code) {
  const messages = {
    'auth/popup-closed-by-user': '',
    'auth/cancelled-popup-request': '',
    'auth/user-cancelled': '',
    'auth/popup-blocked': 'Your browser blocked the Google window. Allow pop-ups for this site, then try again.',
    'auth/network-request-failed': 'No internet connection. Try again when you are online.',
    'auth/unauthorized-domain': `Sign-in is not allowed on ${location.hostname} yet. The site owner has to add it under Authorized domains in Firebase.`,
    'auth/operation-not-allowed': 'The site owner has not switched on Google sign-in in Firebase yet.',
    'auth/configuration-not-found': 'The site owner has not switched on Google sign-in in Firebase yet.'
  };
  if (code in messages) return messages[code];
  return String(code).startsWith('auth/')
    ? `Sign-in did not work (${code}). Please try again.`
    : 'Google sign-in could not load. Check your internet, or turn off the ad blocker for this site, then reload the page.';
}

function savingMessage(code) {
  const messages = {
    'permission-denied': 'The online database refused the request. The site owner has to publish the rules in Firebase.',
    'not-found': 'The site owner has not created the online database yet.',
    'resource-exhausted': 'The free limit for today is used up. It will save again tomorrow.'
  };
  return `${messages[code] || `It could not be saved online (${code}).`} Your progress is safe in this browser.`;
}

// ---------- Button and window ----------

const ACCOUNT_STATUS = {
  saved: { icon: 'fa-circle-check', text: 'All progress is saved online' },
  saving: { icon: 'fa-rotate fa-spin', text: 'Syncing...' },
  offline: { icon: 'fa-wifi', text: 'No internet. Your progress is safe in this browser and will be saved online later.' },
  problem: { icon: 'fa-triangle-exclamation', text: 'Not saved online' },
  signedout: { icon: 'fa-triangle-exclamation', text: 'Signed out. Sign in again to save online.' }
};

function setAccountStatus(status) {
  accountStatus = status;
  drawAccount();
}

// The first letter of the name, with the Google photo on top once it has loaded
function accountPhoto(session) {
  const hasPhoto = /^https:\/\/[^"<>\s]+$/.test(session.photo);
  return `<span class="account-photo">${escapeHtml(session.name.charAt(0).toUpperCase())}${
    hasPhoto ? `<img src="${session.photo}" alt="" referrerpolicy="no-referrer">` : ''}</span>`;
}

function drawAccount() {
  const session = readSession();
  const button = document.getElementById('btnAccount');
  const owner = session ? session.uid : 'nobody';
  if (button.dataset.owner !== owner) {
    button.dataset.owner = owner;
    button.innerHTML = session
      ? `${accountPhoto(session)} <span class="account-name">${escapeHtml(session.name)}</span> <i class="account-dot"></i>`
      : '<i class="fa-brands fa-google"></i> <span>Sign in</span>';
  }
  button.dataset.status = session ? accountStatus : '';
  button.title = session ? ACCOUNT_STATUS[accountStatus].text : 'Sign in to save your progress online';

  if (!document.getElementById('accountModal').classList.contains('hidden')) drawAccountWindow(session);
}

function drawAccountWindow(session) {
  let title = 'SIGN IN';
  let html = signInHtml(session);
  if (guestQuestion) {
    title = 'ADD THIS PROGRESS?';
    html = guestQuestionHtml();
  } else if (session && accountStatus !== 'signedout') {
    title = 'YOUR ACCOUNT';
    html = accountHtml(session);
  }

  document.getElementById('accountTitle').textContent = title;
  document.getElementById('btnCloseAccount').classList.toggle('hidden', Boolean(guestQuestion));
  const body = document.getElementById('accountBody');
  if (body.shownHtml === html) return; // nothing new, so a button is never swapped while it is being clicked
  body.shownHtml = html;
  body.innerHTML = html;
}

function noteHtml() {
  return accountNote ? `<p class="account-note" role="alert">${escapeHtml(accountNote)}</p>` : '';
}

function signInHtml(session) {
  const buttonText = accountBusy ? 'Signing in...' : isFirebaseLoading ? 'Getting ready...' : 'Continue with Google';
  return `
    <p>${session
      ? 'You are signed out. What you solved here is safe in this browser. Sign in again to keep saving it online.'
      : 'Sign in on any phone or laptop and carry on from the same place. Your solved questions, revision list, watched videos, topic order and exam days are all saved.'}</p>
    ${isInsideOtherApp() ? '<p class="account-note">This page is open inside another app, and Google does not allow sign-in there. Open it in Chrome or Safari first.</p>' : ''}
    ${noteHtml()}
    <div class="account-actions">
      <button class="cyber-btn btn-neon" id="btnGoogle" ${accountBusy || isFirebaseLoading ? 'disabled' : ''}><i class="fa-brands fa-google"></i> ${buttonText}</button>
    </div>
    <p class="hud-subtext">You can also use the site without signing in. Your progress then stays only in this browser.</p>
    <p class="hud-subtext">Your Google name, email and progress are saved. Other visitors cannot see them. The owner of this site can.</p>
  `;
}

function guestQuestionHtml() {
  return `
    <p>This browser has <strong>${guestQuestion.text}</strong> not saved in any account. Add this to your account?</p>
    <div class="account-actions">
      <button class="cyber-btn btn-neon" id="btnAddGuest"><i class="fa-solid fa-plus"></i> Yes, it is mine</button>
      <button class="cyber-btn btn-glass" id="btnLeaveGuest">No, keep it apart</button>
    </div>
    <p class="hud-subtext">If you choose No, it stays in this browser and comes back when you sign out.</p>
  `;
}

function accountHtml(session) {
  const status = ACCOUNT_STATUS[accountStatus];
  const canRetry = accountStatus === 'offline' || accountStatus === 'problem';
  return `
    <div class="account-person">
      ${accountPhoto(session)}
      <div class="hud-row-info">
        <strong>${escapeHtml(session.name)}</strong>
        <span class="hud-row-meta">${escapeHtml(session.email)}</span>
      </div>
    </div>
    ${sheetProgress('Striver A2Z Sheet', 'STRIVER')}
    ${sheetProgress('My Sheet', 'CUSTOM')}
    <p class="account-status" data-status="${accountStatus}" role="status"><i class="fa-solid ${status.icon}"></i> ${status.text}</p>
    ${noteHtml()}
    <div class="account-actions">
      ${canRetry ? '<button class="cyber-btn btn-neon" id="btnSaveAgain"><i class="fa-solid fa-rotate"></i> Try again</button>' : ''}
      <button class="cyber-btn btn-glass" id="btnSignOut" ${accountBusy ? 'disabled' : ''}><i class="fa-solid fa-right-from-bracket"></i> ${accountBusy === 'leaving' || accountBusy === 'out' ? 'Signing out...' : 'Sign out'}</button>
    </div>
  `;
}

function sheetProgress(name, sheetMode) {
  const problems = datasetOf(sheetMode);
  const solved = problems.filter(p => completedOf(sheetMode).has(p.id)).length;
  return `
    <div>
      <div class="account-sheet"><span>${name}</span> <strong>${solved} / ${problems.length}</strong></div>
      <div class="cyber-progress-track"><div class="cyber-progress-fill" style="width: ${(solved / problems.length) * 100}%"></div></div>
    </div>
  `;
}

// Browsers built into apps such as Instagram or Facebook. Google refuses to sign people in there.
function isInsideOtherApp() {
  return /; wv\)|Instagram|FBAN|FBAV|Snapchat|LinkedInApp/.test(navigator.userAgent);
}

function openAccountWindow() {
  document.getElementById('accountModal').classList.remove('hidden');
  loadFirebase().catch(() => {}); // ready before "Continue with Google" is clicked, so the pop-up is not blocked
  drawAccount();
}

function closeAccountWindow() {
  if (guestQuestion) return; // it needs an answer first
  document.getElementById('accountModal').classList.add('hidden');
}

function setupAccount() {
  const button = document.getElementById('btnAccount');
  button.classList.remove('hidden');
  button.addEventListener('click', () => {
    if (accountStatus !== 'problem') accountNote = ''; // an old message, such as a blocked pop-up
    openAccountWindow();
  });
  document.getElementById('btnCloseAccount').addEventListener('click', closeAccountWindow);
  document.getElementById('accountModal').addEventListener('click', e => {
    if (e.target.id === 'accountModal') closeAccountWindow();
  });
  const actions = {
    btnGoogle: signIn,
    btnAddGuest: () => guestQuestion.answer(true),
    btnLeaveGuest: () => guestQuestion.answer(false),
    btnSaveAgain: syncNow,
    btnSignOut: signOutOfAccount
  };
  document.getElementById('accountBody').addEventListener('click', e => {
    const clicked = e.target.closest('button');
    if (clicked && actions[clicked.id]) actions[clicked.id]();
  });

  // The page and the copy stored in this browser must agree before they are ever compared
  if (!isSame(storedState(), pageState())) {
    saveCompletedData('STRIVER');
    saveCompletedData('CUSTOM');
    saveConfigData();
  }
  document.addEventListener('progress-saved', queueSave);

  const lookAgain = () => {
    refreshFromStorage();
    drawAccount();
    if (readSession() && (hasUnsaved() || Date.now() - lastLook > LOOK_AGAIN)) syncNow();
  };
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) lookAgain();
    else if (hasUnsaved()) syncNow();
  });
  window.addEventListener('pageshow', e => { if (e.persisted) lookAgain(); });
  window.addEventListener('online', () => { if (readSession()) syncNow(); });

  // Another tab of this site has saved something, or signed in or out
  window.addEventListener('storage', e => {
    if (e.key === SESSION_KEY && !isSame(uidIn(e.oldValue), uidIn(e.newValue))) forgetUndo();
    clearTimeout(refreshTimer);
    refreshTimer = setTimeout(() => {
      if (guestQuestion && readSession()) guestQuestion.answer(false);
      refreshFromStorage();
      drawAccount();
    }, 250);
  });

  drawAccount();
  if (readSession()) syncNow();
}

function uidIn(sessionText) {
  try { return JSON.parse(sessionText).uid; } catch (e) { return null; }
}

document.addEventListener('app-ready', () => {
  if (typeof firebaseConfig !== 'undefined' && firebaseConfig.apiKey) setupAccount();
});

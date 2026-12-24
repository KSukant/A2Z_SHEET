// TODAY PANEL: where to continue, what to revise again, and backup / restore.
// Uses the state and helpers in app.js.

const REVISE_KEY = 'revise_state_v1';

// A solved question comes back 3 days later, then 4 days after that (day 7), then 14 more (day 21)
const REVISE_GAPS = [3, 4, 14];
const REVISE_PER_DAY = 2;

let reviseState = emptyReviseState();
let reviseExtra = 0; // raised by "Show 2 more", only until the page is reloaded

function emptyReviseState() {
  return { STRIVER: {}, CUSTOM: {}, doneToday: { day: 0, STRIVER: 0, CUSTOM: 0 } };
}

// Days since 1 Jan 1970 in local time. Only used for counting, never shown.
function todayNumber() {
  const now = new Date();
  return Math.round(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 86400000);
}

function datasetOf(sheetMode) {
  return sheetMode === 'STRIVER' ? striverSheetData : customSheetData;
}

function completedOf(sheetMode) {
  return sheetMode === 'STRIVER' ? completedSetStriver : completedSetCustom;
}

// Keep only well-formed data, because this can come from a backup file
function cleanReviseState(raw) {
  const clean = emptyReviseState();
  if (!raw || typeof raw !== 'object') return clean;

  ['STRIVER', 'CUSTOM'].forEach(mode => {
    datasetOf(mode).forEach(({ id }) => {
      const entry = raw[mode] && raw[mode][id];
      if (entry && Number.isInteger(entry.last) && Number.isInteger(entry.stage)) {
        clean[mode][id] = { last: entry.last, stage: entry.stage };
        if (entry.old) clean[mode][id].old = true;
      }
    });
  });

  const done = raw.doneToday;
  if (done && Number.isInteger(done.day)) {
    clean.doneToday = { day: done.day, STRIVER: Number(done.STRIVER) || 0, CUSTOM: Number(done.CUSTOM) || 0 };
  }
  return clean;
}

function loadReviseState() {
  try {
    reviseState = cleanReviseState(JSON.parse(localStorage.getItem(REVISE_KEY)));
  } catch (e) {
    reviseState = emptyReviseState();
  }
  syncReviseState();
}

function saveReviseState() {
  localStorage.setItem(REVISE_KEY, JSON.stringify(reviseState));
  announceSave();
}

// Every ticked question needs an entry, and nothing else should have one.
// Ticks made before this feature existed have no solve day, so they are due right away.
function syncReviseState() {
  ['STRIVER', 'CUSTOM'].forEach(mode => {
    const completed = completedOf(mode);
    completed.forEach(id => {
      if (!reviseState[mode][id]) {
        reviseState[mode][id] = { last: todayNumber() - REVISE_GAPS[0], stage: 0, old: true };
      }
    });
    Object.keys(reviseState[mode]).forEach(id => {
      if (!completed.has(Number(id))) delete reviseState[mode][id];
    });
  });
  saveReviseState();
}

// Called when a question is ticked or unticked. Returns the old entry so Undo can put it back.
function markSolved(sheetMode, id, isSolved) {
  const previous = reviseState[sheetMode][id];
  if (isSolved) reviseState[sheetMode][id] = { last: todayNumber(), stage: 0 };
  else delete reviseState[sheetMode][id];
  saveReviseState();
  return previous;
}

function putReviseEntry(sheetMode, id, entry) {
  if (entry) reviseState[sheetMode][id] = entry;
  else delete reviseState[sheetMode][id];
  saveReviseState();
}

function revisedToday(sheetMode) {
  return reviseState.doneToday.day === todayNumber() ? reviseState.doneToday[sheetMode] : 0;
}

function addRevisedToday(sheetMode, amount) {
  if (reviseState.doneToday.day !== todayNumber()) {
    reviseState.doneToday = { day: todayNumber(), STRIVER: 0, CUSTOM: 0 };
  }
  reviseState.doneToday[sheetMode] = Math.max(0, reviseState.doneToday[sheetMode] + amount);
}

// Two a day is enough for every Medium and Hard question to come back at least once,
// so those go first. Easy ones return only if they are from the array / string / logical basics.
function getDueRevisions(sheetMode) {
  const completed = completedOf(sheetMode);
  const today = todayNumber();
  const entryOf = p => reviseState[sheetMode][p.id];
  const isEasy = p => (p.difficulty === 'Easy' ? 1 : 0);

  return datasetOf(sheetMode)
    .filter(p => {
      const entry = completed.has(p.id) && entryOf(p);
      if (!entry || entry.stage >= REVISE_GAPS.length) return false;
      if (isEasy(p) && !BASIC_TOPICS.includes(p.step)) return false;
      return today >= entry.last + REVISE_GAPS[entry.stage];
    })
    .sort((a, b) => isEasy(a) - isEasy(b) || entryOf(a).stage - entryOf(b).stage || entryOf(a).last - entryOf(b).last);
}

function markRevised(prob) {
  const mode = currentSheetMode;
  const previousRevise = { ...reviseState[mode][prob.id] };
  reviseState[mode][prob.id] = { last: todayNumber(), stage: previousRevise.stage + 1 };
  addRevisedToday(mode, 1);
  saveReviseState();
  renderTodayPanel();

  pushUndoAction({
    type: 'REVISED',
    sheetMode: mode,
    problemId: prob.id,
    problemTitle: prob.title,
    previousRevise: previousRevise
  });
}

function undoRevised(action) {
  putReviseEntry(action.sheetMode, action.problemId, action.previousRevise);
  addRevisedToday(action.sheetMode, -1);
  saveReviseState();
  renderTodayPanel();
}

// ---------- Panel ----------

function getCurrentDay() {
  const completed = completedOf(currentSheetMode);
  return scheduledData.find(day => day.problems.some(p => !completed.has(p.id)));
}

function goToCurrentDay() {
  const day = getCurrentDay();
  if (!day) return;

  // The day may be hidden by a filter or by the By Step view
  document.getElementById('searchInput').value = '';
  ['topicFilter', 'difficultyFilter', 'statusFilter'].forEach(id => { document.getElementById(id).value = 'ALL'; });
  populateSubtopicFilter('ALL');
  currentViewMode = 'TIMETABLE';
  document.getElementById('viewTimetableBtn').classList.add('active');
  document.getElementById('viewTopicBtn').classList.remove('active');
  render();

  const group = document.getElementById(`day-body-${day.day}`).closest('.day-group');
  group.scrollIntoView({ block: 'center' });
  group.classList.add('day-current');
  setTimeout(() => group.classList.remove('day-current'), 2500);
}

function solvedAgo(entry) {
  if (entry.old) return 'Solved earlier';
  const days = todayNumber() - entry.last;
  return `${entry.stage === 0 ? 'Solved' : 'Revised'} ${days} day${days === 1 ? '' : 's'} ago`;
}

function createReviseRow(prob) {
  const row = document.createElement('div');
  row.className = 'hud-row';
  row.innerHTML = `
    <input type="checkbox" class="custom-checkbox" id="revise-${prob.id}" title="Tick when you have solved it again">
    <div class="hud-row-info">
      <label class="hud-row-title" for="revise-${prob.id}">${prob.title}</label>
      <span class="hud-row-meta">${solvedAgo(reviseState[currentSheetMode][prob.id])} <i class="fa-solid fa-angle-right"></i> ${prob.step} <i class="fa-solid fa-angle-right"></i> <strong>${prob.difficulty}</strong></span>
    </div>
    <div class="action-links">
      <a href="${prob.leetcodeUrl}" target="_blank" class="link-btn link-lc"><i class="fa-solid fa-arrow-up-right-from-square"></i> ${platformOf(prob.leetcodeUrl)}</a>
      <button class="link-btn link-info"><i class="fa-solid fa-lightbulb"></i> ${solutionOf(prob) ? 'Solution' : 'Hint'}</button>
    </div>
  `;
  row.querySelector('.custom-checkbox').addEventListener('change', () => markRevised(prob));
  row.querySelector('.link-info').addEventListener('click', () => openModal(prob));
  return row;
}

function renderTodayPanel() {
  const panel = document.getElementById('todayPanel');
  if (!panel) return;

  const completed = completedOf(currentSheetMode);
  const day = getCurrentDay();
  const nextEl = document.getElementById('todayNext');
  const continueBtn = document.getElementById('btnContinue');
  continueBtn.classList.toggle('hidden', !day);

  if (day) {
    const next = day.problems.find(p => !completed.has(p.id));
    const doneCount = day.problems.filter(p => completed.has(p.id)).length;
    nextEl.innerHTML = `
      <span class="day-date-tag">${day.dayLabel}</span>
      <div class="hud-row-info">
        <span class="hud-row-title">Next: ${next.title}</span>
        <span class="hud-row-meta">${stepLabel(next.step)} <i class="fa-solid fa-angle-right"></i> ${doneCount} of ${day.problems.length} done</span>
      </div>
    `;
  } else {
    nextEl.innerHTML = `<span class="hud-row-title">You have finished every question in this sheet.</span>`;
  }

  const due = getDueRevisions(currentSheetMode);
  const doneToday = revisedToday(currentSheetMode);
  const shown = due.slice(0, Math.max(0, REVISE_PER_DAY - doneToday) + reviseExtra);
  const waiting = due.length - shown.length;

  const list = document.getElementById('reviseList');
  list.innerHTML = '';
  shown.forEach(prob => list.appendChild(createReviseRow(prob)));

  let note = 'Solve these again without looking at the solution, then tick them.';
  if (shown.length === 0) {
    note = doneToday > 0
      ? 'Revision done for today.'
      : 'Nothing to revise today. Questions you solve come back here after 3, 7 and 21 days.';
  }
  document.getElementById('reviseNote').textContent = note;

  const moreBtn = document.getElementById('btnReviseMore');
  moreBtn.classList.toggle('hidden', waiting === 0);
  moreBtn.textContent = `Show ${Math.min(REVISE_PER_DAY, waiting)} more (${waiting} waiting)`;
}

// ---------- Backup and restore ----------

function getFullBackup() {
  return {
    version: 1,
    completedStriver: [...completedSetStriver],
    completedCustom: [...completedSetCustom],
    revise: reviseState,
    cppWatched: window.cppRevision ? window.cppRevision.getWatched() : [],
    javaWatched: window.javaRevision ? window.javaRevision.getWatched() : [],
    config: userConfig
  };
}

// Understands new exports and the older ones, which held only one sheet.
// Returns null when the file is not an export from this site.
function readBackup(file) {
  if (!file || typeof file !== 'object') return null;

  const current = getFullBackup();
  let raw;
  if (file.backup && typeof file.backup === 'object') {
    raw = { ...current, ...file.backup };
  } else if (Array.isArray(file.completedProblemIds)) {
    const isStriver = String(file.sheetName || '').startsWith('Striver');
    raw = {
      ...current,
      [isStriver ? 'completedStriver' : 'completedCustom']: file.completedProblemIds,
      config: file.config || current.config
    };
  } else {
    return null;
  }
  if (!Array.isArray(raw.completedStriver) || !Array.isArray(raw.completedCustom)) return null;

  const known = mode => new Set(datasetOf(mode).map(p => p.id));
  const striverIds = known('STRIVER');
  const customIds = known('CUSTOM');
  return {
    completedStriver: [...new Set(raw.completedStriver.map(id => striverRetiredIds[id] || id))].filter(id => striverIds.has(id)),
    completedCustom: [...new Set(raw.completedCustom)].filter(id => customIds.has(id)),
    revise: cleanReviseState(raw.revise),
    cppWatched: Array.isArray(raw.cppWatched) ? raw.cppWatched : [],
    javaWatched: Array.isArray(raw.javaWatched) ? raw.javaWatched : [],
    config: raw.config
  };
}

// Rebuild the topic list, but keep what is chosen in the filters
function rebuildTopicFilter() {
  const topic = document.getElementById('topicFilter');
  const subtopic = document.getElementById('subtopicFilter');
  const chosenTopic = topic.value;
  const chosenSubtopic = subtopic.value;
  const has = (select, value) => [...select.options].some(option => option.value === value);

  populateTopicFilter();
  if (has(topic, chosenTopic)) topic.value = chosenTopic;
  populateSubtopicFilter(topic.value);
  if (has(subtopic, chosenSubtopic)) subtopic.value = chosenSubtopic;
}

function applyBackup(data) {
  completedSetStriver = new Set(data.completedStriver);
  completedSetCustom = new Set(data.completedCustom);
  saveCompletedData('STRIVER');
  saveCompletedData('CUSTOM');

  reviseState = cleanReviseState(data.revise);
  syncReviseState();

  userConfig = normalizeConfig(data.config);
  initTopicOrders();
  saveConfigData();
  fillConfigInputs();

  if (window.cppRevision) window.cppRevision.setWatched(data.cppWatched);
  if (window.javaRevision) window.javaRevision.setWatched(data.javaWatched);

  rebuildTopicFilter();
  recalculateTimetable();
  render();
}

async function restoreFromFile(file) {
  let data = null;
  try {
    data = readBackup(JSON.parse(await file.text()));
  } catch (e) {}

  if (!data) {
    showNotificationToast('This is not a backup file from this site. Use a file saved with Export JSON.');
    return;
  }

  const ok = confirm(
    'Replace your current progress with this backup?\n\n' +
    `Striver A2Z Sheet: ${data.completedStriver.length} done in the file, ${completedSetStriver.size} now\n` +
    `My Sheet: ${data.completedCustom.length} done in the file, ${completedSetCustom.size} now`
  );
  if (!ok) return;

  const before = JSON.parse(JSON.stringify(getFullBackup()));
  applyBackup(data);
  pushUndoAction({ type: 'RESTORE', before: before, problemTitle: file.name });
}

function setupTodayPanel() {
  document.getElementById('btnContinue').addEventListener('click', goToCurrentDay);
  document.getElementById('btnReviseMore').addEventListener('click', () => {
    reviseExtra += REVISE_PER_DAY;
    renderTodayPanel();
  });

  const fileInput = document.getElementById('backupFile');
  document.getElementById('btnImportData').addEventListener('click', () => fileInput.click());
  fileInput.addEventListener('change', async () => {
    const file = fileInput.files[0];
    fileInput.value = ''; // so the same file can be chosen again
    if (file) await restoreFromFile(file);
  });
}

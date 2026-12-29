// Application Controller & State Engine

const STORAGE_KEYS = {
  COMPLETED_STRIVER: 'striver_completed_ids_v10',
  COMPLETED_CUSTOM: 'custom_completed_ids_v10',
  CONFIG: 'striver_exam_config_v11',
  CONFIG_V10: 'striver_exam_config_v10', // old date-based config, read once to keep the saved topic order
  ACTIVE_SHEET: 'active_sheet_mode_v10'
};

// The plan runs on day numbers only (Day 1, Day 2, ...). No calendar dates anywhere.
const CONFIG_VERSION = 11;
let userConfig = {
  version: CONFIG_VERSION,
  startDay: 1,
  zeroProblemDays: [], // CA exam days, e.g. [40, 41, 42]
  oneProblemDays: []   // final semester exam days
};

// These topics always start the plan, at 4 problems a day
const BASIC_TOPICS = ['Basic Array Problems', 'Basic String Problems', 'Logical Thinking Problems'];
// These topics close the plan
const LAST_TOPICS = ['Binary Search', 'Two Pointers', 'Sliding Window & Two Pointers'];

const BASICS_PER_DAY = 4;
const PROBLEMS_PER_DAY = 3;
const PROBLEMS_PER_EASY_DAY = 4; // used when the day's first 3 problems are all Easy
const MAX_DAY_NUMBER = 2000;

let currentSheetMode = 'STRIVER'; // 'STRIVER' or 'CUSTOM'
let completedSetStriver = new Set();
let completedSetCustom = new Set();
let scheduledData = [];
let currentViewMode = 'TIMETABLE';

// UNDO ACTION HISTORY STACK SYSTEM
let actionHistoryStack = [];
let toastTimeout = null;

function pushUndoAction(action) {
  actionHistoryStack.push(action);
  updateUndoButtonState();
  showUndoToast(action);
}

function updateUndoButtonState() {
  const btnUndoHeader = document.getElementById('btnUndoHeader');
  if (btnUndoHeader) {
    btnUndoHeader.disabled = actionHistoryStack.length === 0;
  }
}

async function performUndo() {
  if (actionHistoryStack.length === 0) return;

  const action = actionHistoryStack.pop();
  updateUndoButtonState();

  if (action.type === 'TOGGLE_CHECK') {
    const targetSet = action.sheetMode === 'STRIVER' ? completedSetStriver : completedSetCustom;
    if (action.previousState) {
      targetSet.add(action.problemId);
    } else {
      targetSet.delete(action.problemId);
    }
    putReviseEntry(action.sheetMode, action.problemId, action.previousRevise);

    await saveCompletedData(action.sheetMode);
    updateDashboardStats();
    render();

    showNotificationToast(`Undid action for "${action.problemTitle}"`);
  } else if (action.type === 'RESET_PROGRESS') {
    if (action.sheetMode === 'STRIVER') {
      completedSetStriver = new Set(action.previousCompletedIds);
    } else {
      completedSetCustom = new Set(action.previousCompletedIds);
    }
    reviseState[action.sheetMode] = action.previousRevise;
    saveReviseState();

    await saveCompletedData(action.sheetMode);
    updateDashboardStats();
    render();

    showNotificationToast(`Undid progress reset for ${action.sheetMode}`);
  } else if (action.type === 'REVISED') {
    undoRevised(action);
    showNotificationToast(`Undid revision of "${action.problemTitle}"`);
  } else if (action.type === 'RESTORE') {
    applyBackup(action.before);
    showNotificationToast('Your earlier progress is back');
  }
}

function showUndoToast(action) {
  const toast = document.getElementById('undoToast');
  const msgEl = document.getElementById('toastMessage');
  const progressLine = document.getElementById('toastProgressLine');

  if (!toast || !msgEl) return;

  const actionNames = { RESET_PROGRESS: 'Progress reset', REVISED: 'Revised', RESTORE: 'Restored from' };
  const statusText = actionNames[action.type] || (action.newState ? 'Marked as Completed' : 'Unchecked');
  msgEl.textContent = `${statusText}: "${action.problemTitle}"`;

  document.getElementById('btnToastUndo').classList.remove('hidden');
  toast.classList.remove('hidden');

  // Reset CSS Animation
  if (progressLine) {
    progressLine.style.animation = 'none';
    void progressLine.offsetWidth;
    progressLine.style.animation = 'toastCountdown 6s linear forwards';
  }

  if (toastTimeout) clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => {
    toast.classList.add('hidden');
  }, 6000);
}

function showNotificationToast(message) {
  const toast = document.getElementById('undoToast');
  const msgEl = document.getElementById('toastMessage');
  if (!toast || !msgEl) return;

  msgEl.textContent = message;
  document.getElementById('btnToastUndo').classList.toggle('hidden', actionHistoryStack.length === 0);
  toast.classList.remove('hidden');

  if (toastTimeout) clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => {
    toast.classList.add('hidden');
  }, 4000);
}

// Topic names used to carry a fixed "Step 4: " prefix. The number now follows the current order.
function stripStepNumber(name) {
  return String(name).replace(/^Step \d+:\s*/, '');
}

// Turn a saved v10 topic order into the new layout: basics first, Binary Search and
// Two Pointers last, and everything in between exactly as the user had arranged it.
function upgradeTopicOrder(savedOrder, dataset) {
  const topics = [...new Set(dataset.map(item => item.step))];
  if (!Array.isArray(savedOrder)) return topics;

  const isMiddle = t => !BASIC_TOPICS.includes(t) && !LAST_TOPICS.includes(t);
  const saved = [...new Set(savedOrder.map(stripStepNumber))].filter(t => topics.includes(t) && isMiddle(t));
  const added = topics.filter(t => isMiddle(t) && !saved.includes(t));

  return [
    ...topics.filter(t => BASIC_TOPICS.includes(t)),
    ...saved,
    ...added,
    ...topics.filter(t => LAST_TOPICS.includes(t))
  ];
}

function cleanDayNumbers(days) {
  if (!Array.isArray(days)) return [];
  return [...new Set(days.map(Number))]
    .filter(d => Number.isInteger(d) && d >= 1 && d <= MAX_DAY_NUMBER)
    .sort((a, b) => a - b);
}

// An order that names topics My Sheet no longer has was made for the old list, so the new list starts in its own order
function currentCustomOrder(savedOrder) {
  if (!Array.isArray(savedOrder)) return undefined;
  const topics = new Set(customSheetData.map(item => item.step));
  return savedOrder.every(t => topics.has(t)) ? [...new Set(savedOrder)] : undefined;
}

function normalizeConfig(cfg) {
  if (!cfg || typeof cfg !== 'object') return { version: CONFIG_VERSION, startDay: 1, zeroProblemDays: [], oneProblemDays: [] };

  if (cfg.version !== CONFIG_VERSION) {
    // Old date-based config: keep the topic order, drop the dates
    return {
      version: CONFIG_VERSION,
      startDay: 1,
      zeroProblemDays: [],
      oneProblemDays: [],
      striverTopicOrder: upgradeTopicOrder(cfg.striverTopicOrder, striverSheetData),
      customTopicOrder: currentCustomOrder(cfg.customTopicOrder)
    };
  }

  const startDay = Number(cfg.startDay);
  const uniqueList = list => (Array.isArray(list) ? [...new Set(list)] : undefined);
  return {
    ...cfg,
    striverTopicOrder: uniqueList(cfg.striverTopicOrder),
    customTopicOrder: currentCustomOrder(cfg.customTopicOrder),
    startDay: Number.isInteger(startDay) && startDay >= 1 && startDay <= MAX_DAY_NUMBER ? startDay : 1,
    zeroProblemDays: cleanDayNumbers(cfg.zeroProblemDays),
    oneProblemDays: cleanDayNumbers(cfg.oneProblemDays)
  };
}

function initTopicOrders() {
  const currentStriverTopics = [...new Set(striverSheetData.map(item => item.step))];
  if (!userConfig.striverTopicOrder || !Array.isArray(userConfig.striverTopicOrder)) {
    userConfig.striverTopicOrder = currentStriverTopics;
  } else {
    // Add any missing topics
    currentStriverTopics.forEach(t => {
      if (!userConfig.striverTopicOrder.includes(t)) {
        userConfig.striverTopicOrder.push(t);
      }
    });
    // Remove any topics that no longer exist
    userConfig.striverTopicOrder = userConfig.striverTopicOrder.filter(t => currentStriverTopics.includes(t));
  }

  const currentCustomTopics = [...new Set(customSheetData.map(item => item.step))];
  if (!userConfig.customTopicOrder || !Array.isArray(userConfig.customTopicOrder)) {
    userConfig.customTopicOrder = currentCustomTopics;
  } else {
    // Add any missing topics
    currentCustomTopics.forEach(t => {
      if (!userConfig.customTopicOrder.includes(t)) {
        userConfig.customTopicOrder.push(t);
      }
    });
    // Remove any topics that no longer exist
    userConfig.customTopicOrder = userConfig.customTopicOrder.filter(t => currentCustomTopics.includes(t));
  }
}

function getActiveDataset() {
  return currentSheetMode === 'STRIVER' ? striverSheetData : customSheetData;
}

function getActiveTopicOrder() {
  return currentSheetMode === 'STRIVER' ? userConfig.striverTopicOrder : userConfig.customTopicOrder;
}

// "Step 4: Learn the Basics" - the number is the topic's place in the current order
function stepLabel(step) {
  const position = (getActiveTopicOrder() || []).indexOf(step);
  return position === -1 ? step : `Step ${position + 1}: ${step}`;
}

function getActiveCompletedSet() {
  return currentSheetMode === 'STRIVER' ? completedSetStriver : completedSetCustom;
}

// Initialization
document.addEventListener('DOMContentLoaded', async () => {
  await loadDataFromBackendOrLocal();
  initTopicOrders();
  loadReviseState();
  setupUI();
  setupTodayPanel();
  populateTopicFilter();
  recalculateTimetable();
  render();
  setupGlobalShortcuts();
  document.dispatchEvent(new Event('app-ready'));
});

// Setup Keyboard Shortcut for Undo (Ctrl+Z)
function setupGlobalShortcuts() {
  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'z') {
      e.preventDefault();
      performUndo();
    }
  });
}

// Load data
async function loadDataFromBackendOrLocal() {
  const storedSheet = localStorage.getItem(STORAGE_KEYS.ACTIVE_SHEET);
  if (storedSheet) currentSheetMode = storedSheet;

  try {
    const configRes = await fetch('/api/config');
    if (configRes.ok) {
      userConfig = normalizeConfig(await configRes.json());
    } else {
      loadFromLocalStorage();
    }
  } catch (e) {
    loadFromLocalStorage();
  }

  try {
    const progRes = await fetch('/api/progress');
    if (progRes.ok) {
      const data = await progRes.json();
      if (Array.isArray(data.completedIds)) {
        completedSetStriver = new Set(data.completedIds);
      }
    }
  } catch (e) {}

  loadFromLocalStorage();
  moveRetiredProgress();
}

// A tick on an old "... - Variation 214" repeat counts for the real question.
// Ticks on questions that are no longer in My Sheet are ignored.
function moveRetiredProgress() {
  completedSetStriver = new Set([...completedSetStriver].map(id => striverRetiredIds[id] || id));
  completedSetCustom = new Set([...completedSetCustom].filter(id => !customRemovedIds.has(id)));
}

function loadFromLocalStorage() {
  const storedStriver = localStorage.getItem(STORAGE_KEYS.COMPLETED_STRIVER);
  if (storedStriver) {
    try { completedSetStriver = new Set(JSON.parse(storedStriver)); } catch (e) {}
  }

  const storedCustom = localStorage.getItem(STORAGE_KEYS.COMPLETED_CUSTOM);
  if (storedCustom) {
    try { completedSetCustom = new Set(JSON.parse(storedCustom)); } catch (e) {}
  }

  const storedConfig = localStorage.getItem(STORAGE_KEYS.CONFIG) || localStorage.getItem(STORAGE_KEYS.CONFIG_V10);
  if (storedConfig) {
    try { userConfig = normalizeConfig(JSON.parse(storedConfig)); } catch (e) {}
  }
}

async function saveCompletedData(sheetMode = currentSheetMode) {
  const arr = Array.from(sheetMode === 'STRIVER' ? completedSetStriver : completedSetCustom);

  if (sheetMode === 'STRIVER') {
    localStorage.setItem(STORAGE_KEYS.COMPLETED_STRIVER, JSON.stringify(arr));
    announceSave();
    try {
      await fetch('/api/progress/toggle', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ completedIds: arr })
      });
    } catch (e) {}
  } else {
    localStorage.setItem(STORAGE_KEYS.COMPLETED_CUSTOM, JSON.stringify(arr));
    announceSave();
  }
}

// Lets cloud.js know that there may be something new to save online
function announceSave() {
  document.dispatchEvent(new Event('progress-saved'));
}

// The topic order if the person has changed it, otherwise undefined.
// An untouched order is never saved, so later improvements to the site's own order still reach everyone.
function changedTopicOrder(order, dataset) {
  if (!Array.isArray(order)) return undefined;
  const topics = [...new Set(dataset.map(item => item.step))];
  const full = [...order.filter(t => topics.includes(t)), ...topics.filter(t => !order.includes(t))];
  return JSON.stringify(full) === JSON.stringify(topics) ? undefined : full;
}

function configToSave(config = userConfig) {
  return {
    ...config,
    striverTopicOrder: changedTopicOrder(config.striverTopicOrder, striverSheetData),
    customTopicOrder: changedTopicOrder(config.customTopicOrder, customSheetData)
  };
}

async function saveConfigData() {
  localStorage.setItem(STORAGE_KEYS.CONFIG, JSON.stringify(configToSave()));
  announceSave();
  try {
    await fetch('/api/config', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(configToSave())
    });
  } catch (e) {}
}

// Setup Event Listeners
function setupUI() {
  // Header & Floating Toast Undo Buttons
  const btnUndoHeader = document.getElementById('btnUndoHeader');
  if (btnUndoHeader) btnUndoHeader.addEventListener('click', performUndo);

  const btnToastUndo = document.getElementById('btnToastUndo');
  if (btnToastUndo) btnToastUndo.addEventListener('click', performUndo);

  // Sheet Tab Switchers
  const sheetTabs = document.querySelectorAll('.sheet-tab');
  sheetTabs.forEach(tab => {
    const badge = tab.querySelector('.tab-badge');
    if (badge) badge.textContent = (tab.getAttribute('data-sheet') === 'STRIVER' ? striverSheetData : customSheetData).length;

    if (tab.getAttribute('data-sheet') === currentSheetMode) {
      tab.classList.add('active');
    } else {
      tab.classList.remove('active');
    }

    tab.addEventListener('click', () => {
      sheetTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      currentSheetMode = tab.getAttribute('data-sheet');
      localStorage.setItem(STORAGE_KEYS.ACTIVE_SHEET, currentSheetMode);
      populateTopicFilter();
      recalculateTimetable();
      render();
    });
  });

  fillConfigInputs();

  const configDrawer = document.getElementById('configDrawer');
  const btnConfig = document.getElementById('btnExamConfig');
  if (btnConfig) {
    btnConfig.addEventListener('click', () => {
      fillConfigInputs();
      configDrawer.classList.toggle('hidden');
    });
  }

  const btnCloseConf = document.getElementById('btnCloseConfig');
  if (btnCloseConf) {
    btnCloseConf.addEventListener('click', () => {
      configDrawer.classList.add('hidden');
    });
  }

  const btnApply = document.getElementById('btnApplyConfig');
  if (btnApply) {
    btnApply.addEventListener('click', () => {
      if (!parseAndUpdateConfig()) return;
      recalculateTimetable();
      render();
      configDrawer.classList.add('hidden');
    });
  }

  // Export JSON Schedule
  const btnExport = document.getElementById('btnExportData');
  if (btnExport) {
    btnExport.addEventListener('click', () => {
      const activeData = getActiveDataset();
      const activeSet = getActiveCompletedSet();
      const exportObject = {
        sheetName: currentSheetMode === 'STRIVER' ? 'Striver A2Z Sheet' : `My LeetCode List (${customSheetData.length} Problems)`,
        config: userConfig,
        completedProblemIds: Array.from(activeSet),
        totalProblems: activeData.length,
        scheduledTimetable: scheduledData,
        backup: getFullBackup() // both sheets, revision days and C++ videos, for "Restore"
      };
      const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(exportObject, null, 2));
      const downloadAnchor = document.createElement('a');
      downloadAnchor.setAttribute("href", dataStr);
      downloadAnchor.setAttribute("download", `${currentSheetMode}_DSA_Schedule.json`);
      document.body.appendChild(downloadAnchor);
      downloadAnchor.click();
      downloadAnchor.remove();
    });
  }

  // Reset Progress
  const btnReset = document.getElementById('btnResetProgress');
  if (btnReset) {
    btnReset.addEventListener('click', async () => {
      const activeSet = getActiveCompletedSet();
      if (activeSet.size === 0) return;

      if (confirm(`Reset all completion progress for ${currentSheetMode === 'STRIVER' ? 'Striver Sheet' : 'My Custom Sheet'}?`)) {
        const previousCompletedIds = Array.from(activeSet);
        const previousRevise = { ...reviseState[currentSheetMode] };
        activeSet.clear();
        syncReviseState();
        await saveCompletedData();
        updateDashboardStats();
        render();

        pushUndoAction({
          type: 'RESET_PROGRESS',
          sheetMode: currentSheetMode,
          previousCompletedIds: previousCompletedIds,
          previousRevise: previousRevise,
          problemTitle: `All ${currentSheetMode} Problems`
        });
      }
    });
  }

  // View Mode Toggles
  const btnTime = document.getElementById('viewTimetableBtn');
  const btnTopic = document.getElementById('viewTopicBtn');
  
  if (btnTime && btnTopic) {
    btnTime.addEventListener('click', () => {
      currentViewMode = 'TIMETABLE';
      btnTime.classList.add('active');
      btnTopic.classList.remove('active');
      render();
    });

    btnTopic.addEventListener('click', () => {
      currentViewMode = 'TOPIC';
      btnTopic.classList.add('active');
      btnTime.classList.remove('active');
      render();
    });
  }

  // Search & Filters
  const searchIn = document.getElementById('searchInput');
  if (searchIn) searchIn.addEventListener('input', render);

  const topicSelect = document.getElementById('topicFilter');
  if (topicSelect) {
    topicSelect.addEventListener('change', () => {
      populateSubtopicFilter(topicSelect.value);
      render();
    });
  }

  const subSel = document.getElementById('subtopicFilter');
  if (subSel) subSel.addEventListener('change', render);

  const diffSel = document.getElementById('difficultyFilter');
  if (diffSel) diffSel.addEventListener('change', render);

  const statSel = document.getElementById('statusFilter');
  if (statSel) statSel.addEventListener('change', render);

  // Modal Close
  const closeMod = document.getElementById('btnCloseModal');
  if (closeMod) closeMod.addEventListener('click', closeModal);

  const modBack = document.getElementById('explanationModal');
  if (modBack) {
    modBack.addEventListener('click', (e) => {
      if (e.target.id === 'explanationModal') closeModal();
    });
  }

  // Topic Reordering Modal listeners
  const btnTopicOrder = document.getElementById('btnTopicOrder');
  if (btnTopicOrder) {
    btnTopicOrder.addEventListener('click', openTopicOrderModal);
  }

  const closeTopicOrderMod = document.getElementById('btnCloseTopicOrderModal');
  if (closeTopicOrderMod) {
    closeTopicOrderMod.addEventListener('click', closeTopicOrderModal);
  }

  const topicOrderMod = document.getElementById('topicOrderModal');
  if (topicOrderMod) {
    topicOrderMod.addEventListener('click', (e) => {
      if (e.target.id === 'topicOrderModal') closeTopicOrderModal();
    });
  }

  const btnApplyTopicOrder = document.getElementById('btnApplyTopicOrder');
  if (btnApplyTopicOrder) {
    btnApplyTopicOrder.addEventListener('click', applyTopicOrder);
  }

  const btnResetTopicOrder = document.getElementById('btnResetTopicOrder');
  if (btnResetTopicOrder) {
    btnResetTopicOrder.addEventListener('click', resetTopicOrder);
  }

  // Resume Modal listeners
  const btnOpenResume = document.getElementById('btnOpenResume');
  if (btnOpenResume) {
    btnOpenResume.addEventListener('click', openResumeModal);
  }

  const btnCloseResume = document.getElementById('btnCloseResumeModal');
  if (btnCloseResume) {
    btnCloseResume.addEventListener('click', closeResumeModal);
  }

  const resumeMod = document.getElementById('resumeModal');
  if (resumeMod) {
    resumeMod.addEventListener('click', (e) => {
      if (e.target.id === 'resumeModal') closeResumeModal();
    });
  }

  const btnResumeInteractive = document.getElementById('btnResumeInteractive');
  const btnResumeImage = document.getElementById('btnResumeImage');
  const containerInteractive = document.getElementById('resumeInteractiveContainer');
  const containerImage = document.getElementById('resumeImageContainer');

  if (btnResumeInteractive && btnResumeImage) {
    btnResumeInteractive.addEventListener('click', () => {
      btnResumeInteractive.className = 'cyber-btn btn-neon';
      btnResumeImage.className = 'cyber-btn btn-glass';
      containerInteractive.classList.remove('hidden');
      containerImage.classList.add('hidden');
    });

    btnResumeImage.addEventListener('click', () => {
      btnResumeImage.className = 'cyber-btn btn-neon';
      btnResumeInteractive.className = 'cyber-btn btn-glass';
      containerImage.classList.remove('hidden');
      containerInteractive.classList.add('hidden');
    });
  }
}

// [40, 41, 42, 60] -> "40-42, 60"
function formatDayList(days) {
  const parts = [];
  cleanDayNumbers(days).forEach(d => {
    const last = parts[parts.length - 1];
    if (last && last[1] === d - 1) last[1] = d;
    else parts.push([d, d]);
  });
  return parts.map(([a, b]) => (a === b ? `${a}` : `${a}-${b}`)).join(', ');
}

// "40-42, 60" -> [40, 41, 42, 60]. Returns null when something can't be read.
function parseDayList(text) {
  const days = [];
  for (const part of text.split(',').map(s => s.trim()).filter(Boolean)) {
    const m = part.match(/^(?:day\s*)?(\d+)(?:\s*-\s*(?:day\s*)?(\d+))?$/i);
    if (!m) return null;
    const from = Number(m[1]);
    const to = m[2] ? Number(m[2]) : from;
    if (from < 1 || to < from || to > MAX_DAY_NUMBER) return null;
    for (let d = from; d <= to; d++) days.push(d);
  }
  return cleanDayNumbers(days);
}

function fillConfigInputs() {
  const startEl = document.getElementById('startDay');
  if (startEl) startEl.value = userConfig.startDay;

  const caEl = document.getElementById('caExams');
  if (caEl) caEl.value = formatDayList(userConfig.zeroProblemDays);

  const finalEl = document.getElementById('finalExams');
  if (finalEl) finalEl.value = formatDayList(userConfig.oneProblemDays);
}

// Read the config drawer. Returns false (and says why) if an entry can't be read.
function parseAndUpdateConfig() {
  const startDay = Number(document.getElementById('startDay').value || 1);
  const zeroDays = parseDayList(document.getElementById('caExams').value);
  const oneDays = parseDayList(document.getElementById('finalExams').value);

  if (!Number.isInteger(startDay) || startDay < 1 || startDay > MAX_DAY_NUMBER) {
    showNotificationToast('Start day must be a whole number, like 1');
    return false;
  }
  if (!zeroDays || !oneDays) {
    showNotificationToast('Write exam days as numbers, like 40-44, 60');
    return false;
  }

  userConfig.startDay = startDay;
  userConfig.zeroProblemDays = zeroDays;
  userConfig.oneProblemDays = oneDays;
  saveConfigData();
  return true;
}

// Populate Topic Dropdown
function populateTopicFilter() {
  const select = document.getElementById('topicFilter');
  if (!select) return;

  const topicOrder = getActiveTopicOrder();
  select.innerHTML = '<option value="ALL">All Steps / Topics</option>';
  
  if (topicOrder && Array.isArray(topicOrder)) {
    topicOrder.forEach(stepName => {
      const opt = document.createElement('option');
      opt.value = stepName;
      opt.textContent = stepLabel(stepName);
      select.appendChild(opt);
    });
  }

  populateSubtopicFilter('ALL');
}

// Populate Subtopic Dropdown
function populateSubtopicFilter(selectedTopic) {
  const select = document.getElementById('subtopicFilter');
  if (!select) return;

  select.innerHTML = '<option value="ALL">All Subtopics</option>';

  const activeData = getActiveDataset();
  let filtered = activeData;
  if (selectedTopic !== 'ALL') {
    filtered = activeData.filter(item => item.step === selectedTopic);
  }

  const subtopics = [...new Set(filtered.map(item => item.subtopic))];
  subtopics.forEach(subName => {
    const opt = document.createElement('option');
    opt.value = subName;
    opt.textContent = subName;
    select.appendChild(opt);
  });
}

// SCHEDULING ENGINE

// How many problems a normal (non-exam) day takes.
// `left` is how many problems remain in the current topic; a day never mixes two topics.
function getNormalDaySize(nextProblems, left) {
  if (BASIC_TOPICS.includes(nextProblems[0].step)) return BASICS_PER_DAY;

  const firstThree = nextProblems.slice(0, PROBLEMS_PER_DAY);
  const isEasyDay = left >= PROBLEMS_PER_EASY_DAY && firstThree.every(p => p.difficulty === 'Easy');
  const size = isEasyDay ? PROBLEMS_PER_EASY_DAY : PROBLEMS_PER_DAY;

  // Don't leave a single problem alone on the topic's last day: 4 -> 2 + 2, 5 easy -> 3 + 2
  return left === size + 1 ? size - 1 : size;
}

function recalculateTimetable() {
  const topicOrder = getActiveTopicOrder() || [];
  const position = new Map(topicOrder.map((t, i) => [t, i]));
  const placeOf = p => (position.has(p.step) ? position.get(p.step) : 9999);

  // Stable sort: inside a topic the dataset order stays (subtopic by subtopic, Easy -> Medium -> Hard)
  const sortedProblems = [...getActiveDataset()].sort((a, b) => placeOf(a) - placeOf(b));

  const zeroDays = userConfig.zeroProblemDays || [];
  const zeroSet = new Set(zeroDays);
  const oneSet = new Set(userConfig.oneProblemDays || []);
  const isPreExamWeek = day => zeroDays.some(exam => exam - day > 0 && exam - day <= 7);

  const total = sortedProblems.length;
  let problemIdx = 0;
  let day = userConfig.startDay || 1;
  scheduledData = [];

  while (problemIdx < total) {
    const topic = sortedProblems[problemIdx].step;
    let topicEnd = problemIdx;
    while (topicEnd < total && sortedProblems[topicEnd].step === topic) topicEnd++;
    const left = topicEnd - problemIdx;

    let dayType = 'NORMAL';
    let daySize;

    if (zeroSet.has(day)) {
      dayType = 'EXAM_DAY';
      daySize = 0;
    } else if (oneSet.has(day)) {
      dayType = 'ONE_PROB_DAY';
      daySize = 1;
    } else if (isPreExamWeek(day)) {
      dayType = 'PRE_EXAM_WEEK';
      daySize = 2;
    } else {
      daySize = getNormalDaySize(sortedProblems.slice(problemIdx, topicEnd), left);
    }

    const dayNumber = day;
    const problems = sortedProblems
      .slice(problemIdx, problemIdx + Math.min(daySize, left))
      .map(p => ({ ...p, scheduledDay: dayNumber }));

    scheduledData.push({
      day: dayNumber,
      dayLabel: `Day ${dayNumber}`,
      dayType: dayType,
      quota: problems.length,
      problems: problems
    });

    problemIdx += problems.length;
    day++;
  }

  updateDashboardStats();
}

// Update Top HUD Metrics
function updateDashboardStats() {
  const activeData = getActiveDataset();
  const activeSet = getActiveCompletedSet();

  const total = activeData.length;
  const completedCount = activeData.filter(p => activeSet.has(p.id)).length;
  const percentage = total > 0 ? Math.round((completedCount / total) * 100) : 0;

  const compEl = document.getElementById('completedCount');
  if (compEl) compEl.textContent = completedCount;

  const totEl = document.getElementById('totalCount');
  if (totEl) totEl.textContent = total;

  const percEl = document.getElementById('percentBadge');
  if (percEl) percEl.textContent = `${percentage}%`;

  const fillEl = document.getElementById('progressBarFill');
  if (fillEl) fillEl.style.width = `${percentage}%`;

  let easy = 0, med = 0, hard = 0;
  activeData.forEach(p => {
    if (p.difficulty === 'Easy') easy++;
    else if (p.difficulty === 'Medium') med++;
    else if (p.difficulty === 'Hard') hard++;
  });

  const eEl = document.getElementById('easyCount');
  if (eEl) eEl.textContent = easy;

  const mEl = document.getElementById('mediumCount');
  if (mEl) mEl.textContent = med;

  const hEl = document.getElementById('hardCount');
  if (hEl) hEl.textContent = hard;

  const eBar = document.getElementById('easyBar');
  if (eBar) eBar.style.width = `${total > 0 ? Math.round((easy / total) * 100) : 0}%`;

  const mBar = document.getElementById('mediumBar');
  if (mBar) mBar.style.width = `${total > 0 ? Math.round((med / total) * 100) : 0}%`;

  const hBar = document.getElementById('hardBar');
  if (hBar) hBar.style.width = `${total > 0 ? Math.round((hard / total) * 100) : 0}%`;

  if (scheduledData.length > 0) {
    const lastDay = scheduledData[scheduledData.length - 1];
    const endEl = document.getElementById('estimatedEndDate');
    if (endEl) endEl.textContent = lastDay.dayLabel.toUpperCase();

    const spanEl = document.getElementById('totalDaysSpan');
    if (spanEl) spanEl.textContent = `${scheduledData.length} total preparation days scheduled`;
  }

  renderTodayPanel();
}

// Render View
function render() {
  const container = document.getElementById('timetableContainer');
  if (!container) return;

  container.innerHTML = '';

  const searchEl = document.getElementById('searchInput');
  const search = searchEl ? searchEl.value.toLowerCase().trim() : '';

  const topSel = document.getElementById('topicFilter');
  const topicSel = topSel ? topSel.value : 'ALL';

  const subSel = document.getElementById('subtopicFilter');
  const subtopicSel = subSel ? subSel.value : 'ALL';

  const dSel = document.getElementById('difficultyFilter');
  const diffSel = dSel ? dSel.value : 'ALL';

  const stSel = document.getElementById('statusFilter');
  const statusSel = stSel ? stSel.value : 'ALL';

  const activeSet = getActiveCompletedSet();

  const matchesFilter = (problem) => {
    if (!problem) return false;
    
    if (search) {
      const matchTitle = problem.title.toLowerCase().includes(search);
      const matchStep = stepLabel(problem.step).toLowerCase().includes(search);
      const matchSub = problem.subtopic.toLowerCase().includes(search);
      if (!matchTitle && !matchStep && !matchSub) return false;
    }

    if (topicSel !== 'ALL' && problem.step !== topicSel) return false;
    if (subtopicSel !== 'ALL' && problem.subtopic !== subtopicSel) return false;
    if (diffSel !== 'ALL' && problem.difficulty !== diffSel) return false;

    const isComp = activeSet.has(problem.id);
    if (statusSel === 'COMPLETED' && !isComp) return false;
    if (statusSel === 'PENDING' && isComp) return false;

    return true;
  };

  if (currentViewMode === 'TIMETABLE') {
    renderTimetableMode(container, matchesFilter);
  } else {
    renderTopicMode(container, matchesFilter);
  }
}

function renderTimetableMode(container, matchesFilter) {
  let renderedDaysCount = 0;

  scheduledData.forEach((dayGroup) => {
    const filteredProbs = dayGroup.problems.filter(matchesFilter);

    if (dayGroup.dayType === 'EXAM_DAY') {
      const el = document.createElement('div');
      el.className = 'day-group card-hud rest-day-card';
      el.innerHTML = `
        <div class="day-header" style="border:none; margin:0; padding:0;">
          <div class="day-title-box">
            <span class="day-date-tag day-tag-ca"><i class="fa-solid fa-ban"></i> ${dayGroup.dayLabel}</span>
            <h4>CA EXAM PAUSE — INTENSIVE REVISION (0 DSA PROBLEMS)</h4>
          </div>
        </div>
      `;
      container.appendChild(el);
      renderedDaysCount++;
      return;
    }

    if (filteredProbs.length === 0) return;

    renderedDaysCount++;
    const dayEl = document.createElement('div');
    dayEl.className = 'day-group card-hud';

    let tagClass = '';
    const countText = `${dayGroup.quota} Problem${dayGroup.quota === 1 ? '' : 's'}`;
    let tagText = countText;
    if (dayGroup.dayType === 'PRE_EXAM_WEEK') {
      tagClass = 'day-tag-preca';
      tagText = `${countText} (Pre-Exam Week)`;
    } else if (dayGroup.dayType === 'ONE_PROB_DAY') {
      tagClass = 'day-tag-final';
      tagText = `${countText} (Final Sem)`;
    }

    dayEl.innerHTML = `
      <div class="day-header">
        <div class="day-title-box">
          <span class="day-date-tag ${tagClass}">${dayGroup.dayLabel}</span>
          <span class="day-quota-info"><i class="fa-solid fa-shield-cat"></i> Quota: ${tagText}</span>
        </div>
      </div>
      <table class="problems-table">
        <thead>
          <tr>
            <th class="check-cell">Status</th>
            <th>Problem Name</th>
            <th>Step & Subtopic</th>
            <th>Difficulty</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody id="day-body-${dayGroup.day}">
        </tbody>
      </table>
    `;

    container.appendChild(dayEl);
    const tbody = dayEl.querySelector(`#day-body-${dayGroup.day}`);

    filteredProbs.forEach(prob => {
      tbody.appendChild(createProblemRow(prob));
    });
  });

  if (renderedDaysCount === 0) {
    container.innerHTML = `<div class="card-hud" style="padding: 2rem; text-align: center; color: var(--text-muted);">No problems match your current search/filter parameters.</div>`;
  }
}

function renderTopicMode(container, matchesFilter) {
  const stepsMap = {};
  const activeData = getActiveDataset();

  activeData.forEach(prob => {
    if (!matchesFilter(prob)) return;
    if (!stepsMap[prob.step]) stepsMap[prob.step] = [];
    stepsMap[prob.step].push(prob);
  });

  const stepKeys = Object.keys(stepsMap);
  const topicOrder = getActiveTopicOrder();
  if (topicOrder && Array.isArray(topicOrder)) {
    stepKeys.sort((a, b) => topicOrder.indexOf(a) - topicOrder.indexOf(b));
  }

  if (stepKeys.length === 0) {
    container.innerHTML = `<div class="card-hud" style="padding: 2rem; text-align: center; color: var(--text-muted);">No problems match your current search/filter parameters.</div>`;
    return;
  }

  stepKeys.forEach(stepName => {
    const problems = stepsMap[stepName];
    const stepEl = document.createElement('div');
    stepEl.className = 'day-group card-hud';

    stepEl.innerHTML = `
      <div class="day-header">
        <div class="day-title-box">
          <span class="day-date-tag">${stepLabel(stepName)}</span>
          <span class="day-quota-info">(${problems.length} Problems)</span>
        </div>
      </div>
      <table class="problems-table">
        <thead>
          <tr>
            <th class="check-cell">Status</th>
            <th>Problem Name</th>
            <th>Subtopic</th>
            <th>Difficulty</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody class="step-body">
        </tbody>
      </table>
    `;

    container.appendChild(stepEl);
    const tbody = stepEl.querySelector('.step-body');

    problems.forEach(prob => {
      tbody.appendChild(createProblemRow(prob));
    });
  });
}

// Some Striver questions (patterns, linked list drills, ...) don't exist on LeetCode
function platformOf(url) {
  if (url.includes('geeksforgeeks.org')) return 'GFG';
  if (url.includes('takeuforward.org')) return 'TUF';
  return 'LeetCode';
}

// The written C++ solution for a question, if there is one (see solutions.js)
function solutionOf(prob) {
  const match = prob.leetcodeUrl.match(/\/problems\/([^/]+)/);
  const slug = match && (platformOf(prob.leetcodeUrl) === 'GFG' ? `gfg:${match[1]}` : match[1]);
  return solutionsData[prob.id] || solutionsData[slug];
}

function escapeHtml(text) {
  return String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function createProblemRow(prob) {
  const activeSet = getActiveCompletedSet();
  const isDone = activeSet.has(prob.id);
  const tr = document.createElement('tr');
  tr.className = `problem-row ${isDone ? 'completed' : ''}`;

  let diffBadgeClass = 'badge-easy';
  if (prob.difficulty === 'Medium') diffBadgeClass = 'badge-medium';
  if (prob.difficulty === 'Hard') diffBadgeClass = 'badge-hard';

  tr.innerHTML = `
    <td class="check-cell">
      <input type="checkbox" class="custom-checkbox" ${isDone ? 'checked' : ''}>
    </td>
    <td class="prob-title">${prob.title}</td>
    <td class="prob-meta">${stepLabel(prob.step)} <i class="fa-solid fa-angle-right" style="font-size: 0.7rem;"></i> <strong>${prob.subtopic}</strong></td>
    <td><span class="badge ${diffBadgeClass}">${prob.difficulty}</span></td>
    <td>
      <div class="action-links">
        <a href="${prob.leetcodeUrl}" target="_blank" class="link-btn link-lc" title="Direct ${platformOf(prob.leetcodeUrl)} Link">
          <i class="fa-solid fa-arrow-up-right-from-square"></i> ${platformOf(prob.leetcodeUrl)}
        </a>
        <a href="${prob.youtubeUrl}" target="_blank" class="link-btn link-yt" title="YouTube Video Tutorial">
          <i class="fa-brands fa-youtube"></i> Video
        </a>
        <button class="link-btn link-info btn-explain" title="${solutionOf(prob) ? 'Idea, steps and C++ code' : 'The key idea for this question'}">
          <i class="fa-solid fa-lightbulb"></i> ${solutionOf(prob) ? 'Solution' : 'Hint'}
        </button>
      </div>
    </td>
  `;

  const checkbox = tr.querySelector('.custom-checkbox');
  checkbox.addEventListener('change', (e) => {
    const isChecked = e.target.checked;
    const previousState = !isChecked;

    if (isChecked) {
      activeSet.add(prob.id);
      tr.classList.add('completed');
    } else {
      activeSet.delete(prob.id);
      tr.classList.remove('completed');
    }

    const previousRevise = markSolved(currentSheetMode, prob.id, isChecked);
    saveCompletedData(); // saved locally at once; no need to wait for the optional server copy
    updateDashboardStats();

    pushUndoAction({
      type: 'TOGGLE_CHECK',
      problemId: prob.id,
      problemTitle: prob.title,
      sheetMode: currentSheetMode,
      previousState: previousState,
      previousRevise: previousRevise,
      newState: isChecked
    });
  });

  const explainBtn = tr.querySelector('.btn-explain');
  explainBtn.addEventListener('click', () => {
    openModal(prob);
  });

  return tr;
}

// SOLUTION MODAL HANDLER
function openModal(prob) {
  document.getElementById('modalProblemTitle').textContent = prob.title;
  document.getElementById('modalBreadcrumbText').innerHTML = `<i class="fa-solid fa-folder-tree"></i> ${stepLabel(prob.step)} <i class="fa-solid fa-angle-right"></i> <strong>${prob.subtopic}</strong>`;

  document.getElementById('modalTopicBadge').textContent = stepLabel(prob.step);
  document.getElementById('modalSubtopicBadge').textContent = prob.subtopic;

  const diffBadge = document.getElementById('modalDiffBadge');
  diffBadge.textContent = prob.difficulty;
  diffBadge.className = `badge ${prob.difficulty === 'Easy' ? 'badge-easy' : prob.difficulty === 'Medium' ? 'badge-medium' : 'badge-hard'}`;

  const solution = solutionOf(prob);
  document.getElementById('modalExplanationContainer').innerHTML = solution ? solutionHtml(prob, solution) : hintHtml(prob);

  const solveLink = document.getElementById('modalLeetcodeLink');
  solveLink.href = prob.leetcodeUrl;
  solveLink.innerHTML = `<i class="fa-solid fa-arrow-up-right-from-square"></i> Solve on ${platformOf(prob.leetcodeUrl)}`;
  document.getElementById('modalYoutubeLink').href = prob.youtubeUrl;

  document.getElementById('explanationModal').classList.remove('hidden');
}

function askedAtHtml(prob) {
  return prob.askedAt ? `<p><strong>Asked at:</strong> ${prob.askedAt.join(', ')}</p>` : '';
}

function solutionHtml(prob, solution) {
  const gfgNote = platformOf(prob.leetcodeUrl) === 'GFG'
    ? '<p>If the GFG starter code uses another function name, keep theirs and copy only the body.</p>'
    : '';

  return `
    <div class="explanation-section">
      <h3><i class="fa-solid fa-bullseye"></i> 1. Problem & Example</h3>
      <p>${escapeHtml(solution.problem)}</p>
      <div class="code-block-box example-box">Input:  ${escapeHtml(solution.input)}
Output: ${escapeHtml(solution.output)}</div>
      ${askedAtHtml(prob)}
    </div>

    <div class="explanation-section">
      <h3><i class="fa-solid fa-lightbulb"></i> 2. Main Idea</h3>
      <p>${escapeHtml(solution.idea)}</p>
    </div>

    <div class="explanation-section">
      <h3><i class="fa-solid fa-list-check"></i> 3. Steps</h3>
      <div class="algorithm-steps-box">
        <ol>${solution.steps.map(step => `<li>${escapeHtml(step)}</li>`).join('')}</ol>
      </div>
    </div>

    <div class="explanation-section">
      <h3><i class="fa-solid fa-code"></i> 4. C++ Code</h3>
      <details class="code-reveal">
        <summary>Try it yourself first, then click to see the code</summary>
        <div class="code-block-box">${escapeHtml(solution.code)}</div>
        ${gfgNote}
      </details>
    </div>

    <div class="explanation-section complexity-grid">
      <div class="complexity-card">
        <span class="comp-label"><i class="fa-solid fa-stopwatch"></i> TIME COMPLEXITY</span>
        <span class="comp-val">${escapeHtml(solution.time)}</span>
      </div>
      <div class="complexity-card">
        <span class="comp-label"><i class="fa-solid fa-memory"></i> SPACE COMPLEXITY</span>
        <span class="comp-val">${escapeHtml(solution.space)}</span>
      </div>
    </div>

    <div class="explanation-section">
      <h3><i class="fa-solid fa-triangle-exclamation"></i> 5. Watch Out</h3>
      <div class="intuition-callout-box">${escapeHtml(solution.mistake)}</div>
    </div>
  `;
}

// Questions without a written solution yet
function hintHtml(prob) {
  return `
    <div class="explanation-section">
      <h3><i class="fa-solid fa-lightbulb"></i> Key Idea</h3>
      <p>${escapeHtml(prob.explanation)}</p>
      ${askedAtHtml(prob)}
    </div>
    <div class="explanation-section">
      <p>There is no written C++ solution for this question yet. Try it with the idea above, then check the video.</p>
    </div>
  `;
}

function closeModal() {
  document.getElementById('explanationModal').classList.add('hidden');
}

// TOPIC REORDERING OPERATIONS & MODAL CONTROLLERS
let tempTopicOrder = [];

function openTopicOrderModal() {
  const currentTopics = currentSheetMode === 'STRIVER' ? userConfig.striverTopicOrder : userConfig.customTopicOrder;
  tempTopicOrder = [...currentTopics];

  const sheetNameEl = document.getElementById('topicOrderSheetName');
  if (sheetNameEl) {
    sheetNameEl.textContent = currentSheetMode === 'STRIVER' ? 'Striver A2Z Sheet' : 'My Custom Sheet';
  }

  renderTopicOrderList();
  document.getElementById('topicOrderModal').classList.remove('hidden');
}

function closeTopicOrderModal() {
  document.getElementById('topicOrderModal').classList.add('hidden');
}

function renderTopicOrderList() {
  const container = document.getElementById('topicListContainer');
  if (!container) return;

  container.innerHTML = '';

  tempTopicOrder.forEach((topic, idx) => {
    const item = document.createElement('div');
    item.className = 'topic-reorder-item';
    item.setAttribute('draggable', 'true');
    item.setAttribute('data-index', idx);

    // Left section: drag handle and text label
    const leftSec = document.createElement('div');
    leftSec.className = 'topic-reorder-item-left';
    leftSec.innerHTML = `
      <i class="fa-solid fa-grip-vertical topic-drag-handle"></i>
      <span class="topic-reorder-item-title">Step ${idx + 1}: ${topic}</span>
    `;

    // Right section: Move Up / Down button controls
    const rightSec = document.createElement('div');
    rightSec.className = 'topic-reorder-item-right';
    
    const upBtn = document.createElement('button');
    upBtn.className = 'topic-reorder-btn';
    upBtn.innerHTML = '<i class="fa-solid fa-arrow-up"></i>';
    upBtn.disabled = idx === 0;
    upBtn.title = "Move Up";
    upBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      swapTopics(idx, idx - 1);
    });

    const downBtn = document.createElement('button');
    downBtn.className = 'topic-reorder-btn';
    downBtn.innerHTML = '<i class="fa-solid fa-arrow-down"></i>';
    downBtn.disabled = idx === tempTopicOrder.length - 1;
    downBtn.title = "Move Down";
    downBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      swapTopics(idx, idx + 1);
    });

    rightSec.appendChild(upBtn);
    rightSec.appendChild(downBtn);

    item.appendChild(leftSec);
    item.appendChild(rightSec);

    // HTML5 drag and drop events
    item.addEventListener('dragstart', handleDragStart);
    item.addEventListener('dragover', handleDragOver);
    item.addEventListener('dragenter', handleDragEnter);
    item.addEventListener('dragleave', handleDragLeave);
    item.addEventListener('dragend', handleDragEnd);
    item.addEventListener('drop', handleDrop);

    container.appendChild(item);
  });
}

function swapTopics(idx1, idx2) {
  const temp = tempTopicOrder[idx1];
  tempTopicOrder[idx1] = tempTopicOrder[idx2];
  tempTopicOrder[idx2] = temp;
  renderTopicOrderList();
}

// Drag & Drop Handlers
let dragSourceEl = null;

function handleDragStart(e) {
  this.classList.add('dragging');
  dragSourceEl = this;
  e.dataTransfer.effectAllowed = 'move';
  // Standard drag behavior
  e.dataTransfer.setData('text/plain', this.getAttribute('data-index'));
}

function handleDragOver(e) {
  if (e.preventDefault) {
    e.preventDefault();
  }
  return false;
}

function handleDragEnter(e) {
  this.classList.add('over');
}

function handleDragLeave(e) {
  this.classList.remove('over');
}

function handleDragEnd(e) {
  this.classList.remove('dragging');
  const items = document.querySelectorAll('.topic-reorder-item');
  items.forEach(item => {
    item.classList.remove('over');
  });
}

function handleDrop(e) {
  e.stopPropagation();
  e.preventDefault();
  
  if (dragSourceEl !== this) {
    const fromIdx = parseInt(dragSourceEl.getAttribute('data-index'), 10);
    const toIdx = parseInt(this.getAttribute('data-index'), 10);
    
    // Reorder tempTopicOrder array
    const movedItem = tempTopicOrder.splice(fromIdx, 1)[0];
    tempTopicOrder.splice(toIdx, 0, movedItem);
    
    renderTopicOrderList();
  }
  return false;
}

async function applyTopicOrder() {
  if (currentSheetMode === 'STRIVER') {
    userConfig.striverTopicOrder = [...tempTopicOrder];
  } else {
    userConfig.customTopicOrder = [...tempTopicOrder];
  }

  await saveConfigData();
  populateTopicFilter();
  recalculateTimetable();
  render();
  closeTopicOrderModal();
  showNotificationToast("Topic order updated & timetable recalculated!");
}

async function resetTopicOrder() {
  if (confirm("Reset topic order back to the default sequence?")) {
    const dataset = getActiveDataset();
    const defaultOrder = [...new Set(dataset.map(item => item.step))];
    tempTopicOrder = [...defaultOrder];
    renderTopicOrderList();
  }
}

function openResumeModal() {
  document.getElementById('resumeModal').classList.remove('hidden');
}

function closeResumeModal() {
  document.getElementById('resumeModal').classList.add('hidden');
}

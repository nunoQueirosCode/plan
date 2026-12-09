import {
  DAYS_OF_WEEK,
  DEFAULT_DAY_SELECTIONS,
  DEFAULT_PROFILE,
  DEFAULT_SCHEDULE,
  DEFAULT_TIMES,
  getTodayDayId
} from './data/config.js';

const STORAGE_KEY = 'planoFitState_v2';
const LEGACY_KEY = 'planoFitState';

function createEmptyDayLog(dayId) {
  return {
    mealStatus: {}, // { [mealId]: 'done' | 'free' }
    selectedOptions: { ...DEFAULT_DAY_SELECTIONS[dayId] }
  };
}

function createDefaultWeekLogs() {
  return Object.fromEntries(DAYS_OF_WEEK.map(d => [d.id, createEmptyDayLog(d.id)]));
}

function createDefaultSchedule() {
  return Object.fromEntries(
    DAYS_OF_WEEK.map(d => [
      d.id,
      {
        isTraining: DEFAULT_SCHEDULE[d.id].isTraining,
        times: { ...DEFAULT_TIMES, ...DEFAULT_SCHEDULE[d.id].times }
      }
    ])
  );
}

function createDefaultState() {
  return {
    version: 2,
    activeTab: 'meals',
    selectedDay: getTodayDayId(),
    profile: { ...DEFAULT_PROFILE },
    schedule: createDefaultSchedule(),
    weekLogs: createDefaultWeekLogs(),
    excludedIngredients: [],
    shopType: 'week',
    checkedShop: {}
  };
}

function normalizeSchedule(rawSchedule) {
  const base = createDefaultSchedule();
  if (!rawSchedule || typeof rawSchedule !== 'object') return base;

  DAYS_OF_WEEK.forEach(({ id }) => {
    const entry = rawSchedule[id];
    if (!entry || typeof entry !== 'object') return;
    base[id] = {
      isTraining: typeof entry.isTraining === 'boolean' ? entry.isTraining : base[id].isTraining,
      times: {
        ...base[id].times,
        ...(entry.times && typeof entry.times === 'object' ? entry.times : {})
      }
    };
  });

  return base;
}

function normalizeWeekLogs(rawLogs) {
  const base = createDefaultWeekLogs();
  if (!rawLogs || typeof rawLogs !== 'object') return base;

  DAYS_OF_WEEK.forEach(({ id }) => {
    const entry = rawLogs[id];
    if (!entry || typeof entry !== 'object') return;
    base[id] = {
      mealStatus: entry.mealStatus && typeof entry.mealStatus === 'object' ? { ...entry.mealStatus } : {},
      selectedOptions: {
        ...base[id].selectedOptions,
        ...(entry.selectedOptions && typeof entry.selectedOptions === 'object' ? entry.selectedOptions : {})
      }
    };
  });

  return base;
}

function migrateLegacyState(base) {
  try {
    const legacyRaw = localStorage.getItem(LEGACY_KEY);
    if (!legacyRaw) return base;
    const legacy = JSON.parse(legacyRaw);
    const today = base.selectedDay;

    if (legacy?.checkedMeals && typeof legacy.checkedMeals === 'object') {
      Object.entries(legacy.checkedMeals).forEach(([mealId, checked]) => {
        if (checked && mealId !== 'm6') {
          base.weekLogs[today].mealStatus[mealId] = 'done';
        }
      });
    }
    if (legacy?.checkedShop && typeof legacy.checkedShop === 'object') {
      base.checkedShop = { ...legacy.checkedShop };
    }
    if (legacy?.shopType === 'week' || legacy?.shopType === 'month') {
      base.shopType = legacy.shopType;
    }
  } catch {
    // Ignore malformed legacy state
  }
  return base;
}

function loadState() {
  const base = createDefaultState();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return migrateLegacyState(base);
    const parsed = JSON.parse(raw);
    const validDay = DAYS_OF_WEEK.some(d => d.id === parsed?.selectedDay) ? parsed.selectedDay : base.selectedDay;
    const validTab = ['meals', 'recipes', 'shop', 'config'].includes(parsed?.activeTab) ? parsed.activeTab : 'meals';

    return {
      ...base,
      activeTab: validTab,
      selectedDay: validDay,
      profile: {
        ...base.profile,
        ...(parsed?.profile && typeof parsed.profile === 'object' ? parsed.profile : {})
      },
      schedule: normalizeSchedule(parsed?.schedule),
      weekLogs: normalizeWeekLogs(parsed?.weekLogs),
      excludedIngredients: Array.isArray(parsed?.excludedIngredients) ? parsed.excludedIngredients : [],
      shopType: parsed?.shopType === 'month' ? 'month' : 'week',
      checkedShop: parsed?.checkedShop && typeof parsed.checkedShop === 'object' ? { ...parsed.checkedShop } : {}
    };
  } catch {
    return base;
  }
}

export const state = loadState();

export function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota or private browsing errors
  }
}

export function getExcludedSet() {
  return new Set(state.excludedIngredients);
}

export function setActiveTab(tab) {
  if (!['meals', 'recipes', 'shop', 'config'].includes(tab)) return;
  state.activeTab = tab;
  saveState();
}

export function setSelectedDay(dayId) {
  if (!DAYS_OF_WEEK.some(d => d.id === dayId)) return;
  state.selectedDay = dayId;
  saveState();
}

export function toggleMealStatus(dayId, mealId, targetStatus) {
  const dayLog = state.weekLogs[dayId];
  if (!dayLog) return;
  if (dayLog.mealStatus[mealId] === targetStatus) {
    delete dayLog.mealStatus[mealId];
  } else {
    dayLog.mealStatus[mealId] = targetStatus;
  }
  saveState();
}

export function selectMealOption(dayId, mealId, optionId) {
  const dayLog = state.weekLogs[dayId];
  if (!dayLog) return;
  dayLog.selectedOptions[mealId] = optionId;
  saveState();
}

export function resetDayLog(dayId) {
  const dayLog = state.weekLogs[dayId];
  if (!dayLog) return;
  dayLog.mealStatus = {};
  saveState();
}

export function resetWeekLogs() {
  DAYS_OF_WEEK.forEach(({ id }) => {
    state.weekLogs[id].mealStatus = {};
  });
  saveState();
}

export function updateProfile(patch) {
  state.profile = { ...state.profile, ...patch };
  saveState();
}

export function toggleTrainingDay(dayId) {
  const entry = state.schedule[dayId];
  if (!entry) return;
  entry.isTraining = !entry.isTraining;
  saveState();
}

export function updateMealTime(dayId, mealId, timeValue) {
  const entry = state.schedule[dayId];
  if (!entry || !timeValue) return;
  entry.times[mealId] = timeValue;
  saveState();
}

export function copyTimesToAllDays(sourceDayId) {
  const source = state.schedule[sourceDayId];
  if (!source) return;
  DAYS_OF_WEEK.forEach(({ id }) => {
    state.schedule[id].times = { ...source.times };
  });
  saveState();
}

export function toggleExcludedIngredient(ingredientId) {
  const set = new Set(state.excludedIngredients);
  if (set.has(ingredientId)) {
    set.delete(ingredientId);
  } else {
    set.add(ingredientId);
  }
  state.excludedIngredients = [...set];
  saveState();
}

export function clearExcludedIngredients() {
  state.excludedIngredients = [];
  saveState();
}

export function resetAllConfig() {
  state.profile = { ...DEFAULT_PROFILE };
  state.schedule = createDefaultSchedule();
  state.excludedIngredients = [];
  saveState();
}

export function setShopType(type) {
  if (type !== 'week' && type !== 'month') return;
  state.shopType = type;
  saveState();
}

export function toggleShopItem(id) {
  state.checkedShop[id] = !state.checkedShop[id];
  saveState();
}

export function clearShoppingList(itemIds) {
  itemIds.forEach(id => {
    delete state.checkedShop[id];
  });
  saveState();
}

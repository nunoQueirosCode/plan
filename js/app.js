import {
  clearShoppingList,
  resetDayLog,
  resetWeekLogs,
  selectMealOption,
  setActiveTab,
  setSelectedDay,
  setShopType,
  state,
  toggleMealStatus,
  toggleShopItem
} from './state.js';
import { renderMeals } from './components/meals.js';
import { initBatchCalculator, renderRecipes } from './components/recipes.js';
import { getActiveShopItemIds, renderShop } from './components/shopping.js';
import { initConfigEvents, renderConfig } from './components/config.js';

const TABS = ['meals', 'recipes', 'shop', 'config'];

function renderAll({ skipConfig = false } = {}) {
  renderMeals();
  renderRecipes();
  renderShop();
  if (!skipConfig) {
    renderConfig();
  }
}

function switchTab(tab, { scroll = true } = {}) {
  if (!TABS.includes(tab)) return;
  setActiveTab(tab);

  TABS.forEach(t => {
    const panel = document.getElementById(`tab-${t}`);
    const nav = document.getElementById(`nav-${t}`);
    const isActive = t === tab;

    panel.classList.toggle('hidden', !isActive);
    nav.setAttribute('aria-current', isActive ? 'page' : 'false');
    nav.className = isActive
      ? 'flex flex-col items-center justify-center gap-0.5 text-emerald-400 font-semibold text-[11px]'
      : 'flex flex-col items-center justify-center gap-0.5 text-slate-400 font-medium text-[11px]';
  });

  if (scroll) {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

function bindEvents() {
  document.getElementById('headerCarbBadge')?.addEventListener('click', () => {
    switchTab('config');
  });

  document.getElementById('tab-meals')?.addEventListener('click', event => {
    const btn = event.target.closest('[data-action]');
    if (!btn) return;
    const { action, dayId, mealId, optionId } = btn.dataset;

    if (action === 'select-day' && dayId) {
      setSelectedDay(dayId);
      renderMeals();
    } else if (action === 'toggle-done' && mealId) {
      toggleMealStatus(state.selectedDay, mealId, 'done');
      renderMeals();
    } else if (action === 'toggle-free' && mealId) {
      toggleMealStatus(state.selectedDay, mealId, 'free');
      renderMeals();
    } else if (action === 'select-option' && mealId && optionId) {
      selectMealOption(state.selectedDay, mealId, optionId);
      renderMeals();
    } else if (action === 'reset-day') {
      resetDayLog(state.selectedDay);
      renderMeals();
    } else if (action === 'reset-week') {
      resetWeekLogs();
      renderMeals();
    } else if (action === 'open-config-filters') {
      switchTab('config', { scroll: false });
      document.getElementById('ingredientFilterSection')?.scrollIntoView({ behavior: 'smooth' });
    }
  });

  document.getElementById('btnShopWeek')?.addEventListener('click', () => {
    setShopType('week');
    renderShop();
  });

  document.getElementById('btnShopMonth')?.addEventListener('click', () => {
    setShopType('month');
    renderShop();
  });

  document.getElementById('clearShopBtn')?.addEventListener('click', () => {
    clearShoppingList(getActiveShopItemIds());
    renderShop();
  });

  document.getElementById('shopContainer')?.addEventListener('click', event => {
    const btn = event.target.closest('[data-action="toggle-shop"]');
    if (!btn) return;
    toggleShopItem(btn.dataset.shopId);
    renderShop();
  });

  document.getElementById('bottomNav')?.addEventListener('click', event => {
    const btn = event.target.closest('[data-tab]');
    if (!btn) return;
    switchTab(btn.dataset.tab);
  });
}

function init() {
  bindEvents();
  initBatchCalculator();
  initConfigEvents(renderAll);
  renderAll();
  switchTab(state.activeTab || 'meals', { scroll: false });
}

init();

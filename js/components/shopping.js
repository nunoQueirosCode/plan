import { buildShopLists } from '../data/shopping.js';
import { getBatchCarbTotals, getCarbAdjustment, isCompatible } from '../nutrition.js';
import { getExcludedSet, state } from '../state.js';

function getCurrentShopLists() {
  const { carbG } = getCarbAdjustment(state.profile.targetKcal, state.profile.targetProt);
  return buildShopLists(getBatchCarbTotals(carbG));
}

export function getActiveShopItemIds() {
  const lists = getCurrentShopLists();
  const activeGroups = lists[state.shopType] || [];
  return activeGroups.flatMap(group => group.items.map(item => item.id));
}

export function renderShop() {
  const btnWeek = document.getElementById('btnShopWeek');
  const btnMonth = document.getElementById('btnShopMonth');
  const progressText = document.getElementById('shopProgress');
  const filterNote = document.getElementById('shopFilterNote');
  const container = document.getElementById('shopContainer');

  const isWeek = state.shopType === 'week';
  const excludedSet = getExcludedSet();

  btnWeek.className = isWeek
    ? 'px-3 py-1.5 rounded-lg text-xs font-bold bg-emerald-500 text-slate-950 transition'
    : 'px-3 py-1.5 rounded-lg text-xs font-bold bg-slate-800 text-slate-300 transition';
  btnWeek.setAttribute('aria-pressed', String(isWeek));

  btnMonth.className = !isWeek
    ? 'px-3 py-1.5 rounded-lg text-xs font-bold bg-emerald-500 text-slate-950 transition'
    : 'px-3 py-1.5 rounded-lg text-xs font-bold bg-slate-800 text-slate-300 transition';
  btnMonth.setAttribute('aria-pressed', String(!isWeek));

  const lists = getCurrentShopLists();
  const groups = lists[state.shopType] || [];

  let totalVisible = 0;
  let checkedVisible = 0;
  let hiddenCount = 0;

  const groupsHtml = groups.map(group => {
    const visibleItems = group.items.filter(item => {
      const ok = isCompatible(item.tags, excludedSet);
      if (!ok) hiddenCount += 1;
      return ok;
    });

    if (visibleItems.length === 0) return '';

    const itemsHtml = visibleItems.map(item => {
      totalVisible += 1;
      const checked = !!state.checkedShop[item.id];
      if (checked) checkedVisible += 1;

      return `
        <button
          type="button"
          data-action="toggle-shop"
          data-shop-id="${item.id}"
          aria-pressed="${checked}"
          class="w-full text-left flex items-center gap-3 p-3 rounded-xl border cursor-pointer transition select-none ${
            checked
              ? 'bg-slate-900/40 border-slate-800/50 text-slate-500 line-through'
              : 'bg-slate-950/70 border-slate-800 text-slate-200'
          }"
        >
          <span aria-hidden="true" class="w-5 h-5 rounded-md flex items-center justify-center border shrink-0 ${
            checked ? 'bg-emerald-500 border-emerald-500 text-slate-950 font-bold text-xs' : 'border-slate-600'
          }">
            ${checked ? '✓' : ''}
          </span>
          <span class="text-xs font-medium leading-snug">${item.label}</span>
        </button>
      `;
    }).join('');

    const titleColor = group.optional ? 'text-sky-400' : 'text-emerald-400';

    return `
      <div class="bg-slate-900 border ${group.optional ? 'border-slate-800/80 border-dashed' : 'border-slate-800'} rounded-2xl p-4 space-y-2.5">
        <h3 class="text-xs font-bold uppercase tracking-wider ${titleColor}">${group.cat}</h3>
        <div class="space-y-2">${itemsHtml}</div>
      </div>
    `;
  }).join('');

  container.innerHTML = groupsHtml || `
    <div class="bg-slate-900 border border-slate-800 rounded-2xl p-5 text-center text-xs text-slate-400">
      Todos os itens desta lista estão ocultos pelo filtro de ingredientes em Config.
    </div>
  `;

  if (progressText) {
    progressText.textContent = `${checkedVisible} / ${totalVisible} no carrinho`;
  }

  if (filterNote) {
    if (hiddenCount > 0) {
      filterNote.textContent = `${hiddenCount} ${hiddenCount === 1 ? 'item oculto' : 'itens ocultos'} pelos filtros em Config`;
      filterNote.classList.remove('hidden');
    } else {
      filterNote.classList.add('hidden');
    }
  }
}

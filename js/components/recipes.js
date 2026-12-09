import { FILTERABLE_INGREDIENTS } from '../data/config.js';
import { BATCH_RECIPES, QUICK_RECIPES } from '../data/recipes.js';
import {
  formatCarbText,
  getBatchCarbTotals,
  getCarbAdjustment,
  getMatchedExcludedTags
} from '../nutrition.js';
import { getExcludedSet, state } from '../state.js';

const INGREDIENT_LABELS = Object.fromEntries(FILTERABLE_INGREDIENTS.map(i => [i.id, i.label]));

function renderExcludedBanner(tags, excludedSet) {
  const matched = getMatchedExcludedTags(tags, excludedSet);
  if (matched.length === 0) return '';
  const names = matched.map(id => INGREDIENT_LABELS[id] || id).join(', ');
  return `
    <p class="text-[11px] text-amber-300 bg-amber-950/30 border border-amber-500/30 rounded-lg px-2.5 py-1.5">
      ⚠️ Contém ingrediente(s) excluído(s) em Config: <strong>${names}</strong>.
    </p>
  `;
}

export function renderRecipes() {
  const guideEl = document.getElementById('batchCarbGuide');
  const container = document.getElementById('recipesList');
  if (!container) return;

  const { carbG } = getCarbAdjustment(state.profile.targetKcal, state.profile.targetProt);
  const totals = getBatchCarbTotals(carbG);
  const excludedSet = getExcludedSet();

  if (guideEl) {
    guideEl.innerHTML = `
      <div class="flex items-center justify-between gap-2">
        <h2 class="font-bold text-sm text-emerald-400">🍚 Guia de Hidratos — Mega-Batch (14 Marmitas)</h2>
        <span class="text-[10px] bg-emerald-500/15 text-emerald-300 px-2 py-0.5 rounded-full shrink-0">${carbG}g / dose</span>
      </div>
      <div class="grid grid-cols-2 gap-2.5">
        <div class="bg-slate-950/70 border border-slate-800 rounded-xl p-2.5 space-y-0.5">
          <p class="text-[11px] text-slate-400">Arroz Basmati (7 almoços)</p>
          <p class="text-sm font-bold text-white">~${totals.riceRawExactG}g cru</p>
          <p class="text-[10px] text-emerald-400">→ ${totals.riceCookedTotalG}g coz. (7 × ${carbG}g)</p>
        </div>
        <div class="bg-slate-950/70 border border-slate-800 rounded-xl p-2.5 space-y-0.5">
          <p class="text-[11px] text-slate-400">Massa al dente (7 jantares)</p>
          <p class="text-sm font-bold text-white">~${totals.pastaRawExactG}g crua</p>
          <p class="text-[10px] text-amber-400">→ ${totals.pastaCookedTotalG}g coz. (7 × ${carbG}g)</p>
        </div>
      </div>
      <p class="text-[11px] text-slate-400">
        🧊 Guarda <strong>Seg–Qui (8 marmitas)</strong> no frigorífico e congela <strong>Sex–Dom (6 marmitas)</strong>. Valores em cru calculados a partir da tua meta atual (${state.profile.targetKcal} kcal).
      </p>
    `;
  }

  const batchHtml = BATCH_RECIPES.map(recipe => `
    <article class="bg-slate-900 border border-slate-800 rounded-2xl p-4 space-y-3">
      <div class="flex items-center justify-between gap-2">
        <h2 class="font-bold text-base ${recipe.accentClass}">${recipe.title}</h2>
        <span class="text-xs bg-slate-800 px-2.5 py-1 rounded-full text-slate-300 shrink-0">${recipe.badge}</span>
      </div>
      ${renderExcludedBanner(recipe.tags, excludedSet)}
      <div class="text-xs text-slate-300 space-y-1 bg-slate-950/60 p-3 rounded-xl border border-slate-800/60">
        <p class="font-semibold text-white mb-1">${recipe.ingredientsLabel}</p>
        ${recipe.ingredients.map(item => `<p>• ${item}</p>`).join('')}
      </div>
      <ol class="text-xs text-slate-300 space-y-1.5 list-decimal list-inside">
        ${recipe.steps.map(step => `<li>${step}</li>`).join('')}
      </ol>
      <div class="text-[11px] text-sky-200/90 bg-sky-950/30 border border-sky-500/25 rounded-xl p-2.5 leading-relaxed">
        ${recipe.storageNote}
      </div>
    </article>
  `).join('');

  const quickHtml = `
    <div class="space-y-3">
      <h2 class="text-xs font-bold uppercase tracking-wider text-slate-400 px-1 pt-1">
        ⚡ Receitas Rápidas & Trocas (1 Dose)
      </h2>
      ${QUICK_RECIPES.map(recipe => `
        <article class="bg-slate-900 border border-slate-800 rounded-2xl p-3.5 space-y-2">
          <div class="flex items-center justify-between gap-2">
            <h3 class="font-bold text-sm ${recipe.accentClass}">${recipe.title}</h3>
            <span class="text-[10px] bg-slate-800 px-2 py-0.5 rounded-full text-slate-300 shrink-0">${recipe.mealLabel}</span>
          </div>
          ${renderExcludedBanner(recipe.tags, excludedSet)}
          <p class="text-xs text-slate-200 bg-slate-950/60 p-2.5 rounded-xl border border-slate-800/60">
            ${formatCarbText(recipe.summary, carbG)}
          </p>
          <p class="text-xs text-slate-400 leading-relaxed">${recipe.steps}</p>
        </article>
      `).join('')}
    </div>
  `;

  container.innerHTML = batchHtml + quickHtml;
}

export function initBatchCalculator() {
  const form = document.getElementById('marmitaForm');
  const errorBox = document.getElementById('calcError');
  const resultBox = document.getElementById('resultadoMarmita');
  const pesoPorMarmitaText = document.getElementById('pesoPorMarmitaText');
  const comidaLiquidaText = document.getElementById('comidaLiquidaText');

  if (!form) return;

  form.addEventListener('submit', event => {
    event.preventDefault();

    const total = parseFloat(document.getElementById('pesoTotal').value);
    const tara = parseFloat(document.getElementById('pesoTara').value) || 0;
    const marmitas = parseInt(document.getElementById('numMarmitas').value, 10);

    if (Number.isNaN(total) || total <= 0) {
      errorBox.textContent = 'Insere o peso total da panela cheia em gramas.';
      errorBox.classList.remove('hidden');
      resultBox.classList.add('hidden');
      return;
    }

    if (total <= tara) {
      errorBox.textContent = 'O peso total tem de ser superior ao peso da panela vazia.';
      errorBox.classList.remove('hidden');
      resultBox.classList.add('hidden');
      return;
    }

    if (Number.isNaN(marmitas) || marmitas < 1) {
      errorBox.textContent = 'O número de marmitas tem de ser pelo menos 1.';
      errorBox.classList.remove('hidden');
      resultBox.classList.add('hidden');
      return;
    }

    errorBox.classList.add('hidden');

    const pesoLiquido = Math.round(total - tara);
    const pesoPorMarmita = Math.round(pesoLiquido / marmitas);

    pesoPorMarmitaText.textContent = `${pesoPorMarmita} g`;
    comidaLiquidaText.textContent = `Comida limpa: ${pesoLiquido}g no total (${marmitas} ${marmitas === 1 ? 'marmita' : 'marmitas'})`;
    resultBox.classList.remove('hidden');
  });
}

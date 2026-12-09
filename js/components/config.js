import {
  ACTIVITY_LEVELS,
  DAYS_OF_WEEK,
  FILTERABLE_INGREDIENTS,
  GOAL_OPTIONS
} from '../data/config.js';
import { MEALS_DATA } from '../data/meals.js';
import { calculateMifflinTargets, getCarbAdjustment } from '../nutrition.js';
import {
  clearExcludedIngredients,
  copyTimesToAllDays,
  getExcludedSet,
  resetAllConfig,
  state,
  toggleExcludedIngredient,
  toggleTrainingDay,
  updateMealTime,
  updateProfile
} from '../state.js';

let editingScheduleDay = null;
let statusMessage = '';
let statusTimer = null;

function showStatus(msg) {
  statusMessage = msg;
  const el = document.getElementById('configFeedback');
  if (el) {
    el.textContent = msg;
    el.classList.remove('hidden');
  }
  clearTimeout(statusTimer);
  statusTimer = setTimeout(() => {
    statusMessage = '';
    const target = document.getElementById('configFeedback');
    if (target) target.classList.add('hidden');
  }, 2600);
}

function getPreviewTargets() {
  return calculateMifflinTargets(state.profile);
}

export function renderConfig() {
  const container = document.getElementById('configContainer');
  if (!container) return;

  if (!editingScheduleDay) {
    editingScheduleDay = state.selectedDay || 'mon';
  }

  const { profile, schedule } = state;
  const calc = getPreviewTargets();
  const activeAdj = getCarbAdjustment(profile.targetKcal, profile.targetProt);
  const excludedSet = getExcludedSet();
  const daySched = schedule[editingScheduleDay];
  const dayInfo = DAYS_OF_WEEK.find(d => d.id === editingScheduleDay) || DAYS_OF_WEEK[0];

  container.innerHTML = `
    <p id="configFeedback" role="status" aria-live="polite" class="${statusMessage ? '' : 'hidden'} sticky top-[156px] z-20 text-xs font-semibold text-emerald-200 bg-emerald-950/95 border border-emerald-500/50 rounded-xl px-3 py-2 text-center shadow-lg">
      ${statusMessage}
    </p>

    <!-- 1. CALCULADORA DE METAS -->
    <section class="bg-slate-900 border border-slate-800 rounded-2xl p-4 space-y-4">
      <div class="flex items-center justify-between gap-2">
        <h2 class="font-bold text-base text-emerald-400">🧮 Calculadora de Metas</h2>
        <span class="text-[10px] bg-slate-800 px-2 py-0.5 rounded-full text-slate-300">Mifflin-St Jeor</span>
      </div>

      <div class="grid grid-cols-2 gap-2.5">
        <div>
          <label for="cfgWeight" class="block text-[11px] font-medium text-slate-300 mb-1">Peso (kg)</label>
          <input id="cfgWeight" data-profile-field="weight" type="number" inputmode="decimal" min="35" max="220" step="0.5" value="${profile.weight}" class="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-emerald-500">
        </div>
        <div>
          <label for="cfgHeight" class="block text-[11px] font-medium text-slate-300 mb-1">Altura (cm)</label>
          <input id="cfgHeight" data-profile-field="height" type="number" inputmode="numeric" min="120" max="230" value="${profile.height}" class="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-emerald-500">
        </div>
        <div>
          <label for="cfgAge" class="block text-[11px] font-medium text-slate-300 mb-1">Idade (anos)</label>
          <input id="cfgAge" data-profile-field="age" type="number" inputmode="numeric" min="14" max="95" value="${profile.age}" class="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-emerald-500">
        </div>
        <div>
          <label for="cfgSex" class="block text-[11px] font-medium text-slate-300 mb-1">Sexo biológico</label>
          <select id="cfgSex" data-profile-field="sex" class="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-emerald-500">
            <option value="male" ${profile.sex === 'male' ? 'selected' : ''}>Masculino</option>
            <option value="female" ${profile.sex === 'female' ? 'selected' : ''}>Feminino</option>
          </select>
        </div>
      </div>

      <div class="space-y-2.5">
        <div>
          <label for="cfgActivity" class="block text-[11px] font-medium text-slate-300 mb-1">Nível de atividade</label>
          <select id="cfgActivity" data-profile-field="activity" class="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500">
            ${ACTIVITY_LEVELS.map(lvl => `
              <option value="${lvl.value}" ${Number(profile.activity) === lvl.value ? 'selected' : ''}>${lvl.label}</option>
            `).join('')}
          </select>
        </div>

        <div class="grid grid-cols-2 gap-2.5">
          <div>
            <label for="cfgGoal" class="block text-[11px] font-medium text-slate-300 mb-1">Objetivo</label>
            <select id="cfgGoal" data-profile-field="goalDelta" class="w-full bg-slate-950 border border-slate-800 rounded-xl px-2.5 py-2 text-xs text-white focus:outline-none focus:border-emerald-500">
              ${GOAL_OPTIONS.map(opt => `
                <option value="${opt.value}" ${Number(profile.goalDelta) === opt.value ? 'selected' : ''}>${opt.label}</option>
              `).join('')}
            </select>
          </div>
          <div>
            <label for="cfgProtKg" class="block text-[11px] font-medium text-slate-300 mb-1">Proteína (g/kg)</label>
            <input id="cfgProtKg" data-profile-field="protPerKg" type="number" inputmode="decimal" min="1.2" max="3.0" step="0.05" value="${profile.protPerKg}" class="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-emerald-500">
          </div>
        </div>
      </div>

      <div id="mifflinPreview" class="bg-slate-950/80 border border-slate-800 rounded-xl p-3 space-y-2">
        <div class="flex items-center justify-between text-[11px] text-slate-400">
          <span>TMB: <strong class="text-slate-200">${calc.bmr} kcal</strong></span>
          <span>Manutenção: <strong class="text-slate-200">${calc.tdee} kcal</strong></span>
        </div>
        <div class="flex items-center justify-between gap-2">
          <div>
            <p class="text-[10px] uppercase tracking-wider text-slate-400">Sugestão calculada</p>
            <p class="text-sm font-extrabold text-emerald-400">${calc.targetKcal} kcal · ${calc.targetProt}g P</p>
          </div>
          <button
            type="button"
            data-action="apply-mifflin"
            class="px-3 py-2 rounded-xl text-xs font-bold bg-emerald-500 hover:bg-emerald-400 text-slate-950 transition active:scale-[0.98]"
          >
            Aplicar cálculo
          </button>
        </div>
      </div>

      <!-- Meta ativa / ajuste manual -->
      <div class="border-t border-slate-800 pt-3 space-y-2.5">
        <p class="text-[11px] font-semibold text-slate-300">Meta diária ativa (ajuste manual opcional)</p>
        <div class="grid grid-cols-2 gap-2.5">
          <div>
            <label for="cfgTargetKcal" class="block text-[10px] text-slate-400 mb-1">Calorias / dia (kcal)</label>
            <input id="cfgTargetKcal" data-target-field="targetKcal" type="number" inputmode="numeric" min="1200" max="4500" step="10" value="${profile.targetKcal}" class="w-full bg-slate-950 border border-emerald-500/30 rounded-xl px-3 py-2 text-sm font-bold text-emerald-300 focus:outline-none focus:border-emerald-500">
          </div>
          <div>
            <label for="cfgTargetProt" class="block text-[10px] text-slate-400 mb-1">Proteína / dia (g)</label>
            <input id="cfgTargetProt" data-target-field="targetProt" type="number" inputmode="numeric" min="80" max="300" step="1" value="${profile.targetProt}" class="w-full bg-slate-950 border border-sky-500/30 rounded-xl px-3 py-2 text-sm font-bold text-sky-300 focus:outline-none focus:border-sky-500">
          </div>
        </div>
        <p id="activeCarbSummary" class="text-[11px] text-slate-400">
          Dose automática no almoço e jantar: <strong class="text-white">${activeAdj.carbG}g cozinhado</strong> de arroz/massa por marmita.
        </p>
        ${activeAdj.carbWarning ? `<p class="text-[11px] text-amber-300">⚠️ ${activeAdj.carbWarning}</p>` : ''}
        ${activeAdj.proteinWarning ? `<p class="text-[11px] text-amber-300">⚠️ ${activeAdj.proteinWarning}</p>` : ''}
      </div>
    </section>

    <!-- 2. DIAS DE TREINO & HORÁRIOS (SEG–DOM) -->
    <section class="bg-slate-900 border border-slate-800 rounded-2xl p-4 space-y-4">
      <div>
        <h2 class="font-bold text-base text-sky-400">📅 Treino & Horários (Seg–Dom)</h2>
        <p class="text-xs text-slate-400 mt-0.5">
          Marca os dias de treino (ativa os rótulos Pré/Pós-Treino sem mexer nas calorias) e ajusta os horários de cada dia.
        </p>
      </div>

      <div class="space-y-1.5">
        <p class="text-[11px] font-semibold text-slate-300">Dias de treino</p>
        <div class="grid grid-cols-7 gap-1.5">
          ${DAYS_OF_WEEK.map(day => {
            const active = schedule[day.id].isTraining;
            return `
              <button
                type="button"
                data-action="toggle-training"
                data-day-id="${day.id}"
                aria-pressed="${active}"
                class="flex flex-col items-center py-2 rounded-xl border text-[11px] font-semibold transition select-none ${
                  active
                    ? 'bg-sky-500/20 text-sky-200 border-sky-400/60'
                    : 'bg-slate-950 text-slate-500 border-slate-800'
                }"
              >
                <span>${day.short}</span>
                <span class="text-[10px] mt-0.5" aria-hidden="true">${active ? '🏋️' : '—'}</span>
              </button>
            `;
          }).join('')}
        </div>
      </div>

      <div class="border-t border-slate-800 pt-3 space-y-3">
        <div class="flex items-center justify-between gap-2">
          <p class="text-[11px] font-semibold text-slate-300">Horários de ${dayInfo.name}</p>
          <button
            type="button"
            data-action="copy-times-all"
            class="text-[11px] text-emerald-400 hover:text-emerald-300 underline"
          >
            Copiar p/ todos os dias
          </button>
        </div>

        <div class="grid grid-cols-7 gap-1">
          ${DAYS_OF_WEEK.map(day => `
            <button
              type="button"
              data-action="edit-schedule-day"
              data-day-id="${day.id}"
              aria-pressed="${day.id === editingScheduleDay}"
              class="py-1.5 rounded-lg text-[11px] font-semibold border transition ${
                day.id === editingScheduleDay
                  ? 'bg-slate-100 text-slate-950 border-white'
                  : 'bg-slate-950 text-slate-400 border-slate-800'
              }"
            >
              ${day.short}
            </button>
          `).join('')}
        </div>

        <div class="space-y-2">
          ${MEALS_DATA.map(meal => `
            <div class="flex items-center justify-between gap-3 bg-slate-950/70 border border-slate-800 rounded-xl px-3 py-2">
              <label for="time-${meal.id}" class="text-xs text-slate-200 font-medium">${meal.shortLabel}</label>
              <input
                id="time-${meal.id}"
                type="time"
                data-meal-time="${meal.id}"
                value="${daySched.times[meal.id] || '12:00'}"
                class="bg-slate-900 border border-slate-700 rounded-lg px-2 py-1 text-xs font-semibold text-white focus:outline-none focus:border-emerald-500"
              >
            </div>
          `).join('')}
        </div>
      </div>
    </section>

    <!-- 3. FILTRO DE ALIMENTOS -->
    <section id="ingredientFilterSection" class="bg-slate-900 border border-slate-800 rounded-2xl p-4 space-y-3">
      <div class="flex items-center justify-between gap-2">
        <h2 class="font-bold text-base text-amber-400">🚫 Excluir Alimentos</h2>
        ${excludedSet.size > 0
          ? '<button type="button" data-action="clear-excluded" class="text-[11px] text-slate-400 hover:text-emerald-300 underline">Mostrar todos</button>'
          : ''
        }
      </div>
      <p class="text-xs text-slate-400">
        Toca num ingrediente para o ocultar das opções do plano diário e da lista de compras (e assinalar nas receitas).
      </p>
      <div class="flex flex-wrap gap-1.5">
        ${FILTERABLE_INGREDIENTS.map(item => {
          const isExcluded = excludedSet.has(item.id);
          return `
            <button
              type="button"
              data-action="toggle-ingredient"
              data-ingredient-id="${item.id}"
              aria-pressed="${isExcluded}"
              class="px-2.5 py-1.5 rounded-full text-[11px] font-medium border transition select-none ${
                isExcluded
                  ? 'bg-rose-500/20 text-rose-200 border-rose-500/50 line-through'
                  : 'bg-slate-950 text-slate-300 border-slate-800 hover:border-slate-600'
              }"
            >
              ${isExcluded ? '✕ ' : ''}${item.label}
            </button>
          `;
        }).join('')}
      </div>
    </section>

    <div class="pb-2 text-center">
      <button
        type="button"
        data-action="reset-config"
        class="text-xs text-slate-500 hover:text-rose-400 underline"
      >
        Repor todas as configurações padrão
      </button>
    </div>
  `;
}

function updateLivePreviewOnly() {
  const preview = document.getElementById('mifflinPreview');
  if (!preview) return;
  const calc = getPreviewTargets();
  const strongs = preview.querySelectorAll('strong');
  if (strongs[0]) strongs[0].textContent = `${calc.bmr} kcal`;
  if (strongs[1]) strongs[1].textContent = `${calc.tdee} kcal`;
  const suggestion = preview.querySelector('.text-emerald-400');
  if (suggestion) suggestion.textContent = `${calc.targetKcal} kcal · ${calc.targetProt}g P`;
}

export function initConfigEvents(onDataChanged) {
  const container = document.getElementById('configContainer');
  if (!container) return;

  container.addEventListener('input', event => {
    const profileField = event.target.dataset.profileField;
    if (profileField) {
      const value = profileField === 'sex' ? event.target.value : parseFloat(event.target.value);
      if (profileField === 'sex' || !Number.isNaN(value)) {
        updateProfile({ [profileField]: value });
        updateLivePreviewOnly();
        onDataChanged({ skipConfig: true });
      }
      return;
    }

    const targetField = event.target.dataset.targetField;
    if (targetField) {
      const value = Math.round(parseFloat(event.target.value));
      if (!Number.isNaN(value) && value >= 80) {
        if (targetField === 'targetKcal' && value < 1200) return;
        updateProfile({ [targetField]: value });
        const summary = document.getElementById('activeCarbSummary');
        if (summary) {
          const adj = getCarbAdjustment(state.profile.targetKcal, state.profile.targetProt);
          summary.innerHTML = `Dose automática no almoço e jantar: <strong class="text-white">${adj.carbG}g cozinhado</strong> de arroz/massa por marmita.`;
        }
        onDataChanged({ skipConfig: true });
      }
    }
  });

  container.addEventListener('change', event => {
    const mealId = event.target.dataset.mealTime;
    if (mealId && editingScheduleDay) {
      updateMealTime(editingScheduleDay, mealId, event.target.value);
      onDataChanged({ skipConfig: true });
      showStatus('Horário atualizado.');
      return;
    }

    if (event.target.dataset.profileField === 'sex' || event.target.tagName === 'SELECT') {
      const field = event.target.dataset.profileField;
      if (field) {
        const value = field === 'sex' ? event.target.value : parseFloat(event.target.value);
        updateProfile({ [field]: value });
        updateLivePreviewOnly();
      }
    }

    if (event.target.dataset.targetField) {
      renderConfig();
      onDataChanged({ skipConfig: true });
    }
  });

  container.addEventListener('click', event => {
    const btn = event.target.closest('[data-action]');
    if (!btn) return;
    const { action, dayId, ingredientId } = btn.dataset;

    if (action === 'apply-mifflin') {
      const calc = getPreviewTargets();
      updateProfile({ targetKcal: calc.targetKcal, targetProt: calc.targetProt });
      renderConfig();
      onDataChanged({ skipConfig: true });
      const adj = getCarbAdjustment(calc.targetKcal, calc.targetProt);
      showStatus(`Meta aplicada: ${calc.targetKcal} kcal · ${calc.targetProt}g P (${adj.carbG}g arroz/massa).`);
    } else if (action === 'toggle-training' && dayId) {
      toggleTrainingDay(dayId);
      renderConfig();
      onDataChanged({ skipConfig: true });
    } else if (action === 'edit-schedule-day' && dayId) {
      editingScheduleDay = dayId;
      renderConfig();
    } else if (action === 'copy-times-all' && editingScheduleDay) {
      copyTimesToAllDays(editingScheduleDay);
      onDataChanged({ skipConfig: true });
      showStatus('Horários copiados para os 7 dias.');
    } else if (action === 'toggle-ingredient' && ingredientId) {
      toggleExcludedIngredient(ingredientId);
      renderConfig();
      onDataChanged({ skipConfig: true });
    } else if (action === 'clear-excluded') {
      clearExcludedIngredients();
      renderConfig();
      onDataChanged({ skipConfig: true });
      showStatus('Todos os ingredientes reativados.');
    } else if (action === 'reset-config') {
      resetAllConfig();
      editingScheduleDay = state.selectedDay;
      renderConfig();
      onDataChanged({ skipConfig: true });
      showStatus('Configurações padrão repostas.');
    }
  });
}

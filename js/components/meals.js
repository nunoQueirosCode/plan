import { DAYS_OF_WEEK } from '../data/config.js';
import { MEALS_DATA } from '../data/meals.js';
import {
  formatCarbText,
  getCarbAdjustment,
  getOptionMacros,
  resolveMealOption
} from '../nutrition.js';
import { getExcludedSet, state } from '../state.js';

function formatTimeDisplay(timeStr) {
  if (!timeStr) return '--:--';
  return timeStr.replace(':', 'h');
}

function getHeaderWindowLabel(daySchedule) {
  const first = formatTimeDisplay(daySchedule.times.m1);
  const last = formatTimeDisplay(daySchedule.times.m5);
  return `${first} – ${last}`;
}

export function renderHeaderSummary() {
  const { profile, selectedDay, schedule } = state;
  const daySchedule = schedule[selectedDay];
  const dayInfo = DAYS_OF_WEEK.find(d => d.id === selectedDay) || DAYS_OF_WEEK[0];
  const heightMeters = (Number(profile.height) / 100).toFixed(2).replace('.', ',');

  const titleEl = document.getElementById('appTitle');
  const metaEl = document.getElementById('profileMeta');
  const badgeEl = document.getElementById('headerCarbBadge');

  const { carbG } = getCarbAdjustment(profile.targetKcal, profile.targetProt);

  if (titleEl) titleEl.textContent = profile.appTitle;
  if (metaEl) {
    metaEl.textContent = `${dayInfo.short}: ${getHeaderWindowLabel(daySchedule)} • ${profile.weight} kg • ${heightMeters}m`;
  }
  if (badgeEl) {
    badgeEl.textContent = `🍚 ${carbG}g / marmita`;
  }
}

export function renderMeals() {
  const selectorEl = document.getElementById('daySelector');
  const contextEl = document.getElementById('dayContext');
  const warningsEl = document.getElementById('nutritionWarnings');
  const container = document.getElementById('mealsContainer');

  const { selectedDay, schedule, weekLogs, profile } = state;
  const dayInfo = DAYS_OF_WEEK.find(d => d.id === selectedDay) || DAYS_OF_WEEK[0];
  const daySchedule = schedule[selectedDay];
  const dayLog = weekLogs[selectedDay];
  const excludedSet = getExcludedSet();
  const adjustment = getCarbAdjustment(profile.targetKcal, profile.targetProt);
  const { carbG } = adjustment;

  renderHeaderSummary();

  selectorEl.innerHTML = DAYS_OF_WEEK.map(day => {
    const isSelected = day.id === selectedDay;
    const log = weekLogs[day.id];
    const sched = schedule[day.id];
    const completedCount = MEALS_DATA.filter(m => Boolean(log.mealStatus[m.id])).length;
    const isComplete = completedCount === MEALS_DATA.length;

    return `
      <button
        type="button"
        data-action="select-day"
        data-day-id="${day.id}"
        aria-pressed="${isSelected}"
        class="day-pill flex flex-col items-center justify-center py-2 px-1 rounded-xl border text-center transition select-none ${
          isSelected
            ? 'bg-emerald-500 text-slate-950 border-emerald-400 font-bold shadow-sm'
            : 'bg-slate-900 text-slate-300 border-slate-800 hover:border-slate-700 font-medium'
        }"
      >
        <span class="text-[11px] leading-tight">${day.short}</span>
        <span class="mt-1 flex items-center gap-0.5 text-[9px] leading-none h-2.5">
          ${sched.isTraining ? `<span aria-label="Treino" title="Dia de treino">${isSelected ? '●' : '🏋️'}</span>` : ''}
          ${isComplete ? `<span aria-label="Completo" class="${isSelected ? 'text-slate-950 font-black' : 'text-emerald-400'}">✓</span>` : ''}
        </span>
      </button>
    `;
  }).join('');

  const trainingTag = daySchedule.isTraining
    ? '<span class="inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded-full bg-sky-500/15 text-sky-300 border border-sky-500/30">🏋️ Dia de treino</span>'
    : '<span class="inline-flex items-center gap-1 text-[11px] font-medium px-2 py-0.5 rounded-full bg-slate-800 text-slate-400">🛋️ Descanso</span>';

  contextEl.innerHTML = `
    <div class="flex items-center gap-2 min-w-0">
      <h2 class="text-sm font-bold text-white truncate">${dayInfo.name}</h2>
      ${trainingTag}
    </div>
    <div class="flex items-center gap-3 shrink-0 text-[11px]">
      <button type="button" data-action="reset-day" class="text-slate-400 hover:text-rose-400 underline">
        Limpar dia
      </button>
      <button type="button" data-action="reset-week" class="text-slate-500 hover:text-rose-400 underline">
        Nova semana
      </button>
    </div>
  `;

  const warnings = [adjustment.carbWarning, adjustment.proteinWarning].filter(Boolean);
  if (warnings.length > 0) {
    warningsEl.innerHTML = warnings.map(msg => `<p>• ${msg}</p>`).join('');
    warningsEl.classList.remove('hidden');
  } else {
    warningsEl.classList.add('hidden');
  }

  let consumedKcal = 0;
  let consumedProt = 0;
  let consumedCarbs = 0;
  let consumedFat = 0;
  let plannedKcal = 0;
  let freeCount = 0;

  container.innerHTML = MEALS_DATA.map(meal => {
    const status = dayLog.mealStatus[meal.id];
    const isDone = status === 'done';
    const isFree = status === 'free';
    const timeLabel = formatTimeDisplay(daySchedule.times[meal.id]);
    const showTrainingBadge = daySchedule.isTraining && meal.trainingBadge;

    const preferredId = dayLog.selectedOptions[meal.id];
    const { activeOption, compatibleOptions, fallbackUsed } = resolveMealOption(meal, preferredId, excludedSet);

    if (isFree) freeCount += 1;

    if (!activeOption) {
      return `
        <article class="rounded-2xl p-4 border border-rose-500/40 bg-rose-950/20 space-y-2">
          <div class="flex items-center justify-between gap-2">
            <div>
              <span class="text-[11px] font-semibold uppercase tracking-wider text-slate-400">${timeLabel}</span>
              <h3 class="font-bold text-sm text-white">${meal.title}</h3>
            </div>
            <button
              type="button"
              data-action="open-config-filters"
              class="text-xs font-semibold px-2.5 py-1 rounded-lg bg-slate-800 text-emerald-300 border border-slate-700"
            >
              Ajustar filtro
            </button>
          </div>
          <p class="text-xs text-rose-300">
            Todas as opções desta refeição contêm ingredientes excluídos em Config. Remove algum filtro para a voltar a ver.
          </p>
        </article>
      `;
    }

    const macros = getOptionMacros(activeOption, carbG);
    if (!isFree) plannedKcal += macros.kcal;

    if (isDone) {
      consumedKcal += macros.kcal;
      consumedProt += macros.p;
      consumedCarbs += macros.c;
      consumedFat += macros.f;
    }

    const formattedDesc = formatCarbText(activeOption.description, carbG);
    const otherOptions = compatibleOptions.filter(opt => opt.id !== activeOption.id);

    const cardClasses = isDone
      ? 'bg-emerald-950/25 border-emerald-500/50'
      : isFree
        ? 'bg-amber-950/20 border-amber-500/40'
        : 'bg-slate-900 border-slate-800';

    const swapHtml = otherOptions.length > 0
      ? `
        <details class="mt-2.5 group">
          <summary class="text-[11px] font-semibold text-slate-400 hover:text-emerald-300 cursor-pointer select-none list-none flex items-center gap-1">
            <span class="transition-transform group-open:rotate-90 inline-block text-[10px]" aria-hidden="true">▶</span>
            Trocar opção (${otherOptions.length} ${otherOptions.length === 1 ? 'alternativa' : 'alternativas'})
          </summary>
          <div class="mt-2 space-y-1.5">
            ${otherOptions.map(opt => {
              const optMacros = getOptionMacros(opt, carbG);
              return `
                <button
                  type="button"
                  data-action="select-option"
                  data-meal-id="${meal.id}"
                  data-option-id="${opt.id}"
                  class="w-full text-left p-2.5 rounded-xl border border-slate-800 bg-slate-950/80 hover:border-emerald-500/50 transition space-y-1"
                >
                  <div class="flex items-center justify-between gap-2">
                    <span class="text-xs font-semibold text-slate-100">${opt.icon} ${opt.name}${opt.isBatch ? ' <span class="text-[10px] text-emerald-400 font-medium">• Batch</span>' : ''}</span>
                    <span class="text-[10px] text-slate-400 shrink-0">${optMacros.kcal} kcal · ${optMacros.p}P</span>
                  </div>
                  <p class="text-[11px] text-slate-400 leading-snug">${formatCarbText(opt.description, carbG)}</p>
                  <p class="text-[10px] text-slate-500">${optMacros.c}g H · ${optMacros.f}g G</p>
                </button>
              `;
            }).join('')}
          </div>
        </details>
      `
      : '';

    return `
      <article class="rounded-2xl p-4 border transition-colors ${cardClasses}">
        <div class="flex items-start justify-between gap-2 mb-2.5">
          <div class="min-w-0">
            <div class="flex flex-wrap items-center gap-1.5">
              <span class="text-[11px] font-semibold uppercase tracking-wider ${isDone ? 'text-emerald-400' : isFree ? 'text-amber-300' : 'text-slate-400'}">
                ${timeLabel}
              </span>
              ${showTrainingBadge ? `<span class="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-sky-500/15 text-sky-300">${meal.trainingBadge}</span>` : ''}
              ${activeOption.isBatch && !isFree ? '<span class="text-[10px] font-medium px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-300">Batch</span>' : ''}
            </div>
            <h3 class="font-bold text-sm mt-0.5 ${isDone ? 'line-through text-slate-400' : 'text-white'}">${meal.title}</h3>
          </div>

          <div class="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              data-action="toggle-free"
              data-meal-id="${meal.id}"
              aria-pressed="${isFree}"
              title="Marcar como refeição livre / fora de casa"
              class="px-2 py-1 rounded-lg text-[10px] font-semibold border transition select-none ${
                isFree
                  ? 'bg-amber-500/20 text-amber-200 border-amber-400/50'
                  : 'bg-slate-950/60 text-slate-400 border-slate-700/80 hover:text-amber-200'
              }"
            >
              Livre
            </button>
            <button
              type="button"
              data-action="toggle-done"
              data-meal-id="${meal.id}"
              aria-pressed="${isDone}"
              aria-label="Marcar ${meal.title} como concluída"
              class="check-anim w-7 h-7 rounded-full flex items-center justify-center border transition select-none ${
                isDone
                  ? 'bg-emerald-500 border-emerald-500 text-slate-950 font-bold'
                  : 'border-slate-600 text-slate-500 hover:border-emerald-400'
              }"
            >
              ${isDone ? '✓' : ''}
            </button>
          </div>
        </div>

        ${isFree
          ? `
            <div class="text-xs text-amber-200 bg-amber-950/30 border border-amber-500/30 rounded-xl p-2.5">
              🍽️ <strong>Refeição Livre / Fora de casa</strong> — não contabilizada nos macros do plano. Toca em "Livre" novamente para restaurar.
            </div>
          `
          : `
            <div class="bg-slate-950/65 p-3 rounded-xl border border-slate-800/70 space-y-1.5 ${isDone ? 'opacity-75' : ''}">
              <div class="flex items-center justify-between gap-2">
                <span class="text-xs font-semibold text-white">${activeOption.icon} ${activeOption.name}</span>
                <span class="text-[11px] font-semibold text-emerald-300 shrink-0">${macros.kcal} kcal · ${macros.p}g P</span>
              </div>
              <p class="text-xs text-slate-300 leading-relaxed">${formattedDesc}</p>
              <div class="flex items-center justify-between text-[10px] text-slate-400 pt-0.5">
                <span>Hidratos: <strong class="text-slate-300">${macros.c}g</strong> · Gorduras: <strong class="text-slate-300">${macros.f}g</strong></span>
                ${fallbackUsed ? '<span class="text-amber-300">Alternativa (filtro ativo)</span>' : ''}
              </div>
            </div>
            ${swapHtml}
          `
        }
      </article>
    `;
  }).join('');

  const kcalText = document.getElementById('kcalText');
  const protText = document.getElementById('protText');
  const kcalBar = document.getElementById('kcalBar');
  const protBar = document.getElementById('protBar');
  const subMacros = document.getElementById('headerSubMacros');

  kcalText.textContent = `${consumedKcal} / ${profile.targetKcal} kcal`;
  protText.textContent = `${consumedProt} / ${profile.targetProt} g`;

  kcalBar.max = profile.targetKcal;
  kcalBar.value = Math.min(profile.targetKcal, consumedKcal);

  protBar.max = profile.targetProt;
  protBar.value = Math.min(profile.targetProt, consumedProt);

  if (subMacros) {
    const freeNote = freeCount > 0 ? ` · ${freeCount} livre` : '';
    subMacros.textContent = `Consumido: ${consumedCarbs}g H · ${consumedFat}g G · Previsto hoje: ${plannedKcal} kcal${freeNote}`;
  }
}

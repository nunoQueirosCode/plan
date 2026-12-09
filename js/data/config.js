export const DAYS_OF_WEEK = [
  { id: 'mon', short: 'Seg', name: 'Segunda-feira' },
  { id: 'tue', short: 'Ter', name: 'Terça-feira' },
  { id: 'wed', short: 'Qua', name: 'Quarta-feira' },
  { id: 'thu', short: 'Qui', name: 'Quinta-feira' },
  { id: 'fri', short: 'Sex', name: 'Sexta-feira' },
  { id: 'sat', short: 'Sáb', name: 'Sábado' },
  { id: 'sun', short: 'Dom', name: 'Domingo' }
];

export const BATCH_PORTIONS = 7;

export const NUTRITION_BASE = {
  kcal: 2050,
  prot: 185,
  carbCookedG: 180,
  minCarbCookedG: 60,
  maxCarbCookedG: 400,
  kcalPer10gBoth: 27,
  proteinWarningDiff: 15,
  carbPer100g: {
    rice: { kcal: 130, p: 2.7, c: 28, f: 0.3, cookedToRawRatio: 2.6 },
    pasta: { kcal: 140, p: 4.8, c: 28, f: 0.8, cookedToRawRatio: 2.35 },
    rice_or_pasta: { kcal: 135, p: 3.8, c: 28, f: 0.5, cookedToRawRatio: 2.48 }
  }
};

export const ACTIVITY_LEVELS = [
  { value: 1.2, label: 'Sedentário (escritório, pouco movimento)' },
  { value: 1.375, label: 'Ligeiro (1–3 treinos/semana ou 6k–8k passos)' },
  { value: 1.55, label: 'Moderado (3–5 treinos/semana ou trabalho ativo)' },
  { value: 1.725, label: 'Ativo (6–7 treinos/semana ou trabalho físico)' }
];

export const GOAL_OPTIONS = [
  { value: -500, label: 'Défice moderado (−500 kcal)' },
  { value: -300, label: 'Défice ligeiro (−300 kcal)' },
  { value: 0, label: 'Manutenção (0 kcal)' },
  { value: 250, label: 'Volume ligeiro (+250 kcal)' }
];

export const DEFAULT_PROFILE = {
  appTitle: 'Plano Fit Semanal',
  weight: 84,
  height: 175,
  age: 24,
  sex: 'male',
  activity: 1.375,
  goalDelta: -500,
  protPerKg: 2.15,
  targetKcal: 2050,
  targetProt: 180
};

export const DEFAULT_TIMES = {
  m1: '12:00',
  m2: '15:30',
  m3: '18:30',
  m4: '21:30',
  m5: '00:30'
};

export const DEFAULT_SCHEDULE = {
  mon: { isTraining: true, times: { ...DEFAULT_TIMES } },
  tue: { isTraining: true, times: { ...DEFAULT_TIMES } },
  wed: { isTraining: false, times: { ...DEFAULT_TIMES } },
  thu: { isTraining: true, times: { ...DEFAULT_TIMES } },
  fri: { isTraining: true, times: { ...DEFAULT_TIMES } },
  sat: { isTraining: false, times: { ...DEFAULT_TIMES } },
  sun: { isTraining: false, times: { ...DEFAULT_TIMES } }
};

export const DEFAULT_DAY_SELECTIONS = {
  mon: { m1: 'm1_salgada', m2: 'm2_strogonoff', m3: 'm3_tosta', m4: 'm4_bolonhesa', m5: 'm5_mythos_frutos' },
  tue: { m1: 'm1_doce', m2: 'm2_strogonoff', m3: 'm3_pizzadilla', m4: 'm4_bolonhesa', m5: 'm5_mythos_frutos' },
  wed: { m1: 'm1_wrap', m2: 'm2_strogonoff', m3: 'm3_tosta', m4: 'm4_bolonhesa', m5: 'm5_mythos_frutos' },
  thu: { m1: 'm1_doce', m2: 'm2_strogonoff', m3: 'm3_wrap', m4: 'm4_bolonhesa', m5: 'm5_mythos_frutos' },
  fri: { m1: 'm1_salgada', m2: 'm2_strogonoff', m3: 'm3_pizzadilla', m4: 'm4_bolonhesa', m5: 'm5_mythos_frutos' },
  sat: { m1: 'm1_bolo', m2: 'm2_strogonoff', m3: 'm3_wrap', m4: 'm4_bolonhesa', m5: 'm5_mythos_frutos' },
  sun: { m1: 'm1_salgada', m2: 'm2_strogonoff', m3: 'm3_tosta', m4: 'm4_bolonhesa', m5: 'm5_mythos_frutos' }
};

export const FILTERABLE_INGREDIENTS = [
  { id: 'frango', label: 'Frango' },
  { id: 'picada', label: 'Carne Picada' },
  { id: 'atum', label: 'Atum' },
  { id: 'ovos', label: 'Ovos' },
  { id: 'queijo', label: 'Queijo Light' },
  { id: 'fiambre', label: 'Fiambre' },
  { id: 'mythos', label: 'Mythos' },
  { id: 'whey', label: 'Whey' },
  { id: 'arroz', label: 'Arroz' },
  { id: 'massa', label: 'Massa' },
  { id: 'pao', label: 'Pão Integral' },
  { id: 'tortilhas', label: 'Tortilhas' },
  { id: 'cornflakes', label: 'Corn Flakes' },
  { id: 'aveia', label: 'Aveia' },
  { id: 'cogumelos', label: 'Cogumelos' },
  { id: 'tomate', label: 'Tomate' },
  { id: 'milho', label: 'Milho' },
  { id: 'fruta', label: 'Fruta' },
  { id: 'legumes', label: 'Legumes' },
  { id: 'frutos_secos', label: 'Frutos Secos' },
  { id: 'bolachas', label: 'Bolachas' },
  { id: 'ketchup', label: 'Ketchup 0%' },
  { id: 'mostarda', label: 'Mostarda' }
];

export function getTodayDayId(date = new Date()) {
  const map = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];
  return map[date.getDay()] || 'mon';
}

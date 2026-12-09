import { BATCH_PORTIONS, NUTRITION_BASE } from './data/config.js';

export function calculateMifflinTargets({ weight, height, age, sex, activity, goalDelta, protPerKg }) {
  const safeWeight = Math.max(35, Number(weight) || 84);
  const safeHeight = Math.max(120, Number(height) || 175);
  const safeAge = Math.max(14, Number(age) || 24);
  const safeActivity = Number(activity) || 1.375;
  const safeGoal = Number(goalDelta) || 0;
  const safeProtPerKg = Math.max(1.2, Math.min(3.0, Number(protPerKg) || 2.1));

  const sexOffset = sex === 'female' ? -161 : 5;
  const bmr = Math.round(10 * safeWeight + 6.25 * safeHeight - 5 * safeAge + sexOffset);
  const tdee = Math.round(bmr * safeActivity);
  const targetKcal = Math.max(1200, Math.round((tdee + safeGoal) / 10) * 10);
  const targetProt = Math.round(safeWeight * safeProtPerKg);

  return { bmr, tdee, targetKcal, targetProt };
}

export function getCarbAdjustment(targetKcal, targetProt) {
  const {
    kcal: baseKcal,
    prot: baseProt,
    carbCookedG: baseCarb,
    minCarbCookedG,
    maxCarbCookedG,
    kcalPer10gBoth,
    proteinWarningDiff
  } = NUTRITION_BASE;

  const deltaKcal = targetKcal - baseKcal;
  const rawSteps = Math.round(deltaKcal / kcalPer10gBoth);
  const unclampedCarbG = baseCarb + rawSteps * 10;
  const carbG = Math.max(minCarbCookedG, Math.min(maxCarbCookedG, unclampedCarbG));

  let carbWarning = null;
  if (unclampedCarbG < minCarbCookedG) {
    carbWarning = `Meta muito baixa para ajustar só arroz/massa (mínimo ${minCarbCookedG}g por marmita).`;
  } else if (unclampedCarbG > maxCarbCookedG) {
    carbWarning = `Meta elevada para ajustar só arroz/massa (máximo ${maxCarbCookedG}g por marmita) — junta um lanche extra.`;
  }

  let proteinWarning = null;
  const protDiff = targetProt - baseProt;
  if (Math.abs(protDiff) > proteinWarningDiff) {
    proteinWarning = protDiff > 0
      ? `Meta de proteína (+${protDiff}g acima da base de ~${baseProt}g): considera reforçar a whey ou carne.`
      : `Meta de proteína (${protDiff}g abaixo da base de ~${baseProt}g): a base do plano tem ~${baseProt}g/dia.`;
  }

  return {
    carbG,
    deltaFromBaseG: carbG - baseCarb,
    isClamped: unclampedCarbG !== carbG,
    carbWarning,
    proteinWarning
  };
}

export function getBatchCarbTotals(carbG, portions = BATCH_PORTIONS) {
  const riceRatio = NUTRITION_BASE.carbPer100g.rice.cookedToRawRatio;
  const pastaRatio = NUTRITION_BASE.carbPer100g.pasta.cookedToRawRatio;

  const riceCookedTotalG = carbG * portions;
  const pastaCookedTotalG = carbG * portions;

  const riceRawExactG = Math.round((riceCookedTotalG / riceRatio) / 10) * 10;
  const pastaRawExactG = Math.round((pastaCookedTotalG / pastaRatio) / 10) * 10;

  const riceRawShopG = Math.ceil(riceRawExactG / 50) * 50;
  const pastaRawShopG = Math.ceil(pastaRawExactG / 50) * 50;

  return {
    portions,
    carbG,
    riceCookedTotalG,
    pastaCookedTotalG,
    riceRawExactG,
    pastaRawExactG,
    riceRawShopG,
    pastaRawShopG
  };
}

export function formatRawPackHint(rawGrams, packSizeG, packLabel) {
  const packs = Math.max(1, Math.ceil(rawGrams / packSizeG));
  return `${packs} ${packs === 1 ? 'emb.' : 'embs.'} ${packLabel}`;
}

export function getOptionMacros(option, carbG) {
  if (!option.carbBase || !option.carbType) {
    return { ...option.macros };
  }

  const per100 = NUTRITION_BASE.carbPer100g[option.carbType] || NUTRITION_BASE.carbPer100g.rice;
  const factor = carbG / 100;

  return {
    kcal: Math.round(option.carbBase.kcal + per100.kcal * factor),
    p: Math.round(option.carbBase.p + per100.p * factor),
    c: Math.round(option.carbBase.c + per100.c * factor),
    f: Math.round(option.carbBase.f + per100.f * factor)
  };
}

export function formatCarbText(template, carbG) {
  return template.replaceAll('{carb}', String(carbG));
}

export function getMatchedExcludedTags(tags = [], excludedSet) {
  return tags.filter(tag => excludedSet.has(tag));
}

export function isCompatible(tags = [], excludedSet) {
  return tags.every(tag => !excludedSet.has(tag));
}

export function resolveMealOption(meal, preferredOptionId, excludedSet) {
  const compatibleOptions = meal.options.filter(opt => isCompatible(opt.tags, excludedSet));
  if (compatibleOptions.length === 0) {
    return { activeOption: null, compatibleOptions: [], fallbackUsed: false };
  }

  const preferred = compatibleOptions.find(opt => opt.id === preferredOptionId);
  if (preferred) {
    return { activeOption: preferred, compatibleOptions, fallbackUsed: false };
  }

  return {
    activeOption: compatibleOptions[0],
    compatibleOptions,
    fallbackUsed: Boolean(preferredOptionId)
  };
}

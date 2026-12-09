export const MEALS_DATA = [
  {
    id: 'm1',
    shortLabel: 'Pequeno-Almoço',
    title: 'Refeição 1 • Pequeno-Almoço',
    options: [
      {
        id: 'm1_salgada',
        icon: '🧀',
        name: 'Salgada (Ovos & Pão)',
        description: '2 ovos mexidos com <strong>1 fatia de queijo light</strong> + <strong>3 fatias fiambre de aves (60g)</strong> + 1 fatia pão integral torrado + 1 fruta média.',
        macros: { kcal: 425, p: 35, c: 32, f: 17 },
        tags: ['ovos', 'queijo', 'fiambre', 'pao', 'fruta']
      },
      {
        id: 'm1_doce',
        icon: '🍫',
        name: 'Doce Fria (Taça Mythos)',
        description: '<strong>200g Mythos Ligeiro</strong> + <strong>25g Whey</strong> + 2–3 c. sopa água + <strong>50g Corn Flakes s/ açúcar</strong> (ou 30g + 1 banana).',
        macros: { kcal: 420, p: 38, c: 49, f: 6 },
        tags: ['mythos', 'whey', 'cornflakes']
      },
      {
        id: 'm1_wrap',
        icon: '🌯',
        name: 'Breakfast Wrap',
        description: '<strong>1 Tortilha 100% Integral Mercadona</strong> com 2 ovos mexidos, 1 fatia queijo light, 2 fatias fiambre (40g) e fio de Ketchup 0%.',
        macros: { kcal: 440, p: 33, c: 30, f: 20 },
        tags: ['tortilhas', 'ovos', 'queijo', 'fiambre', 'ketchup']
      },
      {
        id: 'm1_bolo',
        icon: '🧁',
        name: 'Bolo de Caneca (90s)',
        description: '1 ovo + <strong>25g Whey</strong> + <strong>45g aveia</strong> + <strong>100g Mythos Ligeiro</strong> (metade na massa, metade como topping). Micro-ondas 90s.',
        macros: { kcal: 415, p: 36, c: 34, f: 11 },
        tags: ['ovos', 'whey', 'aveia', 'mythos']
      }
    ]
  },
  {
    id: 'm2',
    shortLabel: 'Almoço',
    title: 'Refeição 2 • Almoço (Marmita A)',
    options: [
      {
        id: 'm2_strogonoff',
        icon: '🍲',
        name: 'Strogonoff de Frango Fit',
        isBatch: true,
        description: '~190g Strogonoff de Frango fit (180g cru) + <strong class="text-emerald-300">{carb}g Arroz Basmati cozinhado</strong> + 150g legumes.',
        carbType: 'rice',
        carbBase: { kcal: 320, p: 49, c: 12, f: 7 },
        tags: ['frango', 'cogumelos', 'mythos', 'tomate', 'mostarda', 'arroz', 'legumes']
      },
      {
        id: 'm2_atum',
        icon: '🥗',
        name: 'Atum Cremoso',
        description: '<strong>2 latas atum ao natural</strong> (160g escorrido) + 1 ovo cozido + <strong class="text-emerald-300">{carb}g arroz/massa cozinhada</strong> + 40g milho + 1 c. sopa (30g) Mythos e mostarda.',
        carbType: 'rice_or_pasta',
        carbBase: { kcal: 310, p: 49, c: 8, f: 8 },
        tags: ['atum', 'ovos', 'arroz', 'massa', 'milho', 'mythos', 'mostarda']
      },
      {
        id: 'm2_bras',
        icon: '🍳',
        name: 'Arroz à Brás Fit',
        description: '<strong>160g peito de frango cru</strong> (desfiado/cubos) + 1 ovo mexido em lume brando + <strong class="text-emerald-300">{carb}g arroz cozinhado</strong> + 150g legumes.',
        carbType: 'rice',
        carbBase: { kcal: 320, p: 46, c: 7, f: 10 },
        tags: ['frango', 'ovos', 'arroz', 'legumes']
      },
      {
        id: 'm2_carbonara',
        icon: '🍝',
        name: 'Carbonara Fit',
        description: '<strong>130g frango cru</strong> + 2 fatias fiambre (40g) tostadas + <strong class="text-emerald-300">{carb}g massa cozinhada</strong> + molho de 1 ovo, 1 fatia queijo light, 25g Mythos e pimenta.',
        carbType: 'pasta',
        carbBase: { kcal: 340, p: 46, c: 2, f: 13 },
        tags: ['frango', 'fiambre', 'ovos', 'queijo', 'mythos', 'massa']
      }
    ]
  },
  {
    id: 'm3',
    shortLabel: 'Lanche',
    title: 'Refeição 3 • Lanche',
    trainingBadge: 'Pré-Treino',
    options: [
      {
        id: 'm3_tosta',
        icon: '🥪',
        name: 'Tosta Mista Fit',
        description: '<strong>2 fatias pão integral</strong> + 1 fatia queijo light + <strong>4 fatias fiambre de aves (80g)</strong> + fio de Ketchup 0% e orégãos na tostadeira.',
        macros: { kcal: 295, p: 28, c: 27, f: 8 },
        tags: ['pao', 'queijo', 'fiambre', 'ketchup']
      },
      {
        id: 'm3_pizzadilla',
        icon: '🍕',
        name: 'Pizzadilla',
        description: '<strong>1 Tortilha 100% Integral Mercadona</strong> dobrada + Ketchup 0% + 1 fatia queijo light + <strong>3 fatias fiambre de aves (60g)</strong> + orégãos (tostada).',
        macros: { kcal: 305, p: 23, c: 30, f: 10 },
        tags: ['tortilhas', 'queijo', 'fiambre', 'ketchup']
      },
      {
        id: 'm3_wrap',
        icon: '🌯',
        name: 'Wrap Frio Rápido',
        description: '<strong>1 Tortilha 100% Integral Mercadona</strong> barrada com Ketchup 0% ou mostarda + 1 fatia queijo light + <strong>3 fatias fiambre de aves (60g)</strong>.',
        macros: { kcal: 305, p: 23, c: 30, f: 10 },
        tags: ['tortilhas', 'queijo', 'fiambre', 'ketchup', 'mostarda']
      }
    ]
  },
  {
    id: 'm4',
    shortLabel: 'Jantar',
    title: 'Refeição 4 • Jantar (Marmita B)',
    trainingBadge: 'Pós-Treino',
    options: [
      {
        id: 'm4_bolonhesa',
        icon: '🍝',
        name: 'Massa c/ Carne Picada',
        isBatch: true,
        description: '~140g carne picada pronta c/ molho espesso (180g crua) + <strong class="text-emerald-300">{carb}g Massa cozinhada</strong> + 150g legumes.',
        carbType: 'pasta',
        carbBase: { kcal: 310, p: 44, c: 10, f: 9 },
        tags: ['picada', 'tomate', 'massa', 'legumes']
      },
      {
        id: 'm4_fajita',
        icon: '🌮',
        name: 'Bowl / Fajita de Frango',
        description: '<strong>150g peito de frango cru</strong> em tiras + cebola e 150g legumes salteados + 1 fatia queijo light derretido + fio Ketchup 0% + <strong class="text-emerald-300">{carb}g arroz cozinhado</strong>.',
        carbType: 'rice',
        carbBase: { kcal: 300, p: 44, c: 8, f: 9 },
        tags: ['frango', 'queijo', 'ketchup', 'arroz', 'legumes']
      },
      {
        id: 'm4_massa_atum',
        icon: '🐟',
        name: 'Massa c/ Atum e Tomate',
        description: '<strong>2 latas atum ao natural</strong> (160g escorrido) + 80ml polpa de tomate + 1 c. sopa (30g) Mythos + orégãos + <strong class="text-emerald-300">{carb}g massa cozinhada</strong> + 150g legumes.',
        carbType: 'pasta',
        carbBase: { kcal: 280, p: 46, c: 12, f: 5 },
        tags: ['atum', 'tomate', 'mythos', 'massa', 'legumes']
      },
      {
        id: 'm4_omelete',
        icon: '🍳',
        name: 'Omelete Proteica c/ Arroz',
        description: '<strong>2 ovos</strong> + <strong>4 fatias fiambre de aves (80g)</strong> + 1 fatia queijo light + 150g legumes + <strong class="text-emerald-300">{carb}g arroz cozinhado</strong>.',
        carbType: 'rice',
        carbBase: { kcal: 345, p: 38, c: 9, f: 17 },
        tags: ['ovos', 'fiambre', 'queijo', 'arroz', 'legumes']
      }
    ]
  },
  {
    id: 'm5',
    shortLabel: 'Ceia',
    title: 'Refeição 5 • Ceia Saciedade',
    options: [
      {
        id: 'm5_mythos_frutos',
        icon: '🥣',
        name: 'Mythos & Frutos Secos',
        description: '<strong>200g Iogurte Grego Ligeiro Mythos</strong> + <strong>12g frutos secos ao natural</strong> (amêndoas/nozes) OU 1 c. sopa rasa manteiga de amendoim 100%.',
        macros: { kcal: 205, p: 19, c: 10, f: 10 },
        tags: ['mythos', 'frutos_secos']
      },
      {
        id: 'm5_mythos_bolacha',
        icon: '🍪',
        name: 'Mythos & Bolacha Maria',
        description: '<strong>200g Iogurte Grego Ligeiro Mythos</strong> + <strong>3 bolachas Maria</strong> partidas por dentro (opcional: pitada de canela).',
        macros: { kcal: 215, p: 18, c: 22, f: 6 },
        tags: ['mythos', 'bolachas']
      }
    ]
  }
];

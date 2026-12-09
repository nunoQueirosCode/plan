export const BATCH_RECIPES = [
  {
    id: 'strogonoff',
    title: '🍲 1. Strogonoff de Frango "Fit"',
    badge: '7 Almoços',
    accentClass: 'text-emerald-400',
    ingredientsLabel: 'Ingredientes (7 doses · ~180g cru/dose):',
    tags: ['frango', 'cogumelos', 'mythos', 'tomate', 'mostarda'],
    ingredients: [
      '1,26 kg peito de frango cru aos cubos',
      '300g cogumelos laminados',
      '280g Iogurte Grego Ligeiro Mythos (40g/dose)',
      '200ml polpa de tomate + 1,5 c. sopa mostarda',
      '1–2 cebolas, 4 alhos, 1,5 c. sopa azeite, sal, pimenta, pimentão-doce'
    ],
    steps: [
      'Sela o frango no azeite quente com temperos (6–7 min, em duas vezes se a panela encher).',
      'Junta cebola, alho e cogumelos e salteia 4–5 min.',
      'Baixa o lume, junta a polpa de tomate e a mostarda e envolve 2 min.',
      '<strong>Desliga o lume</strong> e espera 1–2 min. Pesa a panela na calculadora para dividir em 7 marmitas iguais.'
    ],
    storageNote: '🧊 <strong>Conservação (Seg–Dom):</strong> Guarda 4 doses (Seg–Qui) no frigorífico e congela 3 (Sex–Dom). <em>Truque do Mythos:</em> envolve 160g nas 4 doses do frigorífico e junta os restantes 40g frescos em cada marmita congelada só depois de aquecer, para o iogurte não talhar.'
  },
  {
    id: 'bolonhesa',
    title: '🍝 2. Carne Picada (Bolonhesa Seca)',
    badge: '7 Jantares',
    accentClass: 'text-amber-400',
    ingredientsLabel: 'Ingredientes (7 doses · ~180g cru/dose):',
    tags: ['picada', 'tomate'],
    ingredients: [
      '1,26 kg carne picada de frango ou peru (crua)',
      '220ml polpa de tomate + 1,5 c. sopa concentrado de tomate',
      '1–2 cebolas, 4 alhos, 1,5 c. sopa azeite, sal, pimenta, orégãos'
    ],
    steps: [
      'Refoga cebola e alho no azeite até dourar ligeiramente.',
      'Junta a carne em lume alto e <strong>deixa secar toda a água</strong> até começar a fritar (10–12 min).',
      'Junta a polpa e o concentrado de tomate. Apura 4–5 min sem tampa até engrossar e agarrar à carne.',
      'Pesa na calculadora e divide em 7 marmitas com a massa <em>al dente</em>.'
    ],
    storageNote: '🧊 <strong>Conservação (Seg–Dom):</strong> Congela muito bem sem perder textura. Deixa 4 marmitas (Seg–Qui) no frigorífico e 3 (Sex–Dom) no congelador — passa cada marmita congelada para o frigorífico na noite anterior.'
  }
];

export const QUICK_RECIPES = [
  {
    id: 'carbonara',
    mealLabel: 'Almoço (Marmita A)',
    accentClass: 'text-sky-400',
    title: '🍝 Carbonara Fit (Na Hora)',
    tags: ['frango', 'fiambre', 'ovos', 'queijo', 'mythos', 'massa'],
    summary: '130g frango cru + 2 fatias fiambre + {carb}g massa cozinhada + 1 ovo + 1 fatia queijo light + 25g Mythos + pimenta.',
    steps: 'Bate ovo, queijo picado, Mythos e pimenta numa taça. Tosta frango e fiambre, junta a massa quente, <strong>desliga o lume</strong> e envolve o molho energicamente.'
  },
  {
    id: 'bras',
    mealLabel: 'Almoço (Marmita A)',
    accentClass: 'text-sky-400',
    title: '🍳 Arroz à Brás Fit',
    tags: ['frango', 'ovos', 'arroz', 'legumes'],
    summary: '160g frango cru em cubos/desfiado + {carb}g arroz cozinhado + 1 ovo + 150g legumes.',
    steps: 'Salteia o frango temperado, envolve o arroz quente e junta o ovo batido em lume brando até ficar cremoso.'
  },
  {
    id: 'atum_cremoso',
    mealLabel: 'Almoço (Marmita A)',
    accentClass: 'text-sky-400',
    title: '🥗 Atum Cremoso',
    tags: ['atum', 'ovos', 'arroz', 'massa', 'milho', 'mythos', 'mostarda'],
    summary: '2 latas atum ao natural + 1 ovo cozido + {carb}g arroz/massa + 40g milho + 30g Mythos + mostarda.',
    steps: 'Escorre bem o atum e o milho, pica o ovo cozido e envolve tudo com o Mythos, mostarda, sal e pimenta.'
  },
  {
    id: 'fajita',
    mealLabel: 'Jantar (Marmita B)',
    accentClass: 'text-purple-400',
    title: '🌮 Bowl / Fajita de Frango',
    tags: ['frango', 'queijo', 'ketchup', 'arroz', 'legumes'],
    summary: '150g frango cru em tiras + cebola + 150g legumes + 1 fatia queijo light + Ketchup 0% + {carb}g arroz cozinhado.',
    steps: 'Salteia o frango com pimentão-doce, cebola e legumes em lume alto. Serve sobre o arroz com o queijo derretido por cima e um fio de Ketchup 0%.'
  },
  {
    id: 'massa_atum',
    mealLabel: 'Jantar (Marmita B)',
    accentClass: 'text-purple-400',
    title: '🐟 Massa c/ Atum e Tomate',
    tags: ['atum', 'tomate', 'mythos', 'massa', 'legumes'],
    summary: '2 latas atum ao natural + 80ml polpa de tomate + 30g Mythos + orégãos + {carb}g massa cozinhada + 150g legumes.',
    steps: 'Aquece a polpa com alho e orégãos (2 min), envolve o atum escorrido, desliga o lume, junta o Mythos e mistura com a massa.'
  },
  {
    id: 'omelete_jantar',
    mealLabel: 'Jantar (Marmita B)',
    accentClass: 'text-purple-400',
    title: '🍳 Omelete Proteica c/ Arroz',
    tags: ['ovos', 'fiambre', 'queijo', 'arroz', 'legumes'],
    summary: '2 ovos + 4 fatias fiambre (80g) + 1 fatia queijo light + 150g legumes + {carb}g arroz cozinhado.',
    steps: 'Bate os ovos com sal e pimenta, cozinha em frigideira antiaderente com fiambre e queijo, dobra e acompanha com arroz e legumes.'
  },
  {
    id: 'breakfast_wrap',
    mealLabel: 'Pequeno-Almoço',
    accentClass: 'text-emerald-400',
    title: '🌯 Breakfast Wrap (Calibrado)',
    tags: ['tortilhas', 'ovos', 'queijo', 'fiambre', 'ketchup'],
    summary: '1 Tortilha 100% Integral Mercadona + 2 ovos mexidos + 1 fatia queijo light + 2 fatias fiambre (40g) + Ketchup 0%.',
    steps: 'Recheia a tortilha com os ovos ainda quentes para derreter o queijo, junta fiambre e ketchup e tosta 1 min na frigideira.'
  },
  {
    id: 'bolo_caneca',
    mealLabel: 'Pequeno-Almoço',
    accentClass: 'text-emerald-400',
    title: '🧁 Bolo de Caneca (90s)',
    tags: ['ovos', 'whey', 'aveia', 'mythos'],
    summary: '1 ovo + 25g Whey + 45g aveia + 100g Mythos Ligeiro (50g na massa + 50g por cima).',
    steps: 'Mistura ovo, whey, aveia e 50g de Mythos numa caneca (junta 1–2 c. sopa de água se ficar espesso). Leva 90s ao micro-ondas e finaliza com o resto do Mythos.'
  }
];

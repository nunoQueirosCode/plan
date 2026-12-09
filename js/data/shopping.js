import { formatRawPackHint } from '../nutrition.js';

export function buildShopLists(batchCarbs) {
  const { riceRawShopG, riceCookedTotalG, pastaRawShopG, pastaCookedTotalG, carbG } = batchCarbs;

  return {
    week: [
      {
        cat: 'Talho, Charcutaria & Frescos',
        items: [
          {
            id: 'w_frango',
            label: '1,3 kg Peito de Frango aos cubos (7 almoços)',
            tags: ['frango']
          },
          {
            id: 'w_picada',
            label: '1,3 kg Carne Picada de Frango ou Peru (7 jantares)',
            tags: ['picada']
          },
          {
            id: 'w_ovos',
            label: '1 dúzia de Ovos M (12 unid. — cobre a rotação de PA)',
            tags: ['ovos']
          },
          {
            id: 'w_mythos',
            label: '2 baldes (1 kg cada) Iogurte Grego Ligeiro Mythos (~2,2 kg se usar taça + ceia + strogonoff)',
            tags: ['mythos']
          },
          {
            id: 'w_queijo',
            label: '2 emb. (200g) Queijo Flamengo Fatiado Light (~11–14 fatias)',
            tags: ['queijo']
          },
          {
            id: 'w_fiambre',
            label: '3 emb. (150g–200g) Fiambre Peito de Peru ou Frango (~550g)',
            tags: ['fiambre']
          }
        ]
      },
      {
        cat: 'Hidratos & Base Semanal (Ajustado à Meta)',
        items: [
          {
            id: 'w_arroz',
            label: `~${riceRawShopG}g Arroz Basmati cru (${formatRawPackHint(riceRawShopG, 1000, '1 kg')} → ${riceCookedTotalG}g coz., 7×${carbG}g)`,
            tags: ['arroz']
          },
          {
            id: 'w_massa',
            label: `~${pastaRawShopG}g Massa Fusilli/Penne crua (${formatRawPackHint(pastaRawShopG, 500, '500g')} → ${pastaCookedTotalG}g coz., 7×${carbG}g)`,
            tags: ['massa']
          },
          {
            id: 'w_polpa',
            label: '1 pacote/frasco Polpa de Tomate (500 ml — 200ml Strogonoff + 220ml Bolonhesa)',
            tags: ['tomate']
          },
          {
            id: 'w_pao',
            label: '1 Pão de Forma Integral (~10–12 fatias usadas/semana)',
            tags: ['pao']
          },
          {
            id: 'w_tortilhas',
            label: '1 pacote Tortilhas 100% Integrais Mercadona (6 unid. — calibrado para 1/refeição)',
            tags: ['tortilhas']
          },
          {
            id: 'w_cornflakes',
            label: '1 caixa Corn Flakes s/ açúcar adicionado (~100g–150g usados/semana)',
            tags: ['cornflakes']
          }
        ]
      },
      {
        cat: 'Frutas & Legumes',
        items: [
          {
            id: 'w_legumes',
            label: '2,1 kg Legumes Congelados (150g × 14 marmitas — ex.: 3 sacos de 750g ou 5 de 400g)',
            tags: ['legumes']
          },
          {
            id: 'w_cogumelos',
            label: '300g Cogumelos frescos laminados (ou 2 latas)',
            tags: ['cogumelos']
          },
          {
            id: 'w_fruta',
            label: '4 a 7 peças de Fruta (maçãs, bananas, laranjas)',
            tags: ['fruta']
          },
          {
            id: 'w_cebola_alho',
            label: '3 a 4 Cebolas médias + 1 cabeça de Alho',
            tags: []
          }
        ]
      },
      {
        cat: 'Para Trocas Rápidas (Opcional)',
        optional: true,
        items: [
          {
            id: 'opt_atum',
            label: '4 latas Atum ao Natural (2 latas por troca de almoço/jantar)',
            tags: ['atum']
          },
          {
            id: 'opt_milho',
            label: '1–2 latinhas pequenas de Milho Doce (p/ Atum Cremoso)',
            tags: ['milho']
          },
          {
            id: 'opt_aveia',
            label: '1 pacote Flocos de Aveia 500g (p/ Bolo de Caneca)',
            tags: ['aveia']
          },
          {
            id: 'opt_bolachas',
            label: '1 pacote Bolacha Maria (alternativa na Ceia)',
            tags: ['bolachas']
          }
        ]
      }
    ],
    month: [
      {
        cat: 'Despensa & Suplementos (Sem Duplicados da Semanal)',
        items: [
          {
            id: 'm_whey',
            label: '1 kg Proteína Whey (Chocolate ou Baunilha)',
            tags: ['whey']
          },
          {
            id: 'm_concentrado',
            label: '1–2 bisnagas Concentrado de Tomate (dura várias semanas)',
            tags: ['tomate']
          },
          {
            id: 'm_ketchup',
            label: '1 frasco Ketchup 0% Açúcares Adicionados (Mercadona)',
            tags: ['ketchup']
          },
          {
            id: 'm_mostarda',
            label: '1 frasco Mostarda tradicional / Dijon',
            tags: ['mostarda']
          },
          {
            id: 'm_azeite',
            label: '1 garrafa Azeite Virgem Extra',
            tags: []
          },
          {
            id: 'm_frutos_secos',
            label: '400g Frutos Secos ao natural OU 1 boião Manteiga de Amendoim 100%',
            tags: ['frutos_secos']
          },
          {
            id: 'm_especiarias',
            label: 'Especiarias: Sal, Pimenta, Pimentão-doce, Orégãos e Canela',
            tags: []
          }
        ]
      }
    ]
  };
}

# Plano Fit Semanal — Nutrição & Mega-Batch (Seg–Dom)

Aplicação web estática (zero build, compatível com GitHub Pages e instalável como PWA no telemóvel) para gerir o plano alimentar de **Segunda a Domingo**, mega-batch de 14 marmitas, lista de compras e metas nutricionais parametrizáveis.

## Funcionalidades

- **Plano (Seg–Dom):** seletor dos 7 dias da semana com sugestão pré-definida equilibrada, troca de opção com 1 toque (macros reais de kcal, proteína, hidratos e gorduras), rótulos automáticos de Pré/Pós-Treino nos dias de treino, estado **"Livre / Fora"** e reset por dia ou por semana.
- **Batch (14 Marmitas):** receitas escaladas para **7 almoços** (Strogonoff de Frango Fit) e **7 jantares** (Bolonhesa Seca) com notas de conservação/congelação, guia dinâmico de arroz e massa (cru e cozinhado), calculadora de marmitas (default 7) e receitas rápidas de troca.
- **Compras:** listas **Semanal (7 Dias)** (com arroz e massa em cru ajustados automaticamente à meta), **Mensal (Despensa & Suplementos)** sem duplicados e secção opcional **Para Trocas Rápidas**.
- **Config:** calculadora de metas (**Mifflin-St Jeor**) + ajuste manual opcional (propaga automaticamente a dose de arroz/massa no almoço, jantar, batch e compras), dias de treino e horários individuais para cada dia da semana, e filtro para excluir ingredientes.

## Estrutura do Projeto

```text
plan/
├── index.html               # Estrutura HTML (4 abas)
├── manifest.json            # Metadados PWA
├── css/
│   └── style.css            # Estilos base, glassmorphism, scrollbar e barras <progress>
└── js/
    ├── app.js               # Ponto de entrada, navegação e delegação de eventos
    ├── state.js             # Persistência semanal segura em localStorage (com migração v1 → v2)
    ├── nutrition.js         # Mifflin-St Jeor, ajuste dinâmico de arroz/massa, macros e filtros
    ├── data/
    │   ├── config.js        # Perfil padrão, dias, horários, rotação Seg–Dom e ingredientes filtráveis
    │   ├── meals.js         # 5 refeições calibradas com opções e tags de ingredientes
    │   ├── recipes.js       # Receitas mega-batch (7 doses) e receitas rápidas de troca
    │   └── shopping.js      # Gerador de listas semanal, opcional de trocas e mensal sem duplicados
    └── components/
        ├── meals.js         # Vista do plano semanal (Seg–Dom)
        ├── recipes.js       # Guia dinâmico de hidratos, calculadora de marmitas e receitas
        ├── shopping.js      # Lista de compras interativa e filtrável
        └── config.js        # Calculadora de metas, treino/horários e exclusão de alimentos
```

## Como Personalizar

- **Pela própria app (aba Config):** dados biométricos, metas calóricas/proteicas, dias de treino, horários de cada dia e exclusão de ingredientes.
- **No código:** edita os ficheiros em `js/data/` para alterar textos, acrescentar novas opções de refeição ou novas receitas.

## Desenvolvimento Local

Como usa ES Modules (`<script type="module">`), abre através de um servidor local (ex.: Live Server no VS Code ou `npx serve .`) ou diretamente no GitHub Pages.

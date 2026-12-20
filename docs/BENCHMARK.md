# Замеры Baddy site builder — базовая линия (Этап 7.1)

Цель (HANDOVER §3 п. 7, §4): начать базовые замеры раньше сравнительных испытаний лидеров. Это **лабораторные числа на одной машине** — опора для регрессий, а не полевые данные (CrUX) и не сравнение с Wix, Webflow, Framer, Squarespace, Shopify, WordPress, Elementor, Duda, Hostinger, Tilda. Победу не заявлять до объективного сравнения.

## Как измеряется
- Скрипт `scripts/benchmark-smoke.mjs` (CI: job `transfer-smoke · chromium` на каждый PR, отчёт — артефакт `benchmark-report`).
- **Сайты:** первый шаблон каждой из 13 ниш каталога, HTML-экспорт без значка бесплатного тарифа, раздача как у хостинга (gzip, кэш ассетов).
  - Телефон: 390×844, медленный 4G (150 мс, 1.6 Мбит/с) и CPU ×4 — профиль как в Lighthouse mobile.
  - ПК: 1350×940, 10 Мбит/с, CPU ×1.
  - LCP — `largest-contentful-paint`; CLS — наибольшее окно сессии (`scripts/lib/vitals.mjs`, юнит-тест `tests/benchmark-vitals.test.ts`).
  - «INP~» — длительность одного клика и Tab в лаборатории, **шумная оценка**: настоящий INP — только из полевых данных после публикации.
- **Доступность:** axe-core 4.14, правила WCAG 2.0/2.1 A и AA, критичные и серьёзные нарушения.
- **Редактор:** стартовый экран, каталог, редактор и каждая из 9 панелей настроек.
- **Первая минута:** время приложения на путь «ниша → шаблон → режим «Простой старт» → первая правка данных компании». Без времени чтения и набора человеком.

## Пороги (проверка падает)
- LCP на телефоне ≤ 2500 мс и CLS ≤ 0.1 на каждом сайте выборки. При превышении — ещё два замера, берётся медиана.
- Редактор: 0 критичных и серьёзных нарушений WCAG 2.1 AA, кроме одного задокументированного: переключатель RU/EN показывает «EN», а называется «Language». Это имя ищет проверка `main` (`checks/release-smoke.mjs`), переименование — при выпуске.
- Шаблоны: «храповик» `tests/benchmarks/a11y-templates-baseline.json`. Новое нарушение или больше элементов — падение, меньше — можно. Исправление шаблона меняет экспорт и эталоны (`live-*.json` / `source-ahead.json`), поэтому — только с разрешения владельца (`docs/OWNER-FINAL.md`).

## Результаты 2026-12-20 (Chromium 158, Node 22, локально)

| Шаблон | Ниша | LCP тел., мс | CLS | INP~, мс | КБ | LCP ПК, мс | WCAG (критичные/серьёзные) |
|---|---|---|---|---|---|---|---|
| arcline | b2b | 1704 | 0 | 216 | 153 | 816 | color-contrast (5), label-content-name-mismatch (3), scrollable-region-focusable (1) |
| prism-flow | saas | 644 | 0 | 224 | 23 | 204 | color-contrast (3), label-content-name-mismatch (1), scrollable-region-focusable (1) |
| botanical-alchemy | ecommerce | 548 | 0 | 216 | 34 | 212 | color-contrast (14) |
| aura-skyline | realestate | 612 | 0 | 208 | 25 | 216 | color-contrast (6), label-content-name-mismatch (1) |
| aura-studio | agency | 560 | 0 | 368 | 15 | 592 | color-contrast (6) |
| azulejo-mar | horeca | 1892 | 0 | 224 | 159 | 924 | label-content-name-mismatch (2) |
| aurelia-medical | medical | 1312 | 0 | 200 | 183 | 344 | aria-hidden-focus (2), color-contrast (13), label-content-name-mismatch (2) |
| nova-pulse-landing | landing | 860 | 0 | 200 | 28 | 648 | label-content-name-mismatch (2), label (1) |
| learnify | education | 456 | 0 | 272 | 22 | 144 | aria-allowed-attr (1) |
| orbit-pulse-explorer | media | 684 | 0 | 496 | 19 | 152 | — |
| solstice-pulse | events | 952 | 0 | 224 | 134 | 236 | color-contrast (3), label-content-name-mismatch (1), scrollable-region-focusable (1) |
| flagship-soft-structure | portfolio | 428 | 0 | 240 | 11 | 148 | — |
| session-room | linkinbio | 428 | 0 | 248 | 4 | 136 | — |

- **Скорость:** все 13 — в зоне «хорошо» по LCP и CLS на медленном мобильном профиле; самый тяжёлый — azulejo-mar, 159 КБ, LCP 1.9 с.
- **Первая минута (время приложения):** стартовый экран 1.07 с, ниша 0.10 с, шаблон → редактор 1.09 с, первая правка 0.32 с; итого 2.6 с. Цель ТЗ «первые 60 секунд» остаётся на человеке — нужны реальные тесты новичков (§4).
- **Редактор:** после исправления контраста (`main-overrides.css`: amber/emerald/indigo на светлой теме) — 0 нарушений, кроме задокументированного.
- **Перепись всех 301 шаблона** (`node scripts/benchmark-smoke.mjs .e2e/census.json --census`, главная, телефон): **265/301 без критичных и серьёзных нарушений**.
  - Нарушения у 36 шаблонов:
    - color-contrast — 27 шаблонов, 219 элементов;
    - label-content-name-mismatch — 24 шаблона, 45 элементов;
    - scrollable-region-focusable — 4;
    - label — 2;
    - nested-interactive, aria-prohibited-attr, aria-hidden-focus, aria-allowed-attr — по 1.
  - Шаблоны опубликованного каталога (`live-*`), 10: prism-beauty, vortex-labs, commerce-signal, commerce-pace, commerce-dew, commerce-hearth, commerce-supply, priboy-restaurant, clarity-clinic, learnify.
  - Шаблоны `source-ahead`, 26: arcline, b2b-nova-flow, b2b-forgeline, gridform-energy, prism-flow, botanical-alchemy, neo-labs, vibe-cart, aether-peak, vela-nila, forma-atelier, aura-skyline, solaris-riviera, urbankey, forma-homes, sola-quarter, valmont-palace, aura-studio, mono-volt, azulejo-mar, koji, aurelia-medical, nova-pulse-landing, solstice-pulse, soiree-atelier, chroma-live.

## Сравнительная шкала ТЗ (§4) — что уже доказано у нас и чего не хватает
Баллы против конкурентов **не выставлены**: для этого нужны те же сценарии на их аккаунтах (вживую, вручную — `docs/OWNER-FINAL.md`).

| Критерий (вес) | Доказательства в репозитории | Не хватает для сравнения |
|---|---|---|
| Редактор (15%) | Beginner/Pro, Design Guardian, Undo/Redo, история и откат, мобильный редактор (4.3, `editor-safety-smoke`); первая минута 2.6 с времени приложения | тесты новичков; те же сценарии у конкурентов |
| Дизайн (15%) | 301 шаблон в 13 нишах, контраст темы (`themeContrastIssues`), WCAG-перепись 265/301 | слепая оценка дизайна людьми |
| Владение / переносимость (15%) | экспорт HTML / PHP / Next.js, импорт обратно, перенос между вкладками и устройствами (`source-transfer-smoke`, эталоны) | проверка экспорта у конкурентов (у многих его нет) |
| Стоимость (12%) | тарифы и права экспорта в приложении | сравнение цен на одну дату — решение владельца по тарифам |
| Бизнес-функции (13%) | /admin (заявки, каталог, блог), формы с доставкой, почта с повтором, флагман Next Dynamic (Этап 5) | живые проверки на хостинге (OWNER-FINAL A1–A3) |
| Скорость (10%) | таблица выше: LCP 0.43–1.9 с на медленном мобильном профиле, CLS 0 | полевые CWV после публикации; те же замеры у конкурентов |
| Публикация (8%) | ZIP + Export Doctor; Netlify в один клик (4.2) | время до живого HTTPS < 10 мин — замер вживую |
| Безопасное редактирование (5%) | конкурентное сохранение, откат, правка во время ИИ не затирается (1E, 4.3, 6.2) | — |
| ИИ (5%) | BYOK, патчи + просмотр, защита от prompt injection (Этап 6) | живая проверка облачных пресетов (OWNER-FINAL A4) |
| Документация (2%) | справка и инструкции в приложении | — |
| PASS/FAIL: безопасность, данные, критические функции, честность, лицензии | CI 19/19 на каждом слиянии; `npm audit` 0; честные предупреждения Export Doctor | §8 SQLite — блокер выпуска (OWNER-FINAL B5) |

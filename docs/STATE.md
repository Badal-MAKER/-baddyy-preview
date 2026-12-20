# STATE — эстафетная палочка Codex ↔ Claude Code

> Живой GitHub (`git log`, PR, CI) главнее этого текста. При расхождении верь GitHub и обнови этот файл.
> Протокол работы — `AGENTS.md` / `CLAUDE.md`. Стратегия и правила владельца — `docs/HANDOVER.md` (его разделы 7 и 9 архивные).

**Обновлено:** 2026-12-20 UTC — Claude Code (облачная сессия)

**Статус:** Этапы 1 и 2 официально приняты владельцем по коду и CI (Run #266, 19/19). Этап 3 (Capability Manifest, стабильные ID, TemplateAdapter, честные предупреждения экспорта) закрыт — итог в разделе Stage 3.5; следующий по HANDOVER — Этап 4. ⛔ Релиз `source → main` заблокирован §8 (SQLite WAL-reset) — это блокер релиза, не Этапа 3.

## Живые SHA (проверено по GitHub API 2026-12-19)
- `source` = `ae0617e1f6a77c90bc7c646890310a2d8f2ce121` (merge PR #69)
- `main`   = `9218f7315e23042551a7f4ed87eb204c974b0553` (не трогать; последний Publish site — #63, 2026-12-12)
- Открытых PR на момент приёмки: 0. PR #54 закрыт без merge, ветка `feat/pr54-budget-and-card-alt` (`e779641…`) сохранена.

## Состав CI (`.github/workflows/source-build.yml`)
- **push в `source` — 19 job:** build, billing-worker, transfer-smoke ×2 (Chromium, WebKit), server-smoke ×4 (PHP SPRINT, PHP JSON+update, PHP SQLite+update, Next.js SPRINT), main-checks ×11 (`.main` checks на сборке source). Job `PR release-smoke` на push пропускается по замыслу.
- **pull_request в `source` — 6 job:** build, billing-worker, transfer-smoke ×2, PR release-smoke ×2.
- Бюджет главной (Run #266, `lazy-photos-smoke`): Chromium **1.60 MB**, WebKit **1.49 MB** при `HOME_BUDGET` = 1 700 000 байт (не менялся).

## Смерженные PR Этапов 1–2 (все — merge commit, ветки сохранены)
| PR | Пункт ТЗ | Merge-коммит в `source` | Post-merge CI |
|---|---|---|---|
| #55 | 1B Next.js JSON fail-closed | `0a4bd9cc83e2c99eacb30bebc5afe4b06b41d4af` | [#233](https://github.com/Badal-MAKER/-baddyy-preview/actions/runs/50222917740) — 14/18 (известные падения 1F) |
| #56 | 1C заявки >20k без тихого удаления | `f86fec2a599246b4e4a19630376f5ae0572b6ef1` | [#235](https://github.com/Badal-MAKER/-baddyy-preview/actions/runs/50226128039) — 14/18 (1F) |
| #57 | 1D SQLite WAL backup/restore | `f2cec29ede4fe7bc7416c29e60757c1522e04041` | [#238](https://github.com/Badal-MAKER/-baddyy-preview/actions/runs/50254594476) — 14/18 (1F) |
| #58 | 1E защита сохранений, вкладки, квота | `0a6294c298975c81152aa1285b952d87f5105eae` | [#240](https://github.com/Badal-MAKER/-baddyy-preview/actions/runs/50259491651) — 14/18 (1F) |
| #59 | 1F.2–1F.4 AZULEJO MAR, SOIRÉE, ARCLINE | `8462eaedbfc165ce1bc557962e33dcef1d54c46a` | [#242](https://github.com/Badal-MAKER/-baddyy-preview/actions/runs/50263310621) — 14/18 (1F) |
| #60 | 1F.1 бюджет главной (реестр + lazy builders) | `2f263ee99d22eb02398df3a015e455221f46b8db` | [#244](https://github.com/Badal-MAKER/-baddyy-preview/actions/runs/50339390412) — 16/18 (release-smoke «300») |
| #61 | 1F.3 release-smoke «All 300 → 301» | `9fe06094098afe3ef27b60c55564199d9dbc9a20` | [#246](https://github.com/Badal-MAKER/-baddyy-preview/actions/runs/50346675941) — **18/18** |
| #62 | 1F.5 PR smoke на `pull_request` | `cccb4504cc131c9a021350918edc9acbf7347c8d` | [#250](https://github.com/Badal-MAKER/-baddyy-preview/actions/runs/50354441796) — **18/18** |
| #63 | docs: эстафета (HANDOVER, STATE, AGENTS = CLAUDE) | `5cbff33835129910a677449e7112797176985a93` | [#252](https://github.com/Badal-MAKER/-baddyy-preview/actions/runs/50366838066) — **18/18** |
| #64 | 1C+ архив лидов Next.js (25k/20k, `WB_LEADS_ACTIVE_MAX`) | `6ece02320cdadb563a524dbb7c43b3f08b104ac8` | [#255](https://github.com/Badal-MAKER/-baddyy-preview/actions/runs/50386826206) — **18/18** |
| #65 | 2.2 пилот chroma-live: JPEG бинарно + Vite `?inline` | `f511f131f222a3ab3fa817fa9be33cb9fb3e9ad3` | [#258](https://github.com/Badal-MAKER/-baddyy-preview/actions/runs/50392574350) — **18/18** |
| #66 | 2.7 число шаблонов из `photo-map.json` | `a21e8f9ee09e1a0c0c8d641e1d441f6d8c783c97` | [#263](https://github.com/Badal-MAKER/-baddyy-preview/actions/runs/50435121006) — **18/18** |
| #67 | 2.5 Publish site: `dry-run` + защита от гонки | `255ce33dfaef442c939ff617d39705325057f8b9` | [#264](https://github.com/Badal-MAKER/-baddyy-preview/actions/runs/50435920616) — **18/18** |
| #68 | 2.3 ещё 10 main-port: ассеты бинарно (−2,77 МБ) | `250c6cff791bb7c243961331dc7dcfdfc210d8b3` | [#265](https://github.com/Badal-MAKER/-baddyy-preview/actions/runs/50436738599) — **18/18** |
| #69 | 2.6 проверки Worker биллинга в CI | `ae0617e1f6a77c90bc7c646890310a2d8f2ce121` | [#266](https://github.com/Badal-MAKER/-baddyy-preview/actions/runs/50437566601) — **19/19** |

Golden за Этапы 1–2 (только `tests/golden/live-export.json`, без `GOLDEN_UPDATE=1`): #55, #56, #64 — по 262 Next-SHA; #57 — 262 PHP + 262 PHP-update (HANDOVER §9); `live-html`, `live-catalogue`, `source-ahead` — 0 diff.

## Письменные решения владельца (2026-12-19)
1. **Исключение `src/core/*` в PR #60 (1F.1) официально подтверждено:** `src/core/templates/library.ts` (−40/+3) и новый `src/core/templates/registry.ts` (+41), коммит `e4d8cad`, golden 0 diff. Других правок `src/core/*` в Этапах 1–2 нет.
2. **Этапы 1 и 2 официально приняты** по коду и CI (Run #266, 19/19).
3. **2.1 (10 шаблонов `main-port` со статичной ~20-строчной заглушкой против 260-строчного runtime у `soiree-atelier`)** → перенесены в **Этап 3** как первые пилоты `TemplateAdapter` (`legacy-theme` / `main-port`).
4. **2.4 (`photos.js`, 44 файла, 31,8 МБ base64)** → низкий приоритет. В production фото уже вынесены и грузятся по требованию (`build/external-photos.ts`); выигрыш — только размер репозитория; нужна доработка плагина.
5. **§8 SQLite WAL-reset** → ждём `libsqlite3-0 3.45.1-1ubuntu2.13` в `noble-updates`. Блокер релиза в `main`, не Этапа 3.
6. **Worker биллинга (2.6)** → доработки (сравнение `Authorization` RevenueCat за постоянное время вместо `===`; `204` для событий из незнакомого стора вместо `400`; эндпоинт `/version` с SHA сборки) и сверка развёрнутой версии на Cloudflare — отдельным PR перед выпуском биллинга.
7. Ранее (2026-12-18): 1C — порог 25 000 активных / архив до 20 000, `WB_LEADS_ACTIVE_MAX` (целое ≥ 10, иначе 25 000); межпроцессная блокировка заявок — задача Этапа 5.

## Открытые хвосты
1. **⛔ §8 SQLite WAL-reset — жёсткий блокер релиза `source → main`.** Проверено 2026-12-19 (archive.ubuntu.com): noble-updates и noble-security — `3.45.1-1ubuntu2.12` (исправление «Fix WAL-Reset corruption race (LP: #2171337)» было в 2.10, откатано в 2.11, нет в 2.12), `2.13` — только noble-proposed. `src/export/assets/php/bootstrap.php:412–418` судит только по номеру версии. Запасной путь (rollback journal при SQLite < 3.51.3 без известного патча) меняет `bootstrap.php` → golden PHP/PHP-update — только с решением владельца.
2. **2.5 — доказательство прогоном:** режим `Publish site` → `target = dry-run` в GitHub Actions (без push). Результат — в блоке эстафеты.
3. **Worker (2.6)** — PR доработок и сверка Cloudflare перед выпуском биллинга (решение 6).
4. **2.4** — низкий приоритет (решение 4).
5. **Защита ветки `source`** (required checks: build, billing-worker, transfer-smoke ×2, PR release-smoke ×2) — настройка репозитория, решает владелец.
6. **Этап 3** (HANDOVER §3 п. 3, §10): Capability Manifest (declared / implemented / verified-by-test), стабильные field/instance ID, тонкий `TemplateAdapter` (getCapabilities, listEditableFields, applyEdit, getRoutes, getFormEndpoints, verifyExportParity), четыре пилота (core, kit, wb-field, legacy-theme), хостинг отдельно для HTML / PHP / Next Static / Next Dynamic, честные предупреждения.

## Справка: находки Этапа 2 (для Этапа 3)
- **main-port (11 шаблонов):** в `main` 7 `assets/*/register.js` на 10 шаблонов (chroma → chroma-live; luxury → aura-skyline, solaris-riviera; medical → lumin-dental, medcore-tech, solis-med; nova → nova-pulse-landing; prism → prism-flow; soiree → soiree-atelier; valmont → valmont-palace) + `forma-atelier` без `register.js`. В `source` полноценный runtime (`data-wb-section`) только у `soiree-atelier`.
- **Ассеты main-port:** все 11 — бинарные файлы в `src/catalogue/main-port/<id>/assets/`, Vite `?inline` (SVG — `?raw`), страж `tests/main-port-binary-assets.test.ts`.
- **Publish site:** #63 упал на push (`fetch first`: в `main` пушили во время прогона) → защита в PR #67; #62 — флейк таймаутов export-corpus.
- **Число шаблонов:** `scripts/stage-site.mjs` `catalogueCount()` = ключи `photo-map.json` (302) минус скрытый `archive-objects` = 301; тест `tests/catalogue-count.test.ts`.

## Блок эстафеты
- **Последний агент:** Claude Code (облачная сессия), 2026-12-19
- **Ветка:** `docs/stage1-2-signoff-and-state` (от `source` `ae0617e…`) — PR в `source`, без merge
- **Параллельно (каждая от `ae0617e…`, без merge):** `feat/3.1-capability-manifest-and-ids`, `feat/3.2-template-adapter-pilot`
- **Точный следующий шаг:** решение владельца по merge docs-PR; затем 3.1 и 3.2.

## Запреты
- `main` — не трогать. PR #54 — не трогать.
- `src/core/*` и `tests/golden/live-*.json` — zero diff без отдельного разрешения; `GOLDEN_UPDATE=1` запрещён.
- `HOME_BUDGET` не выше 1 700 000 байт, в том числе через переменные среды; проверки не ослаблять.
- Код, коммит, push, PR, merge и публикация — только по явной команде владельца на этот объём. Merge — методом merge commit. Ветки не удалять.

## Stage 3.1 — Capability Manifest (ветка `feat/3.1-capability-manifest-and-ids`, 2026-12-19 UTC)
- Код: `src/catalogue/capabilities/manifest.ts` (схема, генератор `buildCapabilityManifest`, валидатор `validateTemplateCapabilities`, сквозная проверка `verifyCapabilities`); тест `tests/capability-manifest.test.ts` (9 тестов, все 301 видимый шаблон). `src/core/*` и `tests/golden/*` — 0 diff.
- Статусы: none → declared → implemented → verified. verified = правка через `setText`/props реально дошла до экспорта HTML (формы — до HTML и PHP).
- Движки: core 190, wb-field 68, legacy-theme 29 (в т.ч. 10 статичных main-port), kit 14.
- Итог: texts verified 291 / none 10 (10 main-port); photos verified 254 / none 47; theme verified 301; forms verified 284 / none 14 / declared 3 (botanical-alchemy, orbit-pulse-explorer, priboy-restaurant: форма объявлена, но `<form>` не выводится — честный пробел с предупреждением).
- Пробелы каталога: версии шаблонов и миграции — Stage 3.3; версия серверного ядра — Stage 5.
- `CAPABILITY_MANIFEST_OUT=<file> npx vitest run tests/capability-manifest.test.ts` — выгрузка JSON.

## Stage 3.2 — TemplateAdapter pilot (ветка `feat/3.2-template-adapter-pilot`, 2026-12-19 UTC)
- Пилот: `chroma-live` (main-port, legacy-theme). Адаптер `src/catalogue/main-port/adapter.ts` (~90 строк, общий для всех main-port): Kit-манифест `kit.json` + универсальный `KIT_DOM_BRIDGE`; подключение — 3 строки в `runtime.ts` шаблона и необязательный параметр в `makeMainPortRenderer`.
- `kit.json` строит `node scripts/build-kit-manifest.mjs <id> --stable-only --write` (скрипт научен main-port): 108 текстов только со стабильными ключами (81 `data-i18n` + 27 `sel:`), 5 фото-слотов статичной разметки, 10 цветовых переменных, 5 разделов (home/schedule/speakers/venue/tickets — скрытие по стабильному `data-route`).
- Ноль diff: мост и скрипты выводятся только в редакторе или после правок; экспорт нетронутого шаблона HTML/PHP/Next побайтно = `ae0617e` (дайджесты закреплены в `tests/main-port-adapter.test.ts`). `src/core/*` и `tests/golden/*` — 0 diff.
- Не входит (честные пробелы): формы (нужна `site.forms` → меняется `tests/golden/source-ahead.json` → отдельный PR с одобрением golden); фото, которые подставляет скрипт страницы (карточки спикеров); тексты, генерируемые из JS-данных (расписание).

## Stage 3.2a, пакет 1 — nova-pulse-landing + valmont-palace (ветка `feat/3.2a-adapter-nova-valmont`, 2026-12-19 UTC)
- Подключены к TemplateAdapter по паттерну пилота: `kit.json` (`--stable-only`, 0 `txt:`) + 3 строки в `runtime.ts`.
- nova-pulse-landing: 92 текста (84 `data-i18n` + 8 `sel:`), 1 фото-слот (hero-visual), 5 разделов, 8 цветов.
- valmont-palace: 80 текстов (73 `data-i18n` + 7 `sel:`), 0 фото-слотов (все 4 фото статичной разметки повторно используют JS-карточки номеров → Stage 3.2c), 7 разделов, 7 цветов.
- Общий адаптер: скрытие разделов покрывает все соглашения main-port (`#view-<id>`, `data-view`, `data-route`, `data-route="#/<id>"`, `data-route-link`); генератор знает переключатели языка новых шаблонов.
- Тесты: общий набор `tests/helpers/main-port-adapter.ts` (6 проверок на шаблон), таблица пакета — `tests/main-port-adapter.test.ts` (3 шаблона); `capability-manifest.test.ts` сам подтверждает каждый main-port с адаптером. Экспорт без правок HTML/PHP/Next побайтно = source 53a8ef0. `src/core/*`, `tests/golden/*` — 0 diff.
- Синхронизация с пакетом 2: общий адаптер зеркалирует `lang` корня страницы в `<html lang>` (только вместе с мостом) и скрывает `#<prefix>-view-<id>`; общие файлы обоих пакетов побайтно одинаковы — при слиянии конфликт возможен только в STATE.md.

## Stage 3.2a, пакет 2 — prism-flow + forma-atelier (ветка `feat/3.2a-adapter-prism-forma`, 2026-12-19 UTC)
- Подключены к TemplateAdapter по паттерну пилота: `kit.json` (`--stable-only`, 0 `txt:`) + 3 строки в `runtime.ts`.
- prism-flow: 50 текстов (47 `data-i18n` + 3 `sel:`), 0 фото-слотов (единственное фото hero-canvas подставляет и скрипт страницы → Stage 3.2c), 5 разделов, 9 цветов.
- forma-atelier: 18 текстов (15 `data-i18n` + 3 `sel:`), 0 фото, 5 разделов, 0 цветовых переменных (oklch; глобальная тема работает). Страница почти целиком рисуется скриптом из данных — полное редактирование только через ключи данных (Stage 3.2c). Предупреждение в манифесте возможностей.
- Найдено и исправлено в общем адаптере: prism/forma переключают язык на своём корне, а не на `<html>`; без зеркала `lang` мост показывал бы EN-текст владельца на RU-странице (мутационный тест это ловит). Зеркало выводится только вместе с мостом — экспорт без правок не меняется. Скрытие разделов покрывает и `#<prefix>-view-<id>`.
- Общие файлы (адаптер, генератор, `tests/helpers/main-port-adapter.ts`, `capability-manifest.test.ts`) побайтно совпадают с пакетом 1; таблица пакета — `tests/main-port-adapter-prism-forma.test.ts`. Экспорт без правок HTML/PHP/Next = source 53a8ef0. `src/core/*`, `tests/golden/*` — 0 diff.

## Stage 3.2c — data keys: общий механизм + пилот aura-skyline (ветка `feat/3.2c-data-keys-pilot`, 2026-12-19 UTC)
- **Механизм** `src/catalogue/main-port/data-keys.ts` (без импортов, общий для всех main-port): находит литералы данных в инлайн-скриптах (`const|let|var NAME = {…}|[…]|"…"`, литерал должен заканчивать оператор) и `<script type="application/json" id>`; терпимый парсер JSON и JS-литералов (одинарные кавычки, ключи без кавычек, комментарии, висячие запятые; выражения — непрозрачные узлы).
- **Ключ** — путь в данных: `data:<блок><JSON Pointer RFC 6901>` (`data:DICT/catalog`, `data:CONFIG/items/0/name`, `data:FALLBACK`, `data:T/{lang}/nav.catalog`). Язык по форме данных: пара `["EN","RU"]`, объект `{en,ru}`, таблица `{en:{…},ru:{…}}` (сегмент `{lang}`), нейтральная строка (одно значение для обоих языков, EN-правка главнее).
- **Подмена** — только байты адресованного строкового токена, значение = JSON-строка с `\u003c`, `\u003e`, `\u2028/9` (кавычки, переносы, `\`, `</script>` не ломают скрипт). Без правок страница побайтно та же. Фото — только безопасные URL (`/`, относительные, `http(s)`, `data:image/*`).
- **Адаптер** (`adapter.ts`): правки `data:` из `kit.t` / `kit.photos` применяются к странице в `mainPortEdits`; мосту DOM они не передаются. Генератор: `node scripts/build-kit-manifest.mjs <id> --stable-only --data-keys --write` — обходит все разделы `[data-page]` в EN и RU, оставляет только реально отрисованные единицы, печатает покрытие JS-текстов главной.
- **Совместимость (тест на всех 11 main-port):** все EN/RU-единицы и фото в данных правятся со спецсимволами, скрипты компилируются. Формы данных: aura/solaris — пары (149), lumin/medcore/solis — пары в JSON-скрипте (171/170/190), valmont — объекты+таблица (16+57) и фото номеров `ROOMS/*/img`, prism — объекты+таблица (34+55) и `ASSETS/*`, forma — объекты+таблица (24+15) и `products/*/image`.
- **Пилот aura-skyline:** `kit.json` — 98 текстов (91 пара + 7 нейтральных: бренд и 6 локаций), 1 фото (`data:FALLBACK` — единственное фото страницы), 5 разделов, 6 цветов. Главная: 63 JS-текста, 59 — из ключей данных, 4 — числа, которые формирует код (`L84`, `L76`, `L68`, `$38,400 / mo`). Манифест 3.1: engine kit, texts 98 verified, photos 1 verified. Экспорт без правок HTML/PHP/Next = source `edebddf` (дайджесты в `tests/main-port-data-keys-aura.test.ts`). `src/core/*`, `tests/golden/*`, `HOME_BUDGET` — 0 diff.
- **Не входит (следующие PR):** раскат на solaris-riviera, lumin-dental, medcore-tech, solis-med, valmont/prism/forma; у шаблонов, которые вставляют строки данных через `innerHTML` без экранирования, перед раскатом проверить и при необходимости экранировать текст владельца.
- **Проверки локально:** `npm run check` — typecheck и lint чистые (1 старое предупреждение в `TemplatePreview.tsx`), vitest 91 файл / 2522 passed / 6 skipped; `npm run build` — OK; `lazy-photos-smoke chromium` — главная 1.60 MB при `HOME_BUDGET` 1 700 000.
- **Мутационная проверка (9 мутаций, все пойманы):** подмена не применяется (17 падений), нет экранирования `<` (2), перепутан язык пары (6), `{lang}` всегда en (8), сырой `JSON.stringify` (14), адаптер не применяет `data:` (5), мост всегда выводится — zero-diff (1), `data:`-ключи уходят в мост (1), фото без проверки URL (1).
- **Блок эстафеты:** Claude Code (облачная сессия), 2026-12-19; ветка `feat/3.2c-data-keys-pilot` от `source` `edebddf`; PR в `source` без merge. Следующий шаг — решение владельца по merge, затем серийный раскат data keys (solaris-riviera → медицинская тройка → valmont/prism/forma).
## 2.6+ — Worker биллинга: доработки перед выпуском (ветка `fix/2.6-billing-worker-hardening`, 2026-12-19 UTC)
- Решение владельца №6: `Authorization` RevenueCat сравнивается за постоянное время (SHA-256 обеих сторон + XOR, `sameSecret`); событие из незнакомого стора (Stripe, Amazon, promotional) → `204` и только запись в `billing_events`, без проекции подписки; `GET /version` → `{worker:"billing", sha}` из `BUILD_SHA` (деплой: `wrangler deploy --var BUILD_SHA:<commit>`), иначе `"unknown"`.
- Тесты: `workers/billing/check-webhook-guards.mjs` +4 (13/13 локально); мутации 3/3 пойманы. Других сравнений секретов через `===` в Worker нет.
- Осталось (вне репозитория, владелец): задеплоить Worker с `BUILD_SHA` и сверить `GET /version` живого Worker с SHA в GitHub.
## 3.4 — контракт TemplateAdapter (HANDOVER §10) (ветка `feat/3.4-template-adapter-contract`, 2026-12-19 UTC)
- `src/catalogue/capabilities/template-adapter.ts` — тонкий фасад над манифестом 3.1 и операциями ядра, без правок `src/core/*`: `getCapabilities`, `listEditableFields` (id поля `<sectionId>|<path>`, `theme|colors.<token>`), `applyEdit` (setText / src фото / `#rrggbb`; неизвестный id, небезопасный URL и не-hex цвет → ошибка), `getRoutes` (пути по локалям), `getFormEndpoints` (HTML — https-эндпоинт владельца или `null` = mailto; PHP `/api/form.php`; Next `/api/lead`), `verifyExportParity` (файлы всех маршрутов во всех экспортах + правка текста доходит до каждого формата).
- `manifest.ts`: только `export` у пяти внутренних функций (поведение не меняется).
- Тест `tests/template-adapter-contract.test.ts` (6 тестов, все 301 видимый шаблон): паритет зелёный у всех; правка не проверяется ровно там, где манифест показывает 0 текстов (на `source`: aura-skyline, solaris-riviera, lumin-dental, medcore-tech, solis-med — закрываются раскатом data keys, PR #75 и следующие). Мутации 4/4 пойманы.

## Merge 2026-12-19 (разрешение владельца самому принимать решения и мержить зелёные PR в `source`)
- PR #75 (3.2c) → `6be790e`, post-merge Run #286 — 19/19. PR #76 (2.6+) → `8d4565a`, Run #288 — 19/19. PR #77 (3.4) → `7bdddb9`, Run #290 — **build упал**: тест контракта перебирал 301 шаблон в одном `it` и вышел за 20 с на push-раннере (21,9 с).
- PR #77: `PR release-smoke · chromium` один раз упал на `checks/sprint-smoke.mjs:26` (поле «Delivery window» SPRINT читается без ожидания — флейк проверки `main`, не связан с изменением); перезапуск упавшего job — 6/6.
- Исправление: `fix/3.4-contract-test-per-template` — по тесту на шаблон (`it.each`, 906 тестов), проверки те же; мутация «правка текста не применяется» → 594 падения.

## Stage 3.2d — data keys: solaris-riviera (ветка `feat/3.2d-data-keys-solaris`, 2026-12-19 UTC)
- `kit.json` (`build-kit-manifest.mjs solaris-riviera --stable-only --data-keys --write`): 89 текстов (82 пары + 7 нейтральных: бренд и 6 локаций), 1 фото (`data:FALLBACK`), 5 разделов, 6 цветов; 3 строки в `runtime.ts`.
- Главная: 50/50 JS-текстов из ключей данных (у solaris нет чисел, собранных кодом).
- Тест пилота обобщён: `tests/helpers/data-keys-suite.ts` (7 проверок на шаблон) + таблица `tests/main-port-data-keys-estates.test.ts` (aura-skyline, solaris-riviera). Экспорт solaris без правок HTML/PHP/Next = source `edebddf`.
- Merge: PR #79 → `300ee77` (разрешение владельца).

## Stage 3.2e — data keys: медицинская тройка (ветка `feat/3.2e-data-keys-medical`, 2026-12-19 UTC)
- `kit.json` (генератор `--stable-only --data-keys --write`): lumin-dental 106 текстов, medcore-tech 98, solis-med 131; фото `data:images/{hero,service1,service2,space}/src` (у solis нет `service1`); разделы lumin home/treatments/calculator/booking, medcore home/catalog/specs/quote, solis home/diagnostics/checkups/doctors/booking; 9 цветов `--m-*`. По 3 строки в `runtime.ts`.
- Механизм: пара `["X","X"]` (одинаковые EN/RU) теперь пара, а не две нейтральные строки; у фото-слота `…/src` соседние варианты (`small`, `large`, `mobile`, `webp`…) меняются вместе с ним — иначе на телефоне остаётся старое фото из `srcset`.
- Генератор: разделы открываются и по `[data-route]` / `a[href^="#/"]`; язык страницы задаётся `?lang=` (медицинские шаблоны читают язык из URL).
- Главная: lumin 97/97 (+1 единица после правки — текст с инлайн-разметкой), medcore 90/91 (`TECHNICAL STUDIO` — литерал в коде), solis 103/103. Экспорт без правок HTML/PHP/Next = source `edebddf` (дайджесты в `tests/main-port-data-keys-medical.test.ts`).
- Тест манифеста «сломанная правка понижается до declared»: статических main-port копий больше нет (все 11 с адаптером), фикстура — любой шаблон без фото-слотов; проверки те же.
- **Найден старый дефект (вне объёма, меняет golden):** медицинская тройка игнорирует `<html lang>` — RU-страница экспорта показывает EN (aura корректна). Исправление — отдельным PR после согласования списка golden-файлов.
- Проверки: vitest 93 файла / 3457 passed / 6 skipped, typecheck/lint чистые (1 старое предупреждение), build OK, lazy-photos-smoke chromium — главная 1.60 MB.
- Merge: PR #80 → `de25c23`, post-merge Run #296 — 19/19.

## Stage 3.2f — data keys: valmont / prism / forma + безопасность приёмников (ветка `feat/3.2f-data-keys-hybrid`, 2026-12-19 UTC)
- **Гибридные шаблоны** (мост `data-i18n`/`sel:` из 3.2a/b + JS-данные): valmont-palace 19 data-текстов + 80 моста, 6 фото номеров `ROOMS/*/img`; prism-flow 36 + 50, фото `ASSETS/{media,ai,publish}`; forma-atelier 17 + 18, без data-фото. Экспорт без правок = закреплённые дайджесты 3.2a/b (не изменились).
- **Псевдонимы:** запись словаря с тем же ключом, что и ключ моста (`I18N/{lang}/X` ↔ `data-i18n="X"`, те же тексты), не дублируется в редакторе — ключ моста получает `data` и правит словарь тоже (valmont 53, prism 40, forma 15). Совпадения только по значению (кнопка «Book» карточек, вкладки «Suites/Chalet», теги модулей) — отдельные data-единицы: мост до них не доставал.
- **Проба приёмников (генератор):** каждой единице подставляется маркер `⟦i⟧"<u>i</u>&amp;`, все разделы отрисовываются в EN и RU. Литерально виден → `textContent` (как есть); съеден HTML-парсером → `esc: "html"` (адаптер экранирует `& < > " '`); оба / не виден → `esc: "plain"` (типографские кавычки, ‹ › ＆). **Найдена и закрыта уязвимость в уже смерженных шаблонах:** правка с разметкой внедрялась в страницу (aura `South`, solaris `min`/`seaAccess`, бренд lumin/medcore/solis, solis `Open until 21:00` и др.); мутация «адаптер не экранирует» → падают все 5 шаблонов.
- **Проба фото:** слот остаётся, только если маркер-URL доходит до `<img>` и значение используется как URL целиком: prism `ASSETS.hero` — лишь копия статичного героя (не слот), forma склеивает `'assets/' + p.image` (URL владельца сломался бы — не слот).
- Сьют: `bridge`, `photoLeft`, `ruStart: 'button'`, проверки «безопасно в любом приёмнике на всех разделах» и «псевдоним правит словарь». Тест `main-port-data-keys-hybrid.test.ts`; тесты адаптера 3.2a/b проверяют только ключи моста. Мутации: без экранирования (5 падений), без `esc` в kit valmont (2), псевдоним игнорируется (3).
- **Найден старый дефект (вне объёма, меняет golden):** RU-страница экспорта стартует на EN у valmont, prism, forma, chroma-live и медицинской тройки (язык из localStorage / `?lang`, `<html lang>` игнорируется); aura/solaris и nova (`?lang`) корректны.
- Проверки: vitest 94 файла / 3495 passed / 6 skipped, typecheck/lint чистые (1 старое предупреждение), build OK, lazy-photos-smoke chromium — главная 1.60 MB. `src/core/*`, `tests/golden/*`, `HOME_BUDGET` — 0 diff.
- Merge: PR #81 → `b761158`, post-merge Run #298 — 19/19.

## Stage 3.2g — RU-страница main-port стартует на русском (ветка `fix/3.2g-main-port-start-lang`, 2026-12-19 UTC)
- Дефект (найден в 3.2e/3.2f): экспорт — одна страница `index.html` на языке сайта по умолчанию; у chroma-live, forma, lumin, medcore, nova, prism, solis, valmont скрипт брал стартовый язык из localStorage (иногда `?lang`), не из `<html lang>` → сайт с русским по умолчанию открывался на английском (aura/solaris/soiree — корректны).
- Исправление `src/catalogue/main-port/render.ts`: `MAIN_PORT_START_LANG` — точное выражение чтения языка в копии страницы; на RU-странице оно заменяется на `'ru'` ровно один раз (`mainPortBodyFor`). `?lang=` по-прежнему главнее, где скрипт его читает; переключение во время визита как раньше. EN-страницы (`en/index.html`, `content/pages/en.html`) — байт-в-байт прежние. `site.html` шаблонов не менялись.
- Тесты: `tests/main-port-start-lang.test.ts` — все 11 шаблонов, открытие без `?lang` как у посетителя: RU → `lang=ru` и кириллица преобладает, EN → английский; RU и после сохранённого ранее выбора EN; точность подстановки. Закреплённые дайджесты экспорта 3.2a–3.2f **не менялись**: `tests/helpers/start-lang.ts` возвращает подстановку обратно в каждом файле, и старый дайджест совпадает — подстановка единственное изменение (HTML и PHP; Next.js проверяется на настоящей сборке: `index.html` с подстановкой, `en.html` без). Обход `ruStart` из 3.2f удалён. Мутация «без подстановки» → 30 падений.
- Проверки: vitest 95 файлов / 3515 passed / 6 skipped, typecheck/lint чистые (1 старое предупреждение), build OK, lazy-photos-smoke chromium — 1.60 MB. `src/core/*`, `tests/golden/*`, `HOME_BUDGET` — 0 diff.
- Merge: PR #82 → `b969493`, post-merge Run #300 — 19/19.

## Stage 3.3 — версии и миграции шаблонов (ветка `feat/3.3-template-versions`, 2026-12-19 UTC; разрешение владельца на `src/core`)
- `src/core/schema.ts`: `meta.templateVersion` (целое ≥ 1, необязательное; нет = версия 1). `src/core/templates/build.ts`: `TemplateInfo.version`, `migrations` (`TemplateMigration {to, note, migrate}`). Новый `src/core/templates/migrate.ts`: `migrateTemplateSite` — шаги на копии; откат, если результат не проходит схему, теряет id секции или любой текст владельца, или шаг падает; сайт новее шаблона и неизвестный шаблон — без изменений (без даунгрейда); `withTemplateVersion` — шаблон версии > 1 штампует версию в новые сайты (каталог регистрируется через него); `upgradeParsedSite` — для импорта.
- Подключено: открытие проекта (`store.ts openProject`: Undo возвращает сайт как был сохранён, тост о версии/правках), дублирование, импорт записи/переноса (`project-record.ts`, `project-transfer.ts`). Манифест 3.1: `templateVersion`/`migrations` вместо `null`, проверка «одна миграция на шаг», пробел каталога 3.3 снят.
- Все шаблоны сейчас версии 1 → собранные сайты и HTML/PHP-экспорты без изменений. **Next.js-экспорт поставляет `lib/core/schema.ts`** → меняется ровно этот файл в Next-экспорте каждого шаблона: `tests/golden/live-export.json` (защищённый) — 262 значения `next.sha256`; доказательство: со старым `schema.ts` все дайджесты совпадают с эталоном. Владелец подтвердил точечное обновление: 262 из 262 Next-дайджестов со старым `schema.ts` совпали с эталоном, затем записаны новые значения — изменены только 262 строки `next.sha256` (html/php/php-update не тронуты), без `GOLDEN_UPDATE`.
- Тесты `tests/template-migrations.test.ts` (12): каталог, манифест, схема, пошаговая миграция с правками владельца, current/newer/unknown, 4 вида отката, битая цепочка, штамп версии, открытие/импорт. Мутации 6/6. Закреплённые дайджесты main-port (не golden) держатся с вычетом двух строк схемы.
- Проверки: vitest 96 файлов / 3527 passed / 6 skipped, typecheck/lint чистые (1 старое предупреждение), build OK, lazy-photos-smoke chromium — 1.60 MB.
- Merge: PR #83 → `e2d3490`, PR Run #301 — 6/6, post-merge Run #302 — 19/19.

## Forms — botanical-alchemy: заказ из корзины уходит владельцу (ветка `feat/forms-ahead-templates`, 2026-12-19 UTC; разрешение владельца на `source-ahead.json`)
- Было (манифест 3.1, статус `declared`): форма в `site.forms` есть, но кнопка «CONFIRM DISPATCH» корзины только открывала оверлей — заказ никуда не уходил.
- `site.html` (и копия `public/botanical-alchemy/index.html`): поле адреса и кнопка обёрнуты в `<form id="checkout-form" data-lead-slot>`, добавлены обязательные «имя» и «email» (autocomplete, maxlength, aria-label). `confirmDispatch(form)`: пустая корзина → тост; иначе поля `type/name/email/address/payment/items/total` (+ промокод) → `window.siteLead`; оверлей «заказ принят» — только после успешной отправки, ошибка → тост «NOT SENT», кнопка заблокирована на время отправки. Без Lead-привязки (превью студии) — прежний демо-поток.
- `render.ts`/`runtime.ts`: форма `botanical-order` (Lead contract v1: атрибуты + скрытые поля вместо `data-lead-slot`, `lead-client.js` встраивается). Селекторы kit (`nth-of-type` по div/p) обёрткой не сдвигаются.
- Тест: кейс в `tests/lead-contract-4a.test.ts` — PHP-экспорт с /admin, Chromium: посетитель открывает корзину, заполняет форму, отправляет; в CSV /admin ровно один лид `botanical-order` с именем, email, адресом и всеми тремя позициями; превью без `data-lead`, PHP с CSRF. Мутация «не вызывать siteLead» → тест падает. Манифест: `declared` — только `orbit-pulse-explorer`, `priboy-restaurant`.
- Эталон `tests/golden/source-ahead.json`: изменены ровно 2 строки botanical-alchemy (`siteEn` и `/`), записаны точечно (без `GOLDEN_UPDATE`); остальные 32 шаблона — без изменений. `src/core/*`, `tests/golden/live-*.json`, `HOME_BUDGET` — 0 diff.
- Проверки: vitest 96 файлов / 3529 passed / 6 skipped, typecheck чистый, build OK, lazy-photos-smoke chromium — 1.60 MB.
- Merge: PR #84 → `95ad0a1`, PR Run #303 — 6/6, post-merge Run #304 — 19/19.
- Осталось `declared` (нужно разрешение на защищённые эталоны): orbit-pulse-explorer — форма `contact` есть, на странице нет ни одной `<form>`; priboy-restaurant — `contact` есть, на странице 3 демо-формы (`#quickBook`, подписка, `#bookForm`), не привязанные к лидам. Оба закреплены в `tests/golden/live-export.json`, `live-html.json`, `live-catalogue.json`.

## Forms — orbit-pulse-explorer и priboy-restaurant (ветка `feat/forms-orbit-priboy`, 2026-12-19 UTC; разрешение владельца на точечное обновление их записей в `live-*.json`)
- **orbit-pulse-explorer:** в паспорте узла — форма «Запросить данные по узлу» (`node-request`: имя, email, сообщение; узел и координаты добавляются сами). Lead contract v1: атрибуты и скрытые поля в `render.js`, клиент через `core.lead.withClient` (и в Next-экспорте `next-export.js`). Превью студии: статус «Предпросмотр: на опубликованном сайте запрос придёт владельцу». Вместо стандартной `contact` (не выводилась) в `site.forms` — `node-request`; `template.lead = node-request`.
- **priboy-restaurant:** окно брони `#bookForm` → форма `booking` (имя, телефон, дата ISO, время, гостей, пожелания); подписка в футере → `subscribe` (email). Сводка «заявка принята» — только после успешной отправки; ошибка — текст в подсказке, кнопка заблокирована на время отправки. Демо-тексты по умолчанию заменены честными (EN/RU): «Подтвердим бронь звонком по указанному телефону», «Заявка на бронь принята», «Мы перезвоним, чтобы подтвердить стол». Быстрая бронь (`#quickBook`) по-прежнему открывает окно брони. `template.lead = booking`.
- Тесты: 3 сквозных кейса в `tests/lead-contract-4a.test.ts` (PHP-экспорт + /admin, Chromium; ровно один лид каждой формы в CSV) + статические проверки (превью без `data-lead`, PHP с CSRF, без демо-формулировок). Мутации «не вызывать siteLead» — 3/3 пойманы. Манифест: `declared` — пусто.
- Эталоны: `tests/golden/live-export.json` (8 значений sha256: html/php/next/php-update × 2 шаблона, число файлов не изменилось), `live-html.json` (8 документов), `live-catalogue.json` (2 sha256). Значения посчитаны кодом самих тестов в отдельный файл, перенесены только записи этих двух шаблонов; для всех остальных шаблонов пересчёт совпал с эталоном байт-в-байт. `GOLDEN_UPDATE` не запускался, `src/core/*`, `source-ahead.json`, `HOME_BUDGET` — 0 diff.
- Проверки: vitest 96 файлов / 3538 passed / 6 skipped, typecheck чистый, build OK, lazy-photos-smoke chromium — 1.60 MB.
- Не входит (вне форм): кнопка сертификата priboy по-прежнему демо («Демо: оплата не проводится»); в уже сохранённых проектах priboy остаются старые тексты окна брони, пока владелец их не поправит.
- Merge: PR #85 → `b010a03`, PR Run #305 — 6/6, post-merge Run #306 — 19/19.

## Forms — main-port: общая привязка Lead contract + valmont-palace (ветка `feat/forms-demo-honest`, 2026-12-19 UTC; разрешение владельца на `source-ahead.json`)
- Аудит «демо» на опубликованных сайтах: soiree-atelier уже честный (ответ «Демонстрация» только в превью студии, на экспорте форма уходит в /admin). Найдена большая дыра: у 10 копий main-port `site.forms = []` и формы не привязаны — на опубликованном сайте заявки не уходят (valmont, aura-skyline, solaris-riviera, lumin/medcore/solis, chroma-live, nova-pulse, prism-flow, forma-atelier). Закрывается по частям, этот PR — первая.
- Новый `src/catalogue/main-port/forms.ts`: `MAIN_PORT_FORMS` (какая `<form>` страницы → какая форма `site.forms`), `mainPortForms` (site.forms шаблона), `bindMainPortForms` (на экспорте к открывающему тегу добавляются атрибуты и скрытые поля `ctx.lead`, перед разметкой — `lead-client.js`; в превью ничего не меняется). `render.ts`: привязка после правок адаптера; `buildMainPortSite`: `forms: mainPortForms(id, L)`; `index.ts`: `TemplateInfo.lead` — первая форма.
- **valmont-palace:** скрипт страницы уже умел `siteLead` (без привязки писал «Demo: no information was sent»). Формы: `valmont-booking` (выбор, имя, email + заезд, ночей, ночей в подарок, гостей из панели бронирования) и `valmont-newsletter` (email).
- Тесты: 2 сквозных кейса в `tests/lead-contract-4a.test.ts` (PHP + /admin, Chromium), мутация «без привязки» → 4 падения. Закреплённые дайджесты экспорта valmont (3.2a/3.2f) не менялись: `tests/helpers/port-forms.ts` (`withoutPortForms`) проверяет их на том же сайте без новых форм — совпадение байт-в-байт доказывает, что формы единственное изменение.
- Эталон `source-ahead.json`: 1 строка (`siteEn` valmont-palace), точечно. `src/core/*`, `live-*.json`, `HOME_BUDGET` — 0 diff.
- Проверки: vitest 96 файлов / 3544 passed / 6 skipped, typecheck/lint чистые (1 старое предупреждение), build OK, lazy-photos-smoke chromium — 1.60 MB.
- Merge: PR #86 → `3089f10`, PR Run #307 — 6/6, post-merge Run #308 — 19/19.

## Forms — main-port: aura-skyline и solaris-riviera (ветка `feat/forms-main-port-estates`, 2026-12-19 UTC; разрешение владельца на `source-ahead.json`)
- Общий движок недвижимости: страница бронирования строится скриптом, заявка на просмотр сохранялась только в localStorage («Demo booking: requests are saved locally…» — видно на опубликованном сайте). Форма `aura-viewing` / `solaris-viewing` (код и название объекта, имя, email, дата, формат, согласие).
- `bindMainPortForms` добавляет привязку и к `<form>` в шаблонной строке скрипта (атрибуты и скрытые поля — в разметке формы, которую строит скрипт). В `site.html` обоих: ветка `siteLead` в обработчике отправки (подтверждение «Заявка на просмотр отправлена», ошибка — текст в блоке подтверждения, кнопка заблокирована на время отправки); без привязки (превью) — прежний локальный поток. Подпись о локальном демо помечена `data-local-note` и скрывается на привязанной форме (`render.ts`, общее правило).
- Тесты: 2 сквозных кейса PHP + /admin (Chromium), в них же — подпись о демо не видна. Мутации: без ветки `siteLead` и без правила скрытия — обе пойманы. Закреплённые дайджесты экспорта (3.2c) не менялись: `undoPortFormScript` убирает живую ветку и маркер перед хешированием (и проверяет, что они есть только у этих двух шаблонов).
- Эталон `source-ahead.json`: 2 строки (`siteEn` aura-skyline и solaris-riviera). `src/core/*`, `live-*.json`, `HOME_BUDGET` — 0 diff.
- Проверки: vitest 96 файлов / 3550 passed / 6 skipped, typecheck/lint чистые (1 старое предупреждение), build OK, lazy-photos-smoke chromium — 1.60 MB.
- Тексты живой ветки (отправлено/ошибка) пока встроены в код на EN/RU и не редактируются в студии — кнопка и остальные тексты страницы редактируются как раньше.
- Merge: PR #87 → `008c41f`, PR Run #309 — 6/6, post-merge Run #310 — 19/19.

## Forms — main-port: lumin-dental, medcore-tech, solis-med (ветка `feat/forms-main-port-medical`, 2026-12-19 UTC; разрешение владельца на `source-ahead.json`)
- Общий медицинский движок: формы записи и КП строит скрипт; тексты формы — демо («Confirm demo request», «Nothing was sent…», согласие «это локальная демонстрация»), отправки не было. Формы по маршрутам шаблона: lumin-dental и solis-med — `*-booking` (услуга, специалист, дата, время, примерная стоимость, имя, телефон, email, комментарий, согласие; страница и диалог), medcore-tech — `medcore-quote` (компания, имя, email, спецификация, сумма, согласие).
- `site.html` шаблонов **не менялся**. В `forms.ts` у формы появилось поле `live` — точные правки кода, которые применяются только к привязанной странице (экспорт): живые тексты формы и ветка `siteLead` в `submit()`. Каждая правка обязана совпасть ровно один раз, иначе рендер падает (тесты ловят расхождение кода). Превью, демо-страницы и экспорт без форм — байт-в-байт прежние.
- Живой текст подставляется, только пока текст — демо-значение шаблона: правка владельца всегда главнее (дефект первой версии найден тестом 3.2c «каждый текст главной редактируется» и исправлен). Баннер «ДЕМОНСТРАЦИОННЫЙ ШАБЛОН» и пометки о демо-врачах/ценах оставлены: содержимое шаблона вымышлено, пока владелец его не заменит.
- **Найден и исправлен нестабильный тест** (на чистом `source` тоже): 3.2c «home page: every script-rendered text…» у solis-med зависел от времени суток (вечером по UTC на главной меньше текстов). `tests/helpers/data-keys-suite.ts`: часы страницы в JSDOM зафиксированы (будний день, 09:00 UTC).
- Тесты: 3 сквозных кейса PHP + /admin (Chromium), в них же — демо-текст не виден на опубликованной форме. Мутация «без ветки siteLead» → 3 падения. Закреплённые дайджесты экспорта не менялись (`withoutPortForms`).
- Эталон `source-ahead.json`: 3 строки (`siteEn`). `src/core/*`, `live-*.json`, `HOME_BUDGET` — 0 diff.
- Проверки: vitest 96 файлов / 3559 passed / 6 skipped, typecheck/lint чистые (1 старое предупреждение), build OK, lazy-photos-smoke chromium — 1.60 MB.
- Merge: PR #88 → `c1c1a6f`, PR Run #311 — 6/6, post-merge Run #312 — 19/19.

## Forms — main-port: chroma-live, nova-pulse-landing, prism-flow, forma-atelier (ветка `feat/forms-main-port-rest`, 2026-12-19 UTC; разрешение владельца на `source-ahead.json`) — последняя часть
- **chroma-live:** подписка → `chroma-newsletter`.
- **nova-pulse-landing:** бриф → `nova-brief` (фокус проекта из чипов, имя, рабочий email, описание). Корзина «Launch Bag» («Complete Demo Order», «Demo order … No real charge made») на опубликованном сайте становится запросом пакета: состав и сумма переносятся в бриф, посетитель добавляет контакты и отправляет. Кнопка — «Request this package» / «Запросить пакет».
- **prism-flow:** заявка на демо продукта → `prism-demo` («demo» здесь — показ SaaS-продукта, формулировка формы честная; «Local demo confirmed. No information was sent» заменено). Стек модулей («Simulate Stack Activation») добавляется в эту заявку; кнопка — «Request this stack» / «Запросить этот стек».
- **forma-atelier:** оформление заказа без онлайн-оплаты → `forma-order` (имя, email, адрес, позиции с отделкой и количеством, сумма), контакт → `forma-contact`, подписка → `forma-newsletter`. Демо-тексты на опубликованном сайте заменены: «Demo checkout», «Complete the demo order», «Confirm demo order», «A complete local demonstration…», «Nothing is transmitted…», «No payment or data transmission. Demonstration only.», «Demonstration template · No real orders» (EN/RU).
- `forms.ts`: у `live`-правки появился режим `'all'` — демо-формулировки, которые владелец мог уже заменить (любое число вхождений, в том числе ноль); код по-прежнему обязан совпасть ровно один раз. Новый `lead-ids.ts` — id ведущих форм для `TemplateInfo.lead` отдельно от `forms.ts`, чтобы живые правки не попадали в основной бандл каталога (главная осталась 1.60 MB).
- Тесты: 8 сквозных кейсов PHP + /admin (Chromium) — в том числе корзины nova и prism и оформление заказа forma; на опубликованных формах нет демо-формулировок. Новый `tests/main-port-forms.test.ts`: `lead`/`site.forms` совпадают с картой, превью никогда не привязано, каждый экспорт (HTML/PHP/Next, EN/RU) привязывает каждую форму ровно один раз, разошедшаяся правка даёт видимую ошибку секции, а не «полуживую» страницу. Мутация «привязка без живых правок» → 18 падений.
- Итог серии: у всех 11 копий main-port формы на опубликованном сайте отправляют заявки в /admin (soiree-atelier — с 1F, остальные 10 — PR #86–#89).
- Эталон `source-ahead.json`: 4 строки (`siteEn`). `src/core/*`, `live-*.json`, `HOME_BUDGET` — 0 diff.
- Проверки: vitest 97 файлов / 3584 passed / 6 skipped, typecheck/lint чистые (1 старое предупреждение), build OK, lazy-photos-smoke chromium — 1.60 MB.
- Тексты живых веток (отправлено/ошибка) встроены в код EN/RU и в студии не редактируются; правка владельцем кнопок и подписей, заменяемых в режиме `'all'`, по-прежнему главнее.
- Merge: PR #89 → `deaa50e`, PR Run #313 — 6/6, post-merge Run #314 — 19/19.

## Stage 3.5 — Export Doctor: честные предупреждения о хостинге, /admin и email до скачивания (ветка `feat/3.5-export-hosting-warnings`, 2026-12-20 UTC) — закрывает Этап 3
- HANDOVER §3 п. 3 («честные предупреждения о хостингах/админке/email») и §10 (Export Doctor до скачивания; классы хостинга static-edge / single-process-disk / php-sqlite; не обещать живое редактирование там, где его нет).
- `src/catalogue/capabilities/export-doctor.ts`: `exportDoctor(site, target, {admin, badge})` — предупреждения по фактам конкретного сайта и формата, уровни critical / warn / info, EN/RU. `formFacts(site)` — один проход рендера HTML: какие формы — формы движка (`data-wb-form`, отправляет site.js), какие — Lead contract (`data-lead`), какие не показаны ни на одной странице, у каких будет пометка Free «Приём заявок — в тарифе Pro» (то же правило, что `withProFormNote`). Весь каталог — 1,3 с.
- Коды: HTML — `html.fake-success` (critical: нет endpoint и email → site.js покажет «спасибо» и ничего не отправит), `html.endpoint-insecure` (critical: endpoint не https), `html.lead-off` (форма покажет «Форма не подключена»), `html.mailto`, `html.endpoint` (куда уходит, хранение — забота сервиса), `html.pro-note`, `html.admin`, `html.webhook`; PHP — `php.no-admin` (заявки в data/, читать нечем; совет зависит от того, выключен /admin в проекте или тарифом), `php.mail` (PHP mail(), спам, статус в /admin), `php.silent`; Next.js — `next.server` (Node.js + постоянный диск; GitHub Pages / Vercel / Netlify теряют заявки), `next.mail` (транспорта почты нет — «Не доставлено»), `next.no-admin`, `next.prerendered` (шаблоны универсального адаптера: /admin не меняет тексты и SEO готовых страниц); общие — `forms.none`, `forms.unrendered`. Подсказки ведут на реальные места интерфейса (Данные → Формы заявок, SEO → Сайт → E-mail, Данные → Админка /admin, /admin → «Интеграции и аналитика»).
- Панель экспорта: предупреждения видны в карточке каждого формата до кнопки (не в свёрнутом паспорте). Перед скачиванием — одно подтверждение со всеми критическими пунктами и ошибками QA (раньше было только QA): сценарии `transfer-smoke` и `.main`-проверки закрывают ровно один диалог.
- Манифест возможностей (3.1): `delivery` по форматам (`storage`, `admin`, `email` — те же факты, что у доктора), `nextPages: react | prerendered` и предупреждение для «готовых страниц»; валидатор проверяет оба поля.
- Светлая тема: `text-amber-200/300`, `text-rose-200/300`, `text-red-200/300` тёмной палитры были почти невидимы на белом (касалось и прежних предупреждений редактора) → `#8a4b00` / `#a4153e` в `src/workspace/main-overrides.css` (WCAG AA).
- Граф загрузки редактора не меняется: доктор импортирует только модули, которые редактор и так грузит; список 28 шаблонов с готовыми Next-страницами — копия `UNIVERSAL_NEXT_IDS` (тест сверяет). Первая версия импортировала `universal-next.ts` → чанк Editor стал тянуть `universal-next` и оба `specs` при старте, и в CI шаг «Public example» `.main release-smoke` (только Chromium Playwright 1.56.1) дважды не дождался редактора после импорта проекта (Run #315), хотя локально (Chromium 1.63) проходил; ленивая загрузка тоже перестраивала общие чанки. Сейчас импорты чанка Editor и набор чанков сборки совпадают с `source` побайтно по составу.
- Экспортные архивы не меняются: `export-report.json`, README и файлы сайтов — побайтно прежние; `src/core/*`, `tests/golden/*` (включая `source-ahead.json`) — 0 diff, `HOME_BUDGET` не менялся.
- Тесты `tests/export-doctor.test.ts` (309): по каждому из 301 видимого шаблона каждое утверждение сверяется с реальным экспортом (тег формы в HTML: `action="#"` без `data-wb-mailto` ⇔ fake-success, `data-wb-mailto` ⇔ mailto, `wb-pro-note` в Free-экспорте ⇔ pro-note, `route.ts` с `content/pages` в Next-экспорте ⇔ prerendered, манифест = доктор); JSDOM-доказательство: site.js на такой форме показывает сообщение об успехе и не вызывает fetch; точечные случаи всех кодов, оба языка. Мутации 4/4 пойманы (fake→mailto — 37 падений, prerendered выключен — 30, пометка Pro — 298, php.no-admin — 1).
- Проверки: vitest 98 файлов / 3894 passed / 6 skipped, typecheck/lint чистые (1 старое предупреждение), build OK, `source-transfer-smoke chromium` PASS, `.main release-smoke chromium` PASS, `lazy-photos-smoke chromium` — главная 1.60 MB. Скриншоты панели (обычный и критический случай) проверены вручную.
- **Найдено, ждёт решения владельца:** HTML-экспорт формы движка без endpoint и без email показывает посетителю «спасибо», ничего не отправляя (`src/export/assets/site.js`, ветка `!action && !to`). Многие шаблоны «из коробки» без email компании попадают сюда — теперь доктор показывает это красным до скачивания. Исправление в самом site.js (например, как у Lead contract: «Форма не подключена» и неактивная кнопка) меняет `site.js` во всех HTML-экспортах → эталоны `live-export.json` / `live-html.json` — только с отдельного разрешения.
- Мелочь вне объёма: README PHP-экспорта без /admin пишет «Studio plan», а /admin открыт с Pro (`src/export/php.ts:171`; правка меняет PHP-эталоны).

### Этап 3 — итог по HANDOVER §3 п. 3
- Capability Manifest declared / implemented / verified (3.1) + delivery / nextPages (3.5) ✅
- Четыре пилота core, kit, wb-field, legacy-theme и тонкий TemplateAdapter (3.2, 3.4: паритет у всех 301) ✅
- Стабильные field/instance ID: все 11 main-port по стабильным ключам, data keys (3.2a–3.2f) ✅
- Версии и миграции (3.3) ✅
- Хостинг отдельно для HTML / PHP / Next Static / Next Dynamic и честные предупреждения о хостинге, /admin и email (3.1 + 3.5) ✅
- Формы опубликованных сайтов отправляют заявки, а не изображают отправку (PR #84–#89) ✅
- Вне Этапа 3: релиз `source → main` (§8 SQLite), подарочная карта priboy и миграция priboy v2 (нужно разрешение на `live-*.json`), Worker биллинга (деплой — владелец).
- Merge: PR #90 → `96d7007`, PR Run #316 — 6/6, post-merge Run #317 — 19/19.

## Stage 4.1 — Universal Business Data: данные компании переносятся в новый проект из другого шаблона (ветка `feat/4.1-business-data`, 2026-12-20 UTC)
- HANDOVER §3 п. 4 и §10: «название, логотип, контакты, палитра, адрес, часы, соцсети, общие данные и locales; безопасный перенос business core; только совместимый core».
- Аудит Этапа 4 (что уже было): режимы «Простой старт / Гибкое редактирование» (`workspace-mode.js`), Design Guardrails (`src/core/guardrails.ts`: новичку — исправления, профи — отчёт), резервные копии и откат (Настройки, авто каждые 5 мин и перед экспортом), мобильный редактор (canvas / structure / panel), предпросмотр устройств, мастер публикации и домена (`src/publish`), Export Doctor (3.5). Не было: переноса данных компании между шаблонами (4.1) и публикации в один клик (4.2).
- Решение: смена шаблона «на месте» не делается — запись проекта хранит шаблон + изменения, `restoreProjectState` запрещает чужой `templateId`. Перенос всегда создаёт **новый** проект; исходный не меняется (на Free — 2 проекта, при исчерпанном лимите мастер честно об этом пишет).
- `src/app/business-core.ts` (чистые функции, `structuredClone`): `transferBusinessCore(from, to, {palette, sourceDefault})` переносит только **изменённые владельцем** значения (сравнение с исходным шаблоном источника — каталог / «Пустой» / «С нуля»), демо-данные шаблона не переносятся: название (meta + организация), тип организации, контакты — вместе (непереданные поля очищаются, чтобы не осталось демо-телефона чужого шаблона), логотип с файлом (нет файла → в отчёте), бренд в шапке core, соцсети (sameAs), палитра — только по галочке и с `fixThemeContrast`, язык — только если он есть в новом шаблоне, доставка форм (email / endpoint) — по тому же id формы или один к одному, интеграции (GA / GTM / webhook), адрес сайта, бренд /admin и баннер cookies. Тексты, фото и страницы — от нового шаблона.
- `visibleBusinessFields(site)` — рендер страниц с проб-значениями: отчёт честно пишет, какие контакты новый шаблон показывает на страницах, а какие уйдут только в разметку для поисковиков (41 шаблон пишет контакты своими текстами).
- UI: в мастере выбора шаблона — «Данные компании: взять из проекта» + «перенести палитру»; после создания — баннер `role="status"` с отчётом EN/RU («Перенесено: …», «Не перенесено: … (причина)»). В SEO → Сайт — поле «Соцсети и профили компании» (только https://, javascript: и прочее отбрасывается с сообщением).
- **Часы работы не добавлены:** в схеме сайта (`src/core/*`) такого поля нет; добавление меняет core и эталоны → только с разрешения владельца.
- Тесты `tests/business-core.test.ts` (312): полный перенос и наличие значений в экспорте, демо «Пустого»/«С нуля», неизменённый проект → ничего, контакты вместе (демо-телефон цели очищается), палитра с контрастом, логотип с файлом и без, язык, несовпадение форм, отчёты EN/RU; по каждому видимому шаблону как цели: `parseSite` OK, страницы не меняются, `visible` ⇔ тело экспорта. Фикстуры фиксированы по id и проверены по экспорту, а не функцией под тестом. Мутации 4/4 пойманы (демо как данные — 2, демо-контакт оставлен — 1, `visible` пуст — 262, файл логотипа не скопирован — 1).
- Новый `scripts/business-data-smoke.mjs` (шаг CI в `transfer-smoke`, оба браузера): владелец заполняет название, e-mail и соцсети → создаёт проект из другого шаблона с переносом → отчёт, перенесённые значения, нет демо-контактов, исходный проект на месте, без ошибок страницы.
- Граф загрузки: набор чанков и импорты Editor/index совпадают с `source` (размеры +1,7 / +2,4 КБ). `src/core/*`, `tests/golden/*`, `HOME_BUDGET` — 0 diff.
- Проверки: vitest 99 файлов / 4206 passed / 6 skipped, typecheck/lint чистые (1 старое предупреждение), build OK, smoke chromium: business-data, source-transfer, clarity-clinic, learnify, trade-desk PASS, lazy-photos — главная 1.60 MB, `.main release-smoke` PASS.

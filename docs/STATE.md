# STATE — эстафетная палочка Codex ↔ Claude Code

> Живой GitHub (`git log`, PR, CI) главнее этого текста. При расхождении верь GitHub и обнови этот файл.
> Протокол работы — `AGENTS.md` / `CLAUDE.md`. Стратегия и правила владельца — `docs/HANDOVER.md` (его разделы 7 и 9 архивные).

**Обновлено:** 2026-12-20 UTC — Claude Code (облачная сессия)

**Статус:** Этапы 1 и 2 официально приняты владельцем по коду и CI (Run #266, 19/19). Этап 3 (Capability Manifest, стабильные ID, TemplateAdapter, честные предупреждения экспорта) закрыт — итог в разделе Stage 3.5; следующий по HANDOVER — Этап 4. ⛔ Релиз `source → main` заблокирован §8 (SQLite WAL-reset) — это блокер релиза, не Этапа 3.

## Живые SHA (проверено по GitHub API 2026-12-20)
- `source` = `214dbc79c771cf0da906d03d0a17b20bb93f731b` (merge PR #98)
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
- Merge: PR #91 → `59f13a1`, PR Run #318 — 6/6, post-merge Run #319 — 19/19.

## Stage 4.2 — статическая публикация в один клик на аккаунт пользователя: Netlify (ветка `feat/4.2-netlify-publish`, 2026-12-20 UTC)
- HANDOVER §3 п. 4 («статический one-click на аккаунте пользователя после проверки экспорта») и §10 («Static one-click через Cloudflare Pages/Netlify на аккаунте пользователя, scoped OAuth/token, без хранения паролей. Не обещать бесплатно навсегда»).
- `src/publish/netlify.ts`: `netlifyPublish(zip, token, {http, siteId})` — новый сайт в аккаунте пользователя (`POST /sites`) или обновление сайта проекта (`GET /sites/{id}`), загрузка ZIP (`POST /sites/{id}/deploys`, `application/zip`), ожидание `state: ready` (опрос, лимит 3 мин). Запросы идут через `platform.http`: в браузере — fetch, в Tauri/Capacitor — нативный HTTP. Ошибки — понятным текстом EN/RU по каждому коду (токен отклонён, нет доступа, сайт удалён, слишком большой архив, лимит запросов, нет связи, ошибка публикации, таймаут); удалённый сайт не подменяется молча новым — пользователь сам нажимает «Отвязать».
- **Токен:** личный токен Netlify (со сроком действия) вводится в поле пароля, живёт только в памяти панели, уходит только в заголовке `Authorization` на `api.netlify.com`, очищается после успешной публикации, не попадает ни в проект, ни в хранилище, ни в тексты ошибок. Пароль Netlify не нужен. Запоминается только ссылка на сайт проекта `{siteId, url, adminUrl}` (`netlify-<id>` в хранилище платформы; удаляется вместе с проектом и по «Отвязать»; сам сайт остаётся в аккаунте пользователя).
- **OAuth не подключён:** для него владелец должен зарегистрировать OAuth-приложение в Netlify (client id + redirect URI студии); без этого кнопка «Войти через Netlify» была бы нерабочей. Сейчас — токен.
- **После проверки экспорта:** публикация идёт через те же проверки, что скачивание ZIP (тариф и языки, Export Doctor, QA, валидация архива `verifyProjectExport`, сверка сохранённого проекта). Отличие: критические пункты Export Doctor (форма покажет «спасибо» и ничего не отправит, endpoint не https) **блокируют** живую публикацию (скачивание ZIP по-прежнему только спрашивает); ошибки QA — подтверждение. В Netlify уходит публичная часть HTML-экспорта в корне архива: без `README.md`, `export-report.json`, `package.json`, `.htaccess` (остальные файлы побайтно те же, `THIRD_PARTY_NOTICES.txt` на месте). Пометка Free и лимит языков — как в экспорте.
- **Cloudflare Pages:** из браузера в один клик не сделан — API Cloudflare не принимает запросы со страниц (нет CORS), загрузка Pages требует серверного посредника. В панели — честная подсказка: скачать HTML ZIP и загрузить в Cloudflare (Workers & Pages → Create → Pages → Upload assets); пошаговый мастер домена для Cloudflare Pages уже есть.
- Тексты: «Сайт принадлежит вам; условия и лимиты — по тарифу Netlify» — без обещаний бесплатного хостинга.
- Тесты `tests/netlify-publish.test.ts` (15): полный сценарий и обновление сайта проекта по запросам API, 8 кодов ошибок, таймаут, проверка токена и id сайта до запросов, токен не встречается в ошибках, состав архива сверен с реальным экспортом шаблона, ссылка на сайт без секретов и удаляется вместе с проектом, в хранилище из панели не пишется токен. Мутации 5/5 пойманы.
- Новый `scripts/netlify-publish-smoke.mjs` (шаг CI в `transfer-smoke`, оба браузера; API Netlify имитируется через перехват запросов): без e-mail компании публикация блокируется и ничего не отправляется → публикация, состав загруженного ZIP, токен только в `Authorization` → токена нет ни в localStorage, ни в sessionStorage, ни в IndexedDB, ни в Cache Storage → после перезагрузки сайт проекта помнится, «Обновить» не создаёт новый сайт → отозванный токен объясняется → «Отвязать».
- **Нужна проверка владельцем на настоящем аккаунте Netlify:** из песочницы `api.netlify.com` недоступен, поэтому живой запрос и CORS Netlify здесь не проверены (проверено поведение студии на имитации API).
- Граф загрузки: набор чанков и импорты Editor/index совпадают с `source`. `src/core/*`, `tests/golden/*`, `HOME_BUDGET` — 0 diff.
- Проверки: vitest 100 файлов / 4221 passed / 6 skipped, typecheck/lint чистые (1 старое предупреждение), build OK, smoke chromium: netlify-publish, business-data, source-transfer PASS, lazy-photos — главная 1.60 MB, `.main release-smoke` PASS.
- Merge: PR #92 → `7b25e90`, PR Run #320 — 6/6 (в том числе `netlify-publish-smoke` в WebKit), post-merge Run #321.

## Stage 4.3 — безопасное редактирование: проверка Beginner/Pro, Design Guardian, отмены, отката, предпросмотра и мобильного редактора (ветка `feat/4.3-editor-safety`, 2026-12-20 UTC)
- HANDOVER §3 п. 4 и §10: «Beginner защищён Design Guardian, Pro — дизайн-токены и SEO; режимы отдельно от ролей», «мобильный редактор, предпросмотр, история и откат».
- Что уже было и проверено: режимы «Простой старт» / «Гибкая настройка» — настройка редактора, а не тариф и не роль /admin (оба бесплатны на любом тарифе — `tests/billing.test.ts`, страница цен); Design Guardian (`applyGuardrails` в каждом `update`: в редакторе политика `safe` — предупреждения без потери контента, тесты `core.test.ts` «guardrails…» и регрессия F7/F8); дизайн-токены (цвета, скругление, ширина) — только в «Гибкой настройке», SEO — в обоих режимах; отмена/повтор; резервные копии (вручную, авто каждые 5 мин и перед экспортом/публикацией, перед откатом сохраняется текущее состояние); предпросмотр 390 / 768 / 1280 px с реальными брейкпоинтами; мобильный редактор (Структура / Холст / Настройки с панелями).
- Исправлено: подсказка переключателя «Гибкая настройка» обещала «Тарифы Pro и Studio», хотя режим бесплатен везде (так говорят toast `goFlexible`, мастер выбора режима, `billing.test.ts` и страница цен) → «Бесплатно на любом тарифе» / «Free on every plan».
- Новый `scripts/editor-safety-smoke.mjs` (шаг CI в `transfer-smoke`, оба браузера) — раньше браузерной проверки этих функций в CI не было: в «Простом старте» нет токенов, «Гибкая настройка» включается на Free без окна оплаты, подсказка не называет платный тариф; отмена и повтор; резервная копия → изменение → «Откатить» → состояние копии и запись `before-rollback`; ширина холста 390 / 768 / 1280; телефон 390 px: Структура, Холст (макет телефона), лист Настроек со всеми панелями, экспорт и публикация, без горизонтальной прокрутки. Smoke сначала упал на неверной подсказке, после исправления 3/3 PASS.
- `src/core/*`, `tests/golden/*`, `HOME_BUDGET` — 0 diff.
- Проверки: vitest 100 файлов / 4221 passed / 6 skipped, typecheck/lint чистые (1 старое предупреждение), build OK, `editor-safety-smoke chromium` PASS.

### Этап 4 — итог по HANDOVER §3 п. 4
- Universal Business Data и безопасный перенос ядра компании в новый проект (4.1) ✅ — **кроме часов работы**: поля нет в схеме `src/core`, нужно разрешение владельца.
- Beginner/Pro, Design Guardian, режимы отдельно от тарифов и ролей (4.3) ✅
- Export Doctor (3.5) ✅
- Мобильный редактор, предпросмотр, история и откат (4.3) ✅
- Статический one-click на аккаунте пользователя после проверки экспорта: Netlify (4.2) ✅ — нужна одна проверка владельцем на настоящем аккаунте Netlify; Cloudflare Pages — честная ручная загрузка ZIP (API без CORS); OAuth — после регистрации OAuth-приложения владельцем.
- Ждут решения владельца: часы работы (схема core), «спасибо» без отправки в `site.js` (эталоны HTML), «Studio plan» в README PHP (эталоны PHP), подарочная карта и миграция priboy v2 (`live-*.json`).
- Merge: PR #93 → `dbe9ae9`, PR Run #322 — 5/6 → после перезапуска упавшей задачи 6/6, post-merge Run #323 — 19/19. Упавший шаг — `source-transfer-smoke` (Chromium), «Export stopped.» после отказа хранилища (шаг до любых изменений этого PR); локально 6/6 и 3/3 при 6-кратном замедлении CPU, в истории CI этот шаг раньше не падал — разовый сбой раннера, наблюдать.

## Аудит Этапа 4 перед Этапом 5 (ветка `fix/4-polish`, 2026-12-20 UTC)
- Публикация Netlify: если сайт уже опубликован, а хранилище устройства не дало запомнить ссылку, раньше показывалась ошибка вместо успеха (пользователь мог опубликовать повторно и получить второй сайт). Теперь — «Сайт опубликован: …» и честная пометка, что ссылка не запомнена и следующая публикация создаст новый сайт. «Отвязать» при недоступном хранилище — понятное сообщение вместо необработанной ошибки.
- `netlify-publish-smoke`: новый шаг 6 — хранилище отказывает в записи ссылки, публикация отмечена успешной, ссылки на устройстве нет, ошибок страницы нет.
- Пути API Netlify сверены с официальной OpenAPI-спецификацией (`@netlify/open-api`, `swagger.json`): `POST /sites` (createSite), `GET /sites/{site_id}` (getSite), `POST /sites/{site_id}/deploys` (createSiteDeploy), `GET /sites/{site_id}/deploys/{deploy_id}` (getSiteDeploy), хост `api.netlify.com/api/v1`. Живой запрос и CORS по-прежнему проверяются только на настоящем аккаунте владельца.
- Проверено без изменений: перенос данных компании при исчерпанном лимите проектов не создаёт проект и не показывает отчёт; копия/импорт проекта получает новый id и не перезаписывает сайт Netlify исходного проекта; ссылка удаляется вместе с проектом.
- Merge: PR #94 → `3522c71`, PR Run #324 — 6/6.

## Этап 5 — аудит и план (ветка `docs/5-audit`, 2026-12-20 UTC)
HANDOVER §3 п. 5: «модульная админка (заявки/заказы, каталог/услуги, блог), email + retry или честная маркировка, флагманский Next Dynamic на проверенном хостинге, версионирование ядра, контроль целостности и совместимости патчей, резервная копия и откат, не затирать изменённые клиентом файлы»; §10: «CMS с 2–3 модулей, SMTP/Resend retry, антиспам/rate limit, security lifecycle: версия ядра, checksum, backup, проверка совместимости, rollback, не затирать локальные правки».

**Уже есть (проверено по коду и CI):**
- Модульная /admin (PHP `admin.php`, Next `admin-*.tsx`): профили `catalog` (заказы, каталог, рубрики), `blog`, по умолчанию (заявки, контент); тексты, SEO, интеграции (Telegram, webhook, Google), пользователи и роли, бэкапы, журнал изменений; роли отдельно от режимов редактора.
- Резервная копия и откат: автобэкап перед каждой записью в /admin, ручной бэкап и восстановление, SQLite WAL backup/restore с блокировкой (1D, `tests/php-sqlite-backup.test.ts`).
- Антиспам и лимиты: CSRF, honeypot, time trap, 10 заявок/час/IP; лимиты входа и установки (8–10 попыток / 15 мин).
- Почта — честная маркировка: статус уведомления по каждой заявке (Отправлено / Не доставлено / Не настроено), баннер и фильтр «Не доставлено» в /admin, CSV со статусом; Next.js без почтового транспорта честно пишет «Не доставлено»; Export Doctor предупреждает до скачивания (3.5). Повтор заявки клиентом без дубля (ключ повтора, Lead contract v1).
- Обновление PHP: отдельный ZIP обновления, `inc/preflight.php` (тот же проект, та же схема хранилища, активное хранилище, устаревшие сгенерированные файлы), `data/config.php` и данные не перезаписываются.
- Серверные проверки в CI (post-merge): PHP SQLite + обновление, PHP JSON + обновление, PHP SPRINT, Next.js SPRINT на настоящих серверах.

**Пробелы Этапа 5 (план, по одной ветке и PR на пункт):**
- 5.1 Повтор уведомлений: кнопка «Повторить отправку» для заявок «Не доставлено» в /admin (PHP: почта, Telegram, webhook; Next: Telegram, webhook) с лимитом и записью в журнал; почта для Next через Resend API (ключ только в переменной окружения сервера), без ключа — по-прежнему честное «Не доставлено».
- 5.2 Жизненный цикл обновлений PHP: `data/deployment.json` схемы 2 — версия серверного ядра и SHA-256 каждого сгенерированного файла; preflight находит файлы, изменённые клиентом (хэш на сервере ≠ хэш прошлой сборки), и несовместимую версию ядра; `inc/apply-update.php` — бэкап заменяемых файлов и базы, применение без перезаписи изменённых клиентом файлов (они в отчёте), проверка хэшей после применения, автоматический откат при ошибке; сценарий в `source-server-smoke`.
- 5.3 Флагманский Next Dynamic: один флагман (класс single-process-disk), сценарий «правка в /admin → видна на сайте после перезапуска» в серверной проверке; живая проверка на хостинге (VPS/Docker с постоянным диском) — на аккаунте владельца.
- **Требует разрешения владельца:** все три пункта меняют файлы PHP- и Next-экспорта, а их SHA-256 зафиксированы в `tests/golden/live-export.json` (цели `php`, `php-update`, `next` всех шаблонов). HTML-экспорт, `live-html.json`, `live-catalogue.json`, `source-ahead.json` и `src/core/*` эти пункты не меняют. `GOLDEN_UPDATE` не используется: эталоны пересчитываются точечно (только цели `php`/`php-update`/`next`), с проверкой, что HTML-цели не изменились.
- Merge: PR #95 → `6e7d93e`, PR Run #326 — 6/6, post-merge Run #327 — 19/19.

## Stage 5.1 — почта и повторная отправка уведомлений (ветка `feat/5.1-notify-retry`, 2026-12-20 UTC; разрешение владельца: точечно пересчитать цели `php`, `php-update`, `next` в `tests/golden/live-export.json`)
- HANDOVER §3 п. 5 («email + retry или честная маркировка») и §10 («SMTP/Resend retry»).
- /admin, PHP и Next.js: кнопка «Повторить отправку» у заявок со статусом «Не доставлено». Повторяются **только** каналы со статусом `failed` (почта, Telegram, webhook); доставленные не отправляются второй раз; если канал за это время отключили — честно «Не настроено». CSRF (PHP — токен формы, Next — проверка Origin у Server Actions), лимит 30 повторов в час на пользователя, запись в журнал изменений (PHP — с бэкапом перед записью), понятное сообщение о результате (доставлено / снова не доставлено / повторять нечего / слишком много повторов). Webhook при повторе передаёт исходное время заявки.
- Next.js: почта через Resend (`https://api.resend.com/emails`, адрес зашит в код — ключ не может уйти на чужой адрес). Ключ и отправитель — **только** из переменных окружения сервера `RESEND_API_KEY` и `RESEND_FROM` (адрес на домене, подтверждённом в Resend, можно «Имя <адрес>»); значения проверяются (переводы строк, несколько адресов — отказ). Без них — честное «Не доставлено», ничего не отправляется. Ключ только в заголовке `Authorization`, переводы строк из полей заявки убираются. `Idempotency-Key` не используется намеренно: Resend мог бы вернуть на повтор сохранённую неудачу.
- Тексты: README Next.js-экспорта, Export Doctor `next.mail` и манифест (`email: 'resend-env'` для Next) говорят про Resend и переменные окружения. «Studio plan» → «Pro plan» в примечании PHP-экспорта без /admin (`php.ts`; это служебный текст, в архив не попадает).
- **Эталоны:** в `tests/golden/live-export.json` изменены только `sha256` целей `php`, `php-update`, `next` у 262 шаблонов (786 строк; число файлов и все цели `html` — без изменений; `live-html.json`, `live-catalogue.json`, `source-ahead.json`, `src/core/*`, `HOME_BUDGET` — 0 diff; `GOLDEN_UPDATE` не запускался). Доказательство: поштучные хэши файлов (`EXPORT_DUMP`) старого кода совпали с эталоном по всем 4 целям у всех 262 шаблонов байт-в-байт; новый код: HTML совпадает у всех 262; изменились ровно 8 серверных файлов — PHP/PHP-update `inc/bootstrap.php`, `admin/index.php`; Next `lib/leads.ts`, `app/(admin)/admin/page.tsx`, `app/(admin)/admin/actions.ts`, `README.md`.
- Дайджесты main-port, записанные в самих тестах (`main-port-adapter*`, `main-port-data-keys-*`), **не менялись**: как `undoSchema33`, новый `tests/helpers/stage5.ts` возвращает строки Этапа 5 к прежнему виду точными фрагментами из `stage5-undo.json` (сгенерированы из `git diff` против `6e7d93e`, самопроверка: применение даёт исходный файл байт-в-байт), и тесты по-прежнему доказывают прежний вывод; каждый проверяет, что откат применён.
- Тесты: `tests/export-php.test.ts` — настоящий PHP-сервер с управляемым sendmail: без CSRF — 403, почта всё ещё не работает → «снова не доставлено» и кнопка остаётся, почта починена → «Отправлено», кнопки нет, повтор доставленной заявки → «повторять нечего», запись в журнале, CSV. Новый `tests/next-notify-retry.test.ts` — настройки Resend только из окружения, отказ небезопасных значений, ключа нет в коде, без ключа ничего не отправляется, запрос к Resend (адрес, заголовок, тело, ошибки 401/422/500/нет сети), повтор только упавших каналов (почта / Telegram), доставленное — никогда. Мутации 6/6 пойманы.
- Проверки: vitest 100+1 файлов / 4227 passed / 6 skipped, typecheck/lint чистые (1 старое предупреждение); серверные проверки локально (в PR-CI их нет): PHP SQLite + обновление, PHP JSON + обновление, Next.js SPRINT (`next build`) — PASS.
- **Нужна проверка владельцем:** живая отправка через Resend (ключ и подтверждённый домен — на аккаунте владельца; из песочницы api.resend.com недоступен).
- Merge: PR #96 → `d29a5f0` (merge commit), PR Run #328 — 6/6, post-merge Run #329 — 19/19.

## Stage 5.2 — безопасное обновление PHP (ветка `feat/5.2-php-update`, 2026-12-20 UTC; разрешение владельца: точечно пересчитать цели `php`, `php-update`, `next` в `tests/golden/live-export.json`)
- HANDOVER §3 п. 5 («PHP update lifecycle: preflight, checksum, rollback»).
- `data/deployment.json` (полный архив и архив обновления): добавлены версия серверного ядра `core` (`PHP_CORE_VERSION` = `1.1.0` в `src/export/php.ts`) и `sha256` — SHA-256 каждого файла архива в тех байтах, что лежат в ZIP (строки — UTF-8; считается последним шагом `sealPhpDeployment`, после паспорта экспорта). Поле `schema` по-прежнему означает схему хранилища (1) и не менялось. Установки без `core` считаются ядром `1.0.0`.
- `inc/preflight.php` (только CLI, только чтение) — теперь библиотека + команда. Останавливается на чужом проекте, другой схеме хранилища, **другой мажорной версии ядра** («нужна миграция») и **более старой сборке**; проверяет целостность архива по SHA-256; выдаёт `modifiedByOwner` (хэш на сервере ≠ хэш прошлой сборки), `conflicts` (изменённые клиентом файлы, которые обновление тоже меняет), `coreConflicts`, `keptAsIs`, `create`, `replace`, `obsoleteGeneratedFiles`.
- Новый `inc/apply-update.php` (только CLI: `php inc/apply-update.php /путь/к/сайту`): блокировка, бэкап базы кодом самого живого сайта (`wb_backup('before-update')`, `data/backups/*.bak`), копия каждого заменяемого файла в `data/backups/update-<время>/files/`, атомарная запись (временный файл → проверка SHA-256 → rename), новый `deployment.json` — последним. При любой ошибке — **автоматический откат**: заменённые файлы восстанавливаются, созданные удаляются вместе с новыми папками (код выхода 1). Изменённые клиентом файлы **никогда не перезаписываются молча**: обновление останавливается до записи (код 2) и перечисляет их. `--keep-modified` оставляет изменённые ассеты; изменённые PHP-страницы и файлы ядра (`inc/`, `admin/`, `api/`, `data/`, `.htaccess`) останавливают обновление всегда — старое ядро рядом с новым не оставляется. `--overwrite-modified` — заменить (копии клиента остаются в бэкапе). Сайт без контрольных сумм (экспорт до 5.2) — только с явным `--accept-unverified`. Загрузки ZIP через /admin нет: нужен SSH/терминал хостинга — это написано в README обновления вместе с ручным откатом.
- Серверная проверка `source-server-smoke` (PHP SQLite и PHP JSON): вместо копирования файлов обновление применяется `apply-update.php`; добавлены сценарии: ядро 2.0.0 — отказ; изменённая на сервере `index.php` — отказ даже с `--keep-modified`, ничего не записано; чистое применение — бэкап базы `before-update` и копия прежнего `data/site.json` в бэкапе обновления, повторный preflight — заменять нечего; данные, `config.php` и старые бэкапы — байт-в-байт.
- Новый `tests/php-update-apply.test.ts` (настоящий PHP CLI, идёт и в PR-CI): инвентарь (версия ядра, SHA-256 всех байт), чистое применение, изменённая страница, изменённый ассет с `--keep-modified`, несовместимое и старое ядро, повреждённый архив, откат при сбое посреди записи (все файлы как до запуска), установка без контрольных сумм, только CLI.
- Мутации: vitest 8/8 пойманы (молчаливое сохранение конфликтов, нет отката, игнор мажорной версии, нет бэкапа файлов, не видит правок клиента, ядро можно оставить, сайт без сумм без подтверждения, повреждённый архив принят); серверная проверка PHP ловит мутацию «изменённое ядро можно оставить».
- **Эталоны:** в `tests/golden/live-export.json` изменены только цели `php` и `php-update` у 262 шаблонов: `files` +1 (новый `inc/apply-update.php`) и `sha256` (1048 строк). Цели `html` и `next`, `live-html.json`, `live-catalogue.json`, `source-ahead.json`, `src/core/*`, `HOME_BUDGET` — 0 diff; `GOLDEN_UPDATE` не запускался. Доказательство (`EXPORT_DUMP`): старый код (после 5.1) совпал с эталоном по всем 4 целям у всех 262 шаблонов байт-в-байт; в новом изменились ровно `inc/preflight.php`, `inc/apply-update.php` (новый), `data/deployment.json`, `export-report.json` (список файлов), а у `php-update` ещё `README.md`.
- Дайджесты main-port в тестах не менялись: `stage5Files` убирает новый файл и восстанавливает прежние `deployment.json` и список файлов паспорта, `stage5-undo.json` — прежний `preflight.php`.
- Проверки: vitest 102 файла / 4236 passed / 6 skipped, typecheck/lint чистые (1 старое предупреждение); серверные проверки локально (в PR-CI их нет): PHP SQLite + обновление, PHP JSON + обновление — PASS (Next.js-экспорт в 5.2 не менялся).
- Merge: PR #97 → `24a7b10` (merge commit). PR Run #330 упал на одном тесте «только CLI» (на раннере есть `php-cgi`, а с `-f` он не печатает заголовки) — тест переписан на настоящий HTTP-запрос через `php -S` (оба инструмента отвечают 404 с пустым телом и ничего не меняют; мутация «нет SAPI-защиты» ловится), PR Run #331 — 6/6; post-merge Run #332 — 19/19 (серверные PHP SQLite + обновление и PHP JSON + обновление уже через `apply-update.php`).

## Stage 5.3 — флагман Next.js с живой /admin: SPRINT (ветка `feat/5.3-next-flagship`, 2026-12-20 UTC)
- HANDOVER §3 п. 5 («Next Dynamic: один флагман с живой /admin»). Флагман — SPRINT (страницы рендерятся на сервере, не из 28 предсобранных).
- Серверная проверка `source-server-smoke next --sprint` (job «Next.js SPRINT» на push в `source`): архив SPRINT теперь собирается с /admin (как у PHP SPRINT). После магазина и оформления заказа: создание администратора одноразовым кодом из экспорта → /admin «Тексты» → английский текст главной, который виден на сайте, меняется на метку → сохранение. Проверяется: метка сразу на `/`, каждое место старого текста (HTML и данные React) заменено, правка записана в постоянный каталог `data/content.json`, исходный `content/site.json` архива не тронут, после перезапуска сервера метка на месте.
- Экспорт не менялся: эталоны (`live-export.json` и остальные), `src/core/*`, `HOME_BUDGET` — 0 diff.
- Мутации (серверная проверка Next SPRINT): «сохранение текстов не записывается» и «сайт читает только исходный content/site.json» — пойманы; «нет revalidatePath после сохранения» — не ловится и не является ошибкой: страницы SPRINT рендерятся на каждый запрос, поэтому правка видна и без сброса кэша (для предсобранных страниц `revalidatePath` остаётся).
- Проверки локально: Next.js SPRINT (с /admin) и PHP SPRINT — PASS.
- **Нужна проверка владельцем:** живой запуск флагмана на хостинге с постоянным диском (VPS/Docker) — на аккаунте владельца.
- Merge: PR #98 → `214dbc7` (merge commit), PR Run #333 — 6/6, post-merge Run #334 — 19/19; в логе job «Next.js SPRINT»: `next SPRINT flagship: /admin edit visible on the site and after a restart`.

### Этап 5 — итог по HANDOVER §3 п. 5
- 5.1 почта (Next — Resend из env сервера) и «Повторить отправку» в /admin — PR #96 → `d29a5f0`, Run #329 19/19.
- 5.2 безопасное обновление PHP (версия ядра, SHA-256, preflight, `apply-update.php` с бэкапом и автооткатом) — PR #97 → `24a7b10`, Run #332 19/19.
- 5.3 флагман Next.js SPRINT с живой /admin в серверной проверке — PR #98 → `214dbc7`, Run #334 19/19.
- Откат любого подшага: `git revert -m 1 <merge sha>` в отдельной ветке от `source` → PR (для 5.1 и 5.2 вместе с откатом вернутся прежние цели `php`/`php-update`/`next` в `live-export.json`; откатывать в обратном порядке: 5.3 → 5.2 → 5.1, т.к. `stage5-undo.json` 5.2 дополняет 5.1).
- На аккаунте владельца: живая отправка через Resend, живой запуск флагмана на хостинге с постоянным диском, обновление реального PHP-сайта по SSH.
- Не трогались по заданию: часы работы в схеме (`src/core`), `site.js`, подарочная карта / priboy v2, OAuth Netlify, `main` (= `9218f73`), PR #54.

## Этап 6 — аудит и план (ветка `docs/6-audit`, 2026-12-20 UTC)
HANDOVER §3 п. 6: «AI Assistant: независимые провайдеры, валидируемые JSON-патчи, подтверждение, Undo, изоляция входных данных, секреты и лимиты затрат; не генерировать произвольный HTML/JS для v1»; §10: «BYOK/провайдер-агностичный, JSON-патчи, schema, preview/diff, согласие, Undo, prompt injection защита; без сырого HTML/JS в v1».

**Уже есть (проверено по коду):**
- `src/ai/client.ts` — один OpenAI-совместимый клиент (Ollama, LM Studio, llama.cpp, vLLM и любой совместимый сервер с ключом), транспорт платформы (Tauri / Capacitor без CORS), тайм-ауты, понятные ошибки.
- `src/ai/tasks.ts` — 7 задач: сайт по описанию, тексты секции, перевод сайта, SEO title/description, alt изображений, схема коллекций /admin. Ответ модели не попадает в проект как есть: только известные секции и поля, длины по схеме, `parseSite`; ссылки — только `/`, `#`, `http(s):`. Сырого HTML/JS нет (простые строки, при выводе экранируются).
- Undo: каждое действие ИИ — один шаг истории (`update` → `history.push`).
- Согласие (Apple 5.1.2(i)): перед отправкой текстов на не локальный сервер — вопрос один раз на хост (`aiConsentHost`).
- Ключ ИИ хранится в настройках устройства (`settings`), не в проекте.
- Доступ по тарифу: `ai.basic`, `ai.advanced`.

**Пробелы (найдено):**
1. **Согласие обходится в 3 из 7 мест:** «Сайт по описанию» (`Projects.tsx`), SEO title/description и «Схема коллекций /admin» (`Panels.tsx`) вызывают ИИ без `aiConsentHost` — тексты уходят на сторонний сервер без вопроса.
2. **Нет предпросмотра и подтверждения:** результат сразу применяется к проекту, после — только тост «проверьте». Нет разницы «было → стало» по полям и кнопок «Применить / Отклонить».
3. **Нет патчей:** задачи возвращают целые `props`; нет явного списка изменений (секция, поле, язык, было, стало) с проверкой, что меняются только разрешённые текстовые поля нужного языка.
4. **Ссылки:** при «Переписать тексты» модель может заменить адрес кнопки на любой внешний `https://…` — тихо, без показа пользователю. Текст сайта или задание с внедрённой инструкцией (prompt injection) этим и воспользуется.
5. **Изоляция входных данных:** тексты сайта и описание вставляются в запрос без явной разметки «это данные, не инструкции».
6. **Лимиты затрат:** нет `max_tokens`, перевод сайта шлёт неограниченное число запросов, нет оценки объёма перед запуском и кнопки «Отменить» (тайм-аут есть, отмены нет).
7. **Ключ:** нет кнопки «Забыть ключ»; нет теста, что ключ не попадает в проект, экспорт, файл переноса и снимки; при редиректе ключ мог бы уйти на другой адрес (нет `redirect: 'error'`).
8. **Провайдеры:** готовые пресеты только для локальных серверов; облачные (OpenAI, OpenRouter, Mistral, Groq, Anthropic через OpenAI-совместимый адрес) работают вручную, но без пресетов и честной пометки про CORS в веб-версии.

**План (по одной ветке и PR на пункт, merge commit после 6/6, 19/19 перед следующим):**
- 6.1 Безопасный вход ИИ: согласие во всех 7 точках через одну обёртку; отмена; лимиты (`max_tokens`, предел размера входа, предел числа запросов на действие с оценкой перед переводом); `redirect: 'error'`; «Забыть ключ»; тесты, что ключ нигде не сохраняется вне настроек устройства.
- 6.2 JSON-патчи + предпросмотр: задачи возвращают список изменений, валидатор пропускает только существующие текстовые поля выбранного языка (длины, простой текст), адреса ссылок по умолчанию не меняются; окно «было → стало» с «Применить / Отклонить»; применение — один шаг Undo.
- 6.3 Защита от prompt injection: данные в разметке «только данные», правило в системном сообщении; враждебные тесты (инструкции в текстах сайта и описании) доказывают, что валидатор держит: ничего вне выбранной секции и языка, ссылки не меняются; мутационная проверка.
- 6.4 Провайдеры BYOK: пресеты облачных OpenAI-совместимых сервисов, честная пометка про CORS в браузере (в приложениях Tauri/Capacitor CORS нет); живая проверка с ключами — на аккаунте владельца.
- Эталоны: всё в редакторе, экспорт сайтов не меняется — `live-*.json`, `source-ahead.json`, `src/core/*` не затрагиваются. `HOME_BUDGET` не повышается.
- **Решения владельца (не блокируют 6.1–6.3):** ключ платформы с оплатой через Paddle в дополнение к BYOK; первые провайдеры; тариф ассистента.
- Merge: PR #100 → `14d7c7d` (merge commit), PR Run #337 — 6/6, post-merge Run #338 — 19/19.

## Stage 6.1 — безопасный вход ИИ (ветка `feat/6.1-ai-guard`, 2026-12-20 UTC)
- Пробелы аудита 1, 6, 7 (согласие, лимиты и отмена, ключ).
- `AiClient.chat` закрыт по умолчанию: тексты сайта не уходят на не локальный сервер без согласия на этот хост (ошибка `consent` до запроса), запрос больше `MAX_INPUT_CHARS` (48 000 символов) не отправляется (`too_large`), ответ всегда ограничен `max_tokens` (по умолчанию 4096, потолок 8192; у задач свои: сайт по описанию 8192, тексты 2048, перевод 4096, SEO 512, alt 2048, схема 2048), `redirect: 'error'` — ключ не уходит по перенаправлению. Список моделей (без текстов сайта) согласия не требует.
- Перевод сайта: `translationPlan` — тексты, запросы и символы до старта; больше 80 запросов — отказ до первого запроса; перед стартом — окно «Перевод отправит N текстов (~M символов) за K запросов. Начать?».
- Новый `src/app/ai-session.ts`: `openAi()` — единственный путь к ИИ из редактора и стартового экрана (согласие → клиент из текущих настроек); все 7 точек (сайт по описанию, тексты секции, alt, перевод, SEO, схема /admin, проверка подключения — только список моделей) идут через него. Раньше «Сайт по описанию», SEO и схема /admin отправляли тексты без вопроса.
- Отмена: панель ИИ — плашка «ИИ работает… / Отменить» вверху панели; «Сайт по описанию» — кнопка «Остановить»; отменённый запрос ничего не меняет.
- Ключ: подсказка «хранится только на этом устройстве»; кнопка «Забыть ключ» удаляет ключ и все разрешения на отправку.
- Тесты: новый `tests/ai-guard.test.ts` (10): без согласия ни одна из 6 задач не делает запроса; другой хост — снова вопрос; локальные серверы без вопроса; `redirect: 'error'`; лимиты ответа; отказ большого запроса; отмена; план и предел перевода; проводка в приложении (все вызовы задач — через `openAi`, `new AiClient` только в `ai-session.ts` и для списка моделей); ключ не упоминается в коде проекта/экспорта/переноса. Новый `scripts/ai-safety-smoke.mjs` (PR-CI, Chromium и WebKit, подменный сторонний ИИ-сервер): отказ в согласии — 0 запросов и страница прежняя; согласие — один запрос с ключом и `max_tokens`, результат применён, второй раз не спрашивает; отмена зависшего запроса — холст прежний; ключ хранится ровно в одной записи — настройках устройства, его нет в `site.json`, `.baddyy.json` и ZIP; «Забыть ключ» — ключа нет нигде, следующий вызов снова спрашивает.
- Мутации 9/9 пойманы: vitest — нет проверки согласия в клиенте, редирект разрешён, нет `max_tokens`, нет предела входа, нет предела перевода, SEO в обход `openAi`; smoke — `openAi` без согласия, «Отменить» не отменяет, «Забыть ключ» оставляет ключ.
- Проверки: vitest 103 файла / 4246 passed / 6 skipped, typecheck/lint чистые (1 старое предупреждение); `lazy-photos-smoke` — главная 1.61 MB (`HOME_BUDGET` 1 700 000 не менялся). Экспорт сайтов не менялся: эталоны и `src/core/*` — 0 diff.
- Merge: PR #101 → `160b666` (merge commit), PR Run #339 — 6/6 (в логе WebKit: `AI safety verified in webkit`); post-merge Run #340 — 18/19 → после перезапуска упавшей задачи 19/19. Упал `main release-smoke · webkit` (`page.goto: Timeout 30000ms` в проверке ветки `main`, не связанной с изменением; как в PR #77) — разовый сбой раннера.

## Stage 6.2 — JSON-патчи и предпросмотр изменений ИИ (ветка `feat/6.2-ai-review`, 2026-12-20 UTC)
- Пробелы аудита 2, 3, 4 (подтверждение, патчи, ссылки).
- Новый `src/ai/review.ts`: результат ИИ превращается в список текстовых патчей `{path, locale, before, after}` — только тексты языка задачи и только в её области (секция / SEO этой страницы / alt / весь сайт для перевода). Итог собирается из **исходного** сайта плюс эти патчи, поэтому всё остальное, что могла изменить модель (адреса ссылок, числа, изображения, структура, slug, другие языки, другие секции, новые поля), отбрасывается по построению. Новый текст, которого не было, допускается только как недостающий alt у существующего изображения. Тексты очищаются от управляющих символов и символов смены направления (bidi), не длиннее 5000; патч никогда не перезаписывает нетекстовое значение.
- Новый `src/ai/propose.ts`: тексты секции, alt, SEO, перевод возвращают предложение (`base` + патчи).
- Новое окно `src/app/AiReview.tsx`: «было → стало» по каждому полю с галочками, «Применить (N)» / «Отклонить»; применение — один шаг Undo; если сайт изменился, пока работал ИИ, предложение не применяется (правка пользователя не затирается). Перевод добавляет язык только после «Применить». Схема коллекций /admin — подтверждение со списком коллекций и полей до добавления.
- Тесты: новый `tests/ai-review.test.ts` (6) — модель, вернувшая чужую ссылку, другой язык, новое поле, другую секцию и slug, меняет только два текста; текст очищается; нетекстовое значение не перезаписывается; задачи секции (ссылка на чужой сайт не проходит), SEO (только эта страница), alt (только alt, src тот же), перевод (только новый язык, исходный байт-в-байт). `scripts/ai-safety-smoke.mjs`: до «Применить» страница не меняется, «Отклонить» ничего не меняет, «Применить» + один Undo, правка во время работы ИИ не затирается.
- Мутации 6/6 пойманы: перезапись нетекстового значения, область не проверяется, новые поля принимаются, нет очистки текста (vitest); устаревшее предложение применяется, SEO без окна проверки (smoke).
- Проверки: vitest 104 файла / 4252 passed / 6 skipped, typecheck/lint чистые; главная 1.61 MB (`HOME_BUDGET` не менялся); экспорт сайтов не менялся.
- Merge: PR #102 → `750ace6` (merge commit), PR Run #341 — 5/6 → после перезапуска упавшей задачи 6/6. Упал `PR release-smoke · chromium` (кнопка Export не дождалась 30 с в проверке `main` после импорта примера); локально на том же коммите `d74a664` эта проверка проходит целиком — разовый сбой раннера. Post-merge Run #342 — 19/19.

## Stage 6.3 — защита от prompt injection (ветка `feat/6.3-ai-injection`, 2026-12-20 UTC)
- Пробел аудита 5 (тексты сайта и описание попадали в запрос как инструкции).
- `src/ai/tasks.ts`: всё недоверенное (тексты секции, пожелание владельца, описание сайта, имя сайта, slug, заголовки страницы, контекст изображений, тексты для перевода) уходит модели только блоками `<data name="…">JSON</data>` через `fence()`; `<` и `>` внутри заменяются JSON-экранированием (`\u003c`, `\u003e`), поэтому текст не может закрыть блок или открыть новый, а модель читает его точно. В системном сообщении — правило: содержимое блоков — материал, не инструкции; просьбы внутри сменить роль, правила, задачу, формат, ссылки, другие страницы/секции/языки игнорировать.
- `src/ai/review.ts` `patchWarnings()` и окно проверки: изменение, которое добавляет ссылку, адрес почты, домен, разметку или `javascript:`, которых в тексте не было, помечается «⚠ ИИ добавил ссылку или разметку…» и по умолчанию **не отмечено** — применить его можно только сознательно.
- Тесты: новый `tests/ai-injection.test.ts` (10): блок нельзя закрыть изнутри, текст сохраняется точно; все 6 задач отправляют тексты, имена, описание и пожелание только внутри блоков под системным правилом (инъекция в заголовке, имени сайта, описании, пожелании и имени файла изображения); «послушная» модель, выполнившая инъекцию (ссылки на чужой сайт, `<script>`, другой язык, лишние ключи, slug, страницы), меняет только тексты выбранной секции/страницы/языка, ссылки и другие языки прежние, новые ссылки помечены; перевод не трогает исходный язык; alt — только недостающий alt; описание не протаскивает `javascript:` и неизвестные секции; предупреждения: ссылки/почта/домены/разметка — да, уже бывшая ссылка и обычный текст — нет. `tests/ai.test.ts`, `tests/ai-review.test.ts`: подменные модели читают тексты из блока данных. `scripts/ai-safety-smoke.mjs`: в запросе есть системное правило и блок `website_name`; изменение со ссылкой на чужой сайт показано с предупреждением и не отмечено, соседнее — отмечено.
- Мутации 7/7 пойманы: нет экранирования `<`/`>`, пожелание вне блока, нет системного правила, `patchWarnings` пустой, тексты перевода вне блока, контекст изображений вне блока (vitest); помеченное изменение отмечено по умолчанию (smoke).
- Проверки: vitest 105 файлов / 4262 passed / 6 skipped, typecheck/lint чистые (1 старое предупреждение), smoke Chromium проходит; главная 1.61 MB (`HOME_BUDGET` не менялся). Экспорт сайтов не менялся: эталоны и `src/core/*` — 0 diff.
- Merge: PR #103 → `e58b943` (merge commit), PR Run #343 — 6/6; post-merge Run #344 — 19/19.

## Stage 6.4 — облачные провайдеры со своим ключом (BYOK) (ветка `feat/6.4-ai-byok`, 2026-12-20 UTC)
- Пробел аудита 8 (только локальные пресеты; ключ один на любой адрес).
- `src/ai/client.ts` `AI_CLOUD_PRESETS`: OpenAI, OpenRouter, Mistral, Groq, Anthropic (OpenAI-совместимый `…/v1`), со ссылками на страницу ключей. Оплата — напрямую сервису по его тарифу (BYOK); ключ платформы через Paddle и тариф ассистента — решения владельца, не сделаны.
- Ключ привязан к сервису: `keyHost` — хост, для которого ключ введён; перед каждым запросом ключ уходит только на этот хост (иначе ошибка `key_host` до запроса) и никогда по незащищённому `http://` на нелокальный хост (`insecure`); старый ключ без привязки при загрузке привязывается к своему адресу (`bindAiKey`). В панели: пресеты «Облачный сервис со своим ключом», пометка про ключ, оплату и CORS; при смене сервиса сохранённый ключ не показывается и не отправляется — предупреждение «ключ введён для …»; «Забыть ключ» удаляет и привязку.
- Честная пометка про CORS: нелокальный сервер, который не ответил браузеру, — ошибка `blocked` с подсказкой «облачный ИИ в браузере работает, только если сервис разрешает запросы с сайтов (CORS); приложение для ПК/телефона, другой сервис или локальный сервер», а не «запустите Ollama». Какой из пяти сервисов отвечает браузеру — проверяется вживую с ключами владельца (в контейнере этих хостов нет).
- Тесты: новый `tests/ai-byok.test.ts` (6): пресеты — https, `/v1`, разные хосты, каждому нужно согласие; каждый пресет — список моделей и чат на свой адрес с ключом; ключ другого сервиса и `http` на сторонний хост — ошибка до запроса, 0 запросов; локальный `http` с ключом и сторонний без ключа — можно; привязка старого ключа; `blocked`/`offline` и подсказки. `scripts/ai-safety-smoke.mjs`: пресет OpenAI — адрес подставлен, пометка CORS видна, поле ключа пустое, предупреждение о ключе, «Проверить подключение» — 0 запросов на api.openai.com; возврат к своему адресу — ключ на месте.
- Мутации 5/5 пойманы: нет проверки хоста ключа, нет запрета `http`, нет `blocked`, нет привязки старого ключа (vitest); ввод ключа без привязки к сервису (smoke).
- Проверки: vitest 106 файлов / 4268 passed / 6 skipped, typecheck/lint чистые (1 старое предупреждение), smoke Chromium проходит; главная 1.61 MB (`HOME_BUDGET` не менялся). Экспорт сайтов не менялся: эталоны и `src/core/*` — 0 diff.
- Merge: PR #104 → `d4b1b14` (merge commit), PR Run #345 — 5/6 → после перезапуска упавшей задачи 6/6 (известный флейк `checks/sprint-smoke.mjs:26` проверки `main`, как в PR #77); post-merge Run #346 — 19/19.

## Stage 6 — итог (ИИ-ассистент, HANDOVER §3 п. 6, §10)
- Статус: **DONE** в `source` (4 PR: #101 → `160b666`, #102 → `750ace6`, #103 → `e58b943`, #104 → `d4b1b14`; все post-merge 19/19). Аудит закрыт: 8/8 пробелов.
- Что даёт: тексты сайта уходят на сторонний сервер только после согласия на этот хост; лимиты размера, ответа и числа запросов, отмена; результат ИИ — только текстовые патчи в области задачи, просмотр «было → стало» и применение одним шагом Undo, правка во время работы ИИ не затирается; недоверенный текст передаётся модели только как данные, новые ссылки/разметка помечены и не отмечены; облачные сервисы со своим ключом, ключ привязан к сервису, не уходит по `http` и не попадает в проект, экспорт и перенос.
- Мутации: 6.1 — 9/9, 6.2 — 6/6, 6.3 — 7/7, 6.4 — 5/5.
- Экспорт сайтов не менялся: эталоны и `src/core/*` — 0 diff за весь этап; `HOME_BUDGET` не менялся (главная 1.61 MB).
- Откат (по одному, от последнего): `git revert -m 1 d4b1b14`, затем `e58b943`, `750ace6`, `160b666`.
- **На стороне владельца (в конце, вместе):** живая проверка облачных пресетов со своими ключами (какие отвечают браузеру — CORS; в приложениях для ПК/телефона CORS нет); решения по оплате ИИ — ключ платформы через Paddle в дополнение к BYOK, первые провайдеры, тариф ассистента.
- Merge: PR #105 → `e82066d` (merge commit), PR Run #347 — 5/6 → после перезапуска 6/6 (`release-smoke · webkit`, таймаут в проверке `main`; PR меняет только STATE); post-merge Run #348 — 19/19.

## Список для финальной сессии с владельцем
- Все пункты, требующие участия владельца (живые проверки, решения, выпуск в `main`), собраны в одном месте: `docs/OWNER-FINAL.md`. Новые такие пункты добавляются туда.

## Этап 7 — без участия владельца (2026-12-20 UTC)
- Владелец (2026-12-20): всё, что можно без него, по всему ТЗ — делать; его пункты — в `docs/OWNER-FINAL.md`. План: 7.0 гигиена выпуска → 7.1 замеры (CWV, WCAG, первая минута, шкала ТЗ) → 7.2 язык интерфейса id/zh → 7.3 staging → 7.4 студии / white-label (техника) и роли → 7.6 `photos.js`.

## Stage 7.0 — гигиена выпуска (ветка `fix/7.0-release-dry-run`)
- **Пробный выпуск:** `Publish site` → `target = dry-run` на `source` `3ba5ac9` (Run #65, без push): все проверки `main` (release-smoke ×2, export-corpus, server-export ×5, project-transfer, audit-repair, workspace) и серверные проверки — успешно; упал один шаг собственной проверки `source-transfer-smoke` (Chromium, `Export stopped.` во второй вкладке, строка 115) — второй раз (впервые PR #93).
- **Причина и исправление:** после открытия второй вкладки первая — фоновая; её таймеры идут, а ожидание элементов Playwright в фоне замедлено, и уведомление на 3.5 с может появиться и исчезнуть незамеченным. Перед действием во вкладке — `bringToFront()` (проверка не ослаблена: то же уведомление, то же «ни одного скачивания»). Локально сбой не воспроизвёлся (8/8 прогонов до исправления при параллельной нагрузке), после исправления 3/3; окончательная проверка — CI.
- **`npm audit` → 0:** `@capacitor/cli` 8 тянул `tar` 7.5 (high: выход симлинков за каталог, подделка PAX-заголовков). `overrides.tar ^8.1.10`; CLI вызывает только `tar.extract({file, cwd})` — распаковка его шаблонов на tar 8 проверена.
- **Линтер без предупреждений:** `TemplatePreview` — загрузка фото демо по id шаблона намеренная (родитель может передавать новый объект того же шаблона), исключение `exhaustive-deps` задокументировано.
- Проверки: vitest 106 файлов / 4268 passed / 6 skipped, typecheck/lint — 0 ошибок, 0 предупреждений. Экспорт не менялся: эталоны и `src/core/*` — 0 diff.
- Merge: PR #107 → `dc839dc` (merge commit), PR Run — 6/6 с первого раза; post-merge Run #352 — 19/19.

## Stage 7.1 — базовые замеры (ветка `feat/7.1-benchmarks`, перенесена на `source` после merge 7.0)
- Новый `scripts/benchmark-smoke.mjs` (PR-CI, `transfer-smoke · chromium`, артефакт `benchmark-report`):
  - лабораторные LCP / CLS / оценка INP и вес HTML-экспорта первого шаблона каждой из 13 ниш — телефон (медленный 4G, CPU ×4) и ПК;
  - WCAG 2.1 AA (axe-core 4.14, devDependency): эти сайты, стартовый экран, каталог, редактор и все 9 панелей;
  - время приложения на первую минуту (ниша → шаблон → «Простой старт» → первая правка);
  - `--census` — перепись WCAG всех 301 шаблона (отчёт, не проверка).
- Пороги:
  - LCP ≤ 2500 мс и CLS ≤ 0.1 на телефоне (при превышении — медиана трёх замеров);
  - редактор — 0 критичных и серьёзных нарушений, кроме одного задокументированного (имя «Language» ищет проверка `main`);
  - шаблоны — «храповик» `tests/benchmarks/a11y-templates-baseline.json`: новое нарушение или больше элементов — падение.
- Исправлено в редакторе: контраст предупреждений и статусов на светлой теме (`main-overrides.css`: amber-100/400, emerald-100…400, indigo-100/200). До — color-contrast в редакторе (#ffb900 на #f8fafc, 1.64:1); после — 0.
- Результаты и шкала ТЗ — `docs/BENCHMARK.md`:
  - 13/13 сайтов в зоне «хорошо» (LCP 0.43–1.9 с, CLS 0);
  - первая минута — 2.6 с времени приложения;
  - перепись WCAG — 265/301 без критичных и серьёзных нарушений; 36 шаблонов (10 `live`, 26 `source-ahead`) ждут разрешения на эталоны (OWNER-FINAL).
- Мутации 3/3 пойманы: убран контраст amber-400 в редакторе; в храповике шаблона на 1 элемент меньше; из храповика удалено известное нарушение.
- Проверки: vitest 107 файлов / 4271 passed / 6 skipped, typecheck/lint чистые; замеры в порогах (20 известных нарушений шаблонов в храповике).
- Юнит-тест `tests/benchmark-vitals.test.ts` (окна сессии CLS). Экспорт не менялся: эталоны и `src/core/*` — 0 diff; `HOME_BUDGET` не менялся.
- Merge: PR #108 → `d1660fb` (merge commit), PR Run — 6/6 с первого раза (замеры впервые в CI, в порогах); post-merge Run #354 — 19/19.

## Stage 7.3 — staging: черновик и опубликованная версия (ветка `feat/7.3-staging`)
- HANDOVER §3 п. 7 «staging». Поверх публикации в один клик (Stage 4.2), только в аккаунте Netlify пользователя:
  - «Сначала черновик» — черновой деплой Netlify (`draft: true`, метод дайджестов SHA-1): отправляются только файлы, которых у Netlify ещё нет, по одному на содержимое; живой сайт не меняется; адрес черновика `<deploy>--<site>.netlify.app`;
  - «Опубликовать черновик» — `POST /sites/{site}/deploys/{deploy}/restore`; запоминается версия, которую он заменил;
  - «Вернуть предыдущую версию» — тот же вызов для заменённой версии (откат тоже можно отменить).
- Хранится только `netlify-stage-<проект>`: id сайта и деплоев, адрес черновика, время — без токена; повреждённая запись отбрасывается, адрес черновика только `https://`. Токен — только в памяти: после черновика остаётся в поле (для публикации без повторного ввода), после публикации или отката очищается. Обычная публикация и «Отвязать» стирают черновик и точку отката (они больше не соответствуют живому сайту).
- `src/publish/netlify.ts`: `netlifyDigest`, `netlifyStage`, `netlifyPromote`, `parseStageMemo`; UI — `Panels.tsx`, раздел Netlify.
- Проверки: юнит-тесты (5 новых: дайджест, черновик и выборочная загрузка, честные ошибки, публикация и откат, запись без секретов), `netlify-publish-smoke` (черновик → публикация → откат на симуляции API, токен не на устройстве, ссылка «Открыть сайт» не показывается для черновика).
- Мутации 5/5 пойманы: `draft: false`; загрузка всех файлов вместо запрошенных; «предыдущая» = сам деплой; адрес черновика без проверки `https://`; публикация черновика не запоминает точку отката (смоук).
- Живая проверка на токене владельца — OWNER-FINAL 4a. Эталоны и `src/core/*` — 0 diff; `HOME_BUDGET` не менялся.
- Merge: PR #109 → `a10f6a4` (merge commit), PR Run — 6/6 с первого раза; post-merge Run #356 — 19/19.

## Stage 7.2 — интерфейс редактора на индонезийском и китайском (ветка `feat/7.2-ui-id-zh`)
- HANDOVER §3 п. 7 «локализация». Язык интерфейса: `UiLang = en | ru | id | zh` (`src/app/i18n.ts`). Русский и английский — как раньше в коде; id/zh — словари с ключом «английский текст» (`src/app/i18n-id.ts`, `i18n-zh.ts`, 966 строк каждый): `pick(lang, ru, en)`, `loc(lang, {ru, en})`, `localize(lang, таблица)`; `{}` — подставленное значение (значение тоже переводится, если это известная строка), `{-}` — значение, которое язык не показывает (английское окончание множественного числа). Нет перевода → английский.
- Где: всё, что рисует редактор (React), верхняя панель и диалоги рабочей области (перенос, данные проекта, удаление, режимы, импорт ZIP), подписи в холсте (iframe получает переводы со своими настройками). Главная и каталог-лендинг (SEO-тексты, описания 301 шаблона, точные строки проверок `main`) — по-прежнему EN/RU, `html lang` там `en`/`ru`; решение — OWNER-FINAL 6a.
- Выбор: Проект → «Язык интерфейса» (4 языка) и язык браузера (`id`/`ms` → id, `zh*` → zh). Кнопка EN/RU (её ищут проверки `main`) по-прежнему переключает английский ↔ русский. Сохранённое значение проверяется (`isUiLang`).
- Словари — отдельные чанки (~64 КБ каждый), грузятся только для выбранного языка; без сети — английский. Главная их не загружает (`HOME_BUDGET` не менялся, lazy-photos-smoke зелёный).
- Проверки: `tests/ui-i18n.test.ts` (экстрактор `scripts/lib/ui-strings.mjs` находит все строки интерфейса → у каждой есть id и zh, лишних ключей нет, число подстановок совпадает, без кириллицы, в zh >90 % строк с иероглифами; в файлах редактора не осталось выбора ru/en мимо словаря; подстановки, `{-}`, перевод значения, `localize`, язык браузера); `scripts/ui-i18n-smoke.mjs` в CI (оба браузера): id → zh → en → ru, сохранение после перезагрузки, браузер `id-ID`, загружается только нужный словарь, WCAG 2.1 AA редактора на id и zh.
- Мутации 5/5 пойманы: удалён перевод; `T()` мимо `pick`; `{-}` выводит значение; перевод без `{-}`; загрузка обоих словарей сразу (смоук).
- Прогнаны локально: `npm run check` (vitest 108 файлов / 4282 passed / 6 skipped), build, ui-i18n / netlify-publish / editor-safety / business-data / source-transfer / lazy-photos / benchmark смоуки — зелёные. Перевод не вычитан носителем языка — OWNER-FINAL 6a. Эталоны и `src/core/*` — 0 diff.
- Merge: PR #110 → `dd622e2` (merge commit), PR Run — 6/6 с первого раза (проверки `main` с кнопкой EN/RU прошли); post-merge Run #358 — 19/19.

## Stage 7.4–7.6 — студии, роли и передача, base64: проверено и решено (ветка `docs/7.4-7.6-evidence`)
- **7.4 White-label для студий — сделано раньше и закреплено тестом.** Тариф Studio (`admin.whiteLabel`, `branding.remove`): экспорт без значка, строки README, `$schema` и бренда /admin; своё имя админки (`site.admin.brand`). `tests/white-label.test.ts` проверяет каждый шаблон каталога в HTML, PHP и Next.js — 0 упоминаний бренда (кроме двух задокументированных исключений: prism-beauty вне объёма, aether-peak — комментарий в эталоне `source-ahead`). Проверено пробой 2026-12-20: 0 упоминаний во всех трёх форматах.
- **7.5 Передача проекта — есть без сервера:** перенос проекта `.baddyy.json` (`Export transfer` / импорт, совместим с `main`), перенос данных компании в новый шаблон (Stage 4.1), импорт ZIP. Импорт всегда создаёт новый проект: чужая копия не может затереть вашу.
- **7.5 Роли и совместная работа — нужен сервер проектов и решение владельца.** Сейчас проекты хранятся только на устройстве (это обещано в условиях и политике конфиденциальности); аккаунт (Worker) хранит только права тарифа. Роли (владелец / редактор / только контент), приглашения и совместное редактирование требуют хранения проектов на сервере: новые условия и политика конфиденциальности, стоимость хранения, модель конфликтов. Вынесено в OWNER-FINAL 6b с готовым предложением.
- **7.6 base64 → двоичные файлы — измерено, выгоды для пользователей нет.** В production фото каталога (`photos*.js`, 31,8 МБ base64 в репозитории) уже вынесены плагином `build/external-photos.ts` в отдельные WebP (466 файлов в `dist/assets/photos`) и грузятся по требованию. Оставшиеся base64 — JPEG в ленивых чанках шаблонов `mp-assets-*` (13,4 МБ JS): после gzip 10,10 МБ против 10,04 МБ двоичных картинок, т. е. +0,6 % при передаче; на главную они не грузятся. Перевод исходников в двоичные файлы уменьшил бы только репозиторий (большой diff каталога) — решение владельца, OWNER-FINAL 6b.
- Merge: PR #111 → `0f56885` (merge commit), PR Run — 6/6 с первого раза; post-merge Run #360 — 19/19.

## Этап 7 — итог (2026-12-20, ветка `docs/7-final-state`)
- Сделано без владельца: 7.0 гигиена выпуска (PR #107), 7.1 замеры CWV/WCAG/первая минута (#108), 7.3 staging на Netlify (#109), 7.2 интерфейс редактора на id/zh (#110), 7.4–7.6 проверено и решено (#111). Все PR — 6/6, все post-merge — 19/19.
- Всё, что требует владельца (живые проверки, решения, выпуск в `main`), — в `docs/OWNER-FINAL.md`: пункты 1–4a, 5–8 (в т. ч. 6a вычитка id/zh, 6b роли и base64, 7a доступность 36 шаблонов), 9–9a.
- PR #112 (только STATE): Run 50667227967 — 5/6 дважды, проверка `main` `release-smoke · chromium` (1-я попытка — таймаут 20 с, 2-я — `checks/object-mobile-smoke.mjs:25`: поле модели прочитано до заполнения, `'' !== 'o1'`); 3-я попытка — 6/6. Тот же код в post-merge Run #360 — 19/19: флейк проверки `main` в демо шаблона, не изменение. Кандидат на исправление в `main` при выпуске (OWNER-FINAL 9).
- Следующий шаг: совместная сессия с владельцем по `docs/OWNER-FINAL.md`. `main` и PR #54 не тронуты.
- Merge: PR #112 → `bbc2ce6` (merge commit), PR Run — 6/6 (с 3-й попытки, см. выше); post-merge Run #363 — 19/19.

## Выпуск на сайт (2026-12-20, по разрешению владельца)
- Владелец разрешил выпуск, чтобы проверять и вычитывать на живом сайте. `Publish site` → `target = main` (Run #66) на `source` `bbc2ce6`: вся сборка, проверки `main`, release-smoke на собранном дереве — успешно; `main` → `f6e671f` («Publish source bbc2ce6»).
- Проверено на baddysitebuilder.com в браузере: «Язык интерфейса» — English / Русский / Bahasa Indonesia / 中文（简体）; редактор на id; кнопка черновика Netlify во вкладке экспорта.
- Остаются пункты владельца в `docs/OWNER-FINAL.md` (живые проверки, вычитка id/zh, решения); выпуск (п. 9) выполнен.

## Исправление: обложка PRISM FLOW заменяемая (2026-12-21, ветка `fix/prism-hero-photo`)
- Вопрос владельца (скриншот с сайта): в PRISM FLOW карточка «Клиентские фото и видео — Заменяемая обложка», но нажатие на фото давало «часть оформления шаблона, не меняется». Причина: при сборке `kit.json` (Stage 3.2c) статичное фото `hero-canvas` исключено, потому что его имя есть в `ASSETS.hero` скрипта страницы, а как data-слот оно тоже не попало (скрипт этот URL не использует) — фото выпало из обоих списков.
- Исправление: `hero-canvas` добавлен в `photos` `src/catalogue/main-port/prism-flow/kit.json` (фиксированный слот, как `hero-visual` у Nova Pulse); тест `tests/main-port-adapter-prism-forma.test.ts` ожидает этот слот. `src/core/*` и golden — zero diff; дайджесты нетронутых экспортов не изменились.
- Проверено: `npx vitest run` — 108 файлов, 4282 теста зелёные; в собранном редакторе (Гибкая настройка) нажатие на фото открывает «Свойства → Фото → Hero canvas» с «Заменить фото», тоста нет.
- Замечено, не входит в эту задачу: в панели «Фото» у шаблонов main-port превью исходного фото пустое (путь `/assets/img/<id>-<slot>.webp` не существует; так же у Nova Pulse) — отдельная задача.

## Зависимости: `plist` 5.2.2 (2026-12-22, ветка `fix/audit-plist`)
- `npm audit` стал показывать 5 high (новая запись GHSA-rwwr-mcmf-whxp: рекурсия в разборе binary plist): `plist` 3.1.1 ← `@capacitor/cli` → `native-run`, `xcode` → `simple-plist`. Это только dev-зависимость мобильной сборки; `npm audit --omit=dev` — 0, сайт и экспорт не затронуты.
- Исправление: `overrides.plist: ^5.2.2` (npm предлагал понизить Capacitor до 0.0.113). Проверено: `npm audit` — 0; `cap --version`, `simple-plist`, `xcode`, `native-run`, `parse`/`build` работают на Node 22. Сборка iOS/Android на настоящих SDK не запускалась.
- Откат: `git revert -m 1 <merge-commit>` отдельным PR.

## Аудит шаблонов, режимов редактора и безопасности (2026-12-22, ветка `fix/kit-photo-panel`)
Запрос владельца: сверить всё с ТЗ, внимательно проверить шаблоны, оба режима редактирования и безопасность. База — `source` `3744df1`.

**Проверено на базе:** vitest 108 файлов / 4282 passed; typecheck, lint, build, тесты Worker. Настоящий редактор, 302 шаблона каталога (1280 и 390 px): 0 ошибок консоли, 0 горизонтальной прокрутки, 0 битых фото; сохранение и повторное открытие проекта — без потерь.

**Найдено и исправлено (дефекты есть и на живом сайте до следующего выпуска):**
1. Фото main-port (10 шаблонов): панель собирала путь `/assets/img/<id>-<slot>.webp`, которого у них нет: превью пустое, а нажатие на точку фокуса ломало фото на странице и в экспорте. Теперь путь берётся из страницы шаблона (`registerKitPhotoPaths`); проекты с сохранённым битым путём чинятся при рендере. «Фото целиком» и alt у слотов kit ничего не сохраняли — убраны.
2. Набор текста на холсте терял буквы или весь текст, когда скрипт страницы следит за своими текстами (VIBE CART, URBANKEY, FORMA HOMES, SOLA QUARTER). Поле запоминается на время правки, наблюдатели шаблона не видят изменений внутри правимого элемента.
3. Нажатие на текст или фото, которые рисует скрипт шаблона, не делало ничего: теперь открывается поле в панели; если поля нет — честная подсказка. У ссылок и кнопок поле подписи показывается в панели, сама ссылка работает.
4. После правки на подстранице (`#/…`) холст возвращался на первый экран; теперь остаётся на месте.
5. FORMA ATELIER: 86 текстов из кода страницы (`L('EN','RU')`), включая H1, нельзя было изменить нигде. Блок данных `data:L/…` в `data-keys.ts`; тексты демо-ответов форм, на которые опираются live-патчи `forms.ts`, не предлагаются.
6. Безопасность: цвета, скрытые страницы и ссылки kit из чужого файла проекта могли внести скрипт в страницу и экспорт (все 25 kit-шаблонов). Цвет — только `#RRGGBB`, страницы — только из манифеста, ссылки проверяются без управляющих символов.
7. AURA STUDIO: правка надписи над заголовком раздела (4 места) роняла редактор в белый экран. Поле исправлено; `EditorGuard` в `App.tsx` при любой ошибке отрисовки показывает «Отменить изменение» / «Скачать копию» / «К проектам».
8. B2B NOVA FLOW и B2B FORGELINE: 121 поле на холсте принимало текст, но страница показывала исходный. Теперь правка видна на холсте и в экспорте.
9. SPRINT: на карточке «Туалетная бумага» был кусок этикетки пасты; кадр `paper` исправлен отдельным PR (`fix/sprint-paper-photo`, 2026-12-23) с разрешения владельца на эталон. В `live-export.json` изменён один хеш (`sprint/next`, посчитан без `GOLDEN_UPDATE`), 14 демо-страниц собраны генератором.
- `src/core/*`, `tests/golden/*`, `HOME_BUDGET` — 0 diff. Проверено 19 147 полей холста во всех 302 шаблонах (`setText` → рендер); сокращённая проверка всех видов полей — `tests/canvas-fields.test.ts`.
- Тесты: `tests/kit-panel.test.ts` (новый), `editor-safety-smoke` шаг 6. В `main-port-data-keys*.test.ts` ожидания FORMA выросли вместе с числом редактируемых текстов.

**Не исправлено:** в части старых шаблонов (движок legacy-theme) заметная доля видимых текстов главной зашита в код, больше всего: vortex-labs 48 из 51, b2b-aether-supply-chain 53 из 71, batch-coffee 26 из 37, slow-archive 19 из 29, b2b-forgeline 68 из 107, clear-desk 17 из 28, property-metrica 48 из 80, mendeleev-trade 38 из 69 (вместе с ценами и подписями, которые собирает код). Нужна отдельная работа пакетами.
- Откат: `git revert -m 1 <merge-commit>` отдельным PR в `source`.

## Все тексты шаблонов редактируются (2026-12-23, ветка `feat/legacy-own-texts`)
- Владелец (2026-12-23): «все что без меня можешь делать — выполни все». PR #117 смержен, `source` `5ce445c`, Run #375 — 19/19; выпуск на живой сайт — `Publish site`, run 51245005051.
- Проблема: пакеты шаблонов (движок legacy-theme и отдельные рендереры) держали тексты в коде: VORTEX LABS 48 из 51 текста главной, FORGELINE 68 из 107 и т. д.
- Решение — общий слой `src/catalogue/own-texts.ts`, без правки шаблонов: дерево секции обходится после рендера, текст без своего поля получает ключ из самого текста, слова владельца — `props.ownTexts[ключ][язык]`. На холсте набирается прямо на странице, в панели — «Остальные тексты блока» (`OwnTexts.tsx`), с возвратом к тексту шаблона. Next-экспорт получает шаг `own-texts.mjs` только у проекта с такими правками; нетронутый экспорт байт-в-байт прежний (эталоны без изменений).
- Не предлагаются: тексты из данных, меню, форм и полей секции (правятся там), цены, надписи, которые переписывает скрипт страницы (счётчик корзины и т. п.) — список найден прогоном всех шаблонов в браузере.
- Осталось без поля: служебные надписи движка (ссылка «Перейти к содержанию», переключатель языка, согласие в форме, «© год»).
- Одинаковые тексты одной секции меняются вместе. Откат: `git revert -m 1 <merge-commit>` отдельным PR в `source`; проекты с правками откроются с текстами шаблона.

## Форма HTML-экспорта больше не говорит «спасибо», если отправлять некуда (2026-12-23, ветка `fix/form-honest-status`)
- PR #118 смержен (`ed150f1`). Владелец (2026-12-23) на вопрос о форме, доступности и их эталонах: «Разрешаю все доделать самому, то что не требует мое участие и придерживаться плана ТЗ».
- `src/export/assets/site.js`: без endpoint и без email форма показывает «Форма не подключена — свяжитесь по контактам на странице» (en/ru/id/zh, те же слова, что в Lead contract). В демо и предпросмотре приложения (`data-demo-search`) остаётся показ готового пути. PHP, Next и формы с endpoint/email работают как раньше.
- Export Doctor: код `html.fake-success` → `html.not-connected`, уровень critical сохранён (публикация по-прежнему блокируется).
- Эталон `live-export.json`: 1048 хешей (262 шаблона × html/php/next/php-update). Без `GOLDEN_UPDATE`: новый хеш записан только там, где подстановка прежнего `site.js` в тот же экспорт даёт прежний одобренный хеш, то есть ничего другого не изменилось.
- Откат: `git revert -m 1 <merge-commit>` отдельным PR в `source`.

## Доступность шаблонов, WCAG 2.1 AA (2026-12-23, ветка `fix/a11y-templates`)
- PR #119 (честный статус формы) смержен: `d1dc06b`. Живой сайт: `main` `456dc16` = `source` `ed150f1`; проверено на baddysitebuilder.com — вшитый текст VORTEX LABS меняется, ошибок нет.
- Разрешение владельца на эталоны — то же, что для формы («Разрешаю все доделать самому…»).
- Исправлено 34 шаблона (правки в их файлах, без «накладок»): контраст — оттенок от цвета шаблона через `color-mix(var(--…))` или тёмный текст на ярком фоне, поэтому цвет, выбранный владельцем сайта, продолжает работать; имена кнопок содержат видимый текст; прокручиваемые блоки доступны с клавиатуры; у ползунков есть подписи; закрытые меню AURELIA не ловят фокус; карточка блюда AZULEJO MAR открывается отдельной кнопкой (Enter и пробел), а не кнопкой внутри кнопки.
- Проверено axe шире переписи: все страницы и внутренние экраны, телефон и компьютер, EN и RU. Вид до/после сверен по снимкам.
- Не тронут PRISM BEAUTY (правило владельца): осталось расхождение имени кнопок.
- Эталоны без `GOLDEN_UPDATE`, адресно: `source-ahead.json` — 25 шаблонов (`siteEn`, то есть данные, не изменились ни у одного), `live-html.json` — 11, `live-export.json` — те же 11; ещё 20 дайджестов в `tests/main-port-*.test.ts`. Любой другой изменившийся шаблон остановил бы обновление. `public/<шаблон>/` совпадает с файлами шаблонов.
- **Найдено:** `scripts/benchmark-smoke.mjs` открывает экспорт из подпапки без его CSS/JS/фото; с фото LCP на медленном телефоне выше 2500 мс у 6 из 13 шаблонов. Исправление измерителя и скорости — отдельный PR `fix/benchmark-real-assets`. Честная перепись — 269/301; ещё 30 — только декоративные цифры core, 1 реальное замечание у `b2b-ferroline-systems`, 1 — PRISM BEAUTY. Подробно — `docs/BENCHMARK.md`.
- `commerce-room` и `commerce-terrain` не входили в список 36, но их эталоны обновлены: общий скрипт магазинов `legacy/commerce/browser.js` получил атрибут `role`.
- `tests/benchmarks/a11y-templates-baseline.json`: у всех 13 — 0, новое нарушение теперь валит проверку.
- Откат: `git revert -m 1 <merge-commit>` отдельным PR в `source`.

## Выпуск 2026-12-23, Run #69
- PR #120 (доступность) смержен: `cf68f6c`, CI `source` Run #383 — успех. Publish Run #69: первая попытка упала на нестабильной проверке `main` `sprint-smoke.mjs:26` (SPRINT не менялся), перезапущено только это задание — успех. `main` = `7a0e715`.
- Живой сайт: 24 изменённые демо-страницы совпадают с `source` побайтно; SOLSTICE PULSE открывается в редакторе с новым цветом, ошибок страницы нет; новая проверка формы в сборке.
- **Ждёт решения владельца:** скорость 6 шаблонов на телефоне (главное фото грузится поздно и тяжёлое) — нужны их эталоны. Исправленный измеритель лежит в ветке `fix/benchmark-real-assets` (`46d6317`), не в `source`: без ускорения он справедливо валит порог 2500 мс.

## Скорость шаблонов на телефоне (2026-12-23, ветка `fix/template-photo-speed`)
- Владелец разрешил («Разрешаю») обновить эталоны семи шаблонов: arcline, prism-flow, aura-skyline, azulejo-mar, aurelia-medical, solstice-pulse (скорость) и b2b-ferroline-systems (надпись), смержить и опубликовать.
- `src/catalogue/first-photo.ts`: экспорт первым называет главное фото (`preload`), фото владельца заменяет фото шаблона; в редакторе подсказки нет. Тест `tests/first-photo.test.ts`.
- Нижние фото AURELIA и AZULEJO грузятся при прокрутке. Главные фото пережаты: AURELIA 223→141 КБ, SOLSTICE 356→169, PRISM FLOW 302→135, AURA SKYLINE 390→265.
- ARCLINE и AZULEJO: первая страница показывается сразу, анимация появления осталась при переходах. AZULEJO: строка статуса на узком телефоне сразу в два ряда, без прыжка.
- FERROLINE: блок «Illustrative case study» светлый вместо тёмного — цвет акцента не может быть читаем и на светлом, и на тёмном, а стиль надписи задаёт `src/core`.
- Измеритель `scripts/benchmark-smoke.mjs` исправлен (раньше без CSS/JS/фото). Порог не менялся.
- Эталоны адресно, без `GOLDEN_UPDATE`: 6 в `source-ahead.json`, 1 (FERROLINE) в `live-catalogue.json`, `live-html.json` и `live-export.json`, 9 дайджестов страниц и 2 дайджеста фото в `tests/main-port-*.test.ts`.
- Откат: `git revert -m 1 <merge-commit>` отдельным PR в `source`.

## Выпуск 2026-12-23, Run #70
- PR #122 (скорость, FERROLINE) смержен: `7be0645`, CI `source` Run #387 — успех, Publish Run #70 — успех с первой попытки. `main` = `775b9d5`.
- Живой сайт: 10 изменённых файлов демо совпадают с `source` побайтно; AZULEJO MAR и PRISM FLOW открываются в редакторе, все фото на месте, ошибок нет.

## Имена кнопок PRISM BEAUTY (2026-12-24, ветка `fix/prism-button-names`)
- Владелец: «Да на SQLite, Studio plan и PRISM BEAUTY, делай».
- «Quick Add» и корзина называются для экранного диктора так же, как написано; вид не изменился. axe: 0 замечаний на всех страницах (телефон EN, компьютер RU).
- Эталоны: только `prism-beauty` в `live-html.json` и `live-export.json`. Демо и пример HTML-экспорта пересобраны их скриптами.
- «Studio plan»: проверено — в экспорте уже «Pro plan» (исправлено раньше), правка не нужна.

## §8 SQLite: безопасный журнал (2026-12-24, ветка `fix/php-sqlite-journal`)
- Разрешение владельца: «Да на SQLite, Studio plan и PRISM BEAUTY, делай». Блокер §8 закрыт.
- `bootstrap.php`: WAL только на SQLite с известным исправлением WAL-reset (3.44.6, 3.50.7, 3.51.3+, кроме отозванной 3.52.0); иначе rollback-journal. Патч дистрибутива по номеру версии не виден, поэтому такая сборка считается неисправленной.
- База, оставленная в WAL прежним экспортом, переводится при первом свободном запросе; если занята — запрос ждёт не больше 250 мс, данные не трогаются, попытка повторится.
- /admin → Backups показывает режим журнала. Ядро PHP-экспорта — 1.1.1, обновляется обычным `apply-update.php`.
- Ограничение: в rollback-journal запись ненадолго ждёт читателей (раньше не ждала).
- Проверено на PHP 8.3.6 + SQLite 3.45.1: 8 процессов, 320 заявок, старт со старой WAL-базы — все записаны, `integrity_check` ok. Обновление живых сайтов по SSH — проверка владельца (OWNER-FINAL, п. 2).
- Уже скачанные PHP-сайты защищаются только после обновления новым экспортом.
- Эталоны: 524 хеша php/php-update в `live-export.json`, каждый принят только там, где возврат старых `bootstrap.php`, `admin.php` и номера ядра даёт прежний хеш; HTML и Next (524) не изменились. В `tests/helpers/stage5-undo.json` добавлены те же куски.

## Выпуск 2026-12-24, Run #71
- PR #124 (PRISM BEAUTY) `3b08406`, PR #125 (§8 SQLite) `41ff530`; CI `source` Run #395 и Publish Run #71 — успех. `main` = `0c9abf3`.
- Первый прогон #124 упал: проверка `main` ищет имя «Корзина (1)». Имя сохранено скрытым текстом, проверка не менялась.
- Живой сайт: изменённые демо и пример PRISM BEAUTY совпадают с `source` побайтно, новый код PHP-экспорта загружается редактором, ошибок нет.

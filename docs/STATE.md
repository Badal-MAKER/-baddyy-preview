# STATE — эстафетная палочка Codex ↔ Claude Code

> Живой GitHub (`git log`, PR, CI) главнее этого текста. При расхождении верь GitHub и обнови этот файл.
> Протокол работы — `AGENTS.md` / `CLAUDE.md`. Стратегия и правила владельца — `docs/HANDOVER.md` (его раздел 7 архивный).

**Обновлено:** 2026-12-18 — Claude Code (облачная сессия)

**Статус:** Этап 1 закрыт. Stage 2.2 пилот chroma-live смержен (PR #65, Run #258 18/18). Открыты отдельные PR без merge: 2.7 (число шаблонов), 2.5 (publish dry-run + защита от гонки), 2.3 (остальные 10 main-port в бинарные JPEG). ЖЁСТКИЙ РЕЛИЗНЫЙ БЛОКЕР §8 (SQLite WAL-reset).

## Живые SHA (проверено `git ls-remote` в момент обновления)
- `source` = `f511f131f222a3ab3fa817fa9be33cb9fb3e9ad3`
- `main`   = `9218f7315e23042551a7f4ed87eb204c974b0553` (не трогать)
- PR #54 закрыт без merge, ветка `feat/pr54-budget-and-card-alt` = `e779641…` (сохранена)

## Закрытые PR и CI (Stage 1)
| PR | Часть | Merge-коммит в `source` |
|---|---|---|
| #55 | 1B Next.js JSON fail-closed | `0a4bd9cc83e2c99eacb30bebc5afe4b06b41d4af` |
| #56 | 1C заявки >20k без тихого удаления | `f86fec2a599246b4e4a19630376f5ae0572b6ef1` |
| #57 | 1D SQLite WAL backup/restore | `f2cec29ede4fe7bc7416c29e60757c1522e04041` |
| #58 | 1E защита сохранений, вкладки, квота | `0a6294c298975c81152aa1285b952d87f5105eae` |
| #59 | 1F.2–1F.4 AZULEJO MAR, SOIRÉE, ARCLINE | `8462eaedbfc165ce1bc557962e33dcef1d54c46a` |
| #60 | 1F.1 бюджет главной (реестр + lazy builders) | `2f263ee99d22eb02398df3a015e455221f46b8db` |
| #61 | 1F.3 release-smoke «All 300 → 301 templates» (`scripts/stage-site.mjs`) | `9fe06094098afe3ef27b60c55564199d9dbc9a20` |
| #62 | 1F.5 PR smoke: transfer-smoke ×2 + PR release-smoke ×2 на `pull_request` | `cccb4504cc131c9a021350918edc9acbf7347c8d` |
| #63 | docs: эстафета (HANDOVER, STATE, AGENTS = CLAUDE) | `5cbff33835129910a677449e7112797176985a93` |
| #64 | 1C архив лидов Next.js (25k/20k, `WB_LEADS_ACTIVE_MAX`), 262 Next-SHA golden | `6ece02320cdadb563a524dbb7c43b3f08b104ac8` |
| #65 | 2.2 пилот chroma-live: 10 JPEG бинарно + Vite `?inline`, golden 0 diff | `f511f131f222a3ab3fa817fa9be33cb9fb3e9ad3` |

- Post-merge CI на `f511f13…` (после PR #65): Run #258 — **18/18 success** — https://github.com/Badal-MAKER/-baddyy-preview/actions/runs/50392574350

- Post-merge CI на `6ece023…` (после PR #64): Run #255 — **18/18 success** (вкл. server-smoke ×4 и main server-export next / next --sprint) — https://github.com/Badal-MAKER/-baddyy-preview/actions/runs/50386826206

- Post-merge CI на `5cbff33…` (после PR #63): Run #252 — **18/18 success** — https://github.com/Badal-MAKER/-baddyy-preview/actions/runs/50366838066
- Post-merge CI на `cccb450…` (после PR #62): Run #250 — **18/18 success** (job `PR release-smoke` на push пропускается по замыслу) — https://github.com/Badal-MAKER/-baddyy-preview/actions/runs/50354441796
  - transfer-smoke Chromium: `Home: 1.60 MB` (≤ 1 700 000, assert прошёл); WebKit: `1.49 MB`. Точные байты при успехе скрипт не печатает.
  - release-smoke Chromium и WebKit — success.
- Предыдущий: Run #246 на `9fe0609…` (после PR #61) — 18/18: https://github.com/Badal-MAKER/-baddyy-preview/actions/runs/50346675941

## Открытые PR и ветки
- **#54** — ЗАКРЫТ без merge 2026-12-18 (владелец): «Superseded by PR #59 (localized alt) and PR #60 (home budget reduced to 1.60/1.49 MB without raising HOME_BUDGET).» Ветка `feat/pr54-budget-and-card-alt` сохранена (`e779641…`).
- **#64** `fix/1c-leads-archive` — СМЕРЖЕН (merge commit `6ece023…`), ветка сохранена.
- **#65** `feat/2.2-pilot-chroma-live-binary-assets` — СМЕРЖЕН (`f511f13…`), ветка сохранена.
- Открыты без merge (каждый от `f511f13…`): `feat/2.7-single-source-catalogue-count`, `ci/2.5-publish-dry-run-and-race-guard`, `feat/2.3-main-port-binary-assets`. Все три правят `docs/STATE.md` → при merge второго и третьего возможен тривиальный конфликт в этом файле.

## Открытые хвосты
1. **1C — архив заявок.** Решения владельца 2026-12-18: (а) порог 25 000 активных / перенос до 20 000, `WB_LEADS_ACTIVE_MAX` (целое ≥ 10, иначе 25 000) — ОДОБРЕНО; (б) точечное обновление 262 Next-SHA в `tests/golden/live-export.json` — ОДОБРЕНО и выполнено (html/php/php-update — 0 diff, 4 записи вне дампа не тронуты); (в) межпроцессная блокировка НЕ добавляется — **задача Stage 5** (multi-process / горизонтальное масштабирование: несколько процессов Next на одном `data/` сейчас не защищены, блокировка — внутри процесса).
2. **⛔ ЖЁСТКИЙ РЕЛИЗНЫЙ БЛОКЕР до публикации `source → main` — SQLite WAL-reset (ТЗ §8).** Факт (changelogs.ubuntu.com, archive.ubuntu.com, 2026-12-18): CI — PDO `sqlite_version()=3.45.1`, `libsqlite3-0 3.45.1-1ubuntu2.11`; исправление «Fix WAL-Reset corruption race (LP: #2171337)» было в `2.10`, откатано в `2.11`, отсутствует в `2.12` (текущая noble-updates/noble-security), возвращено в `2.13` — пока только `noble-proposed`. Нужно `libsqlite3-0 ≥ 3.45.1-1ubuntu2.13` из -updates (или SQLite 3.51.3+/3.53.0+). Отдельный риск: `src/export/assets/php/bootstrap.php:412–418` судит только по номеру `3.45.1` и не отличает пропатченную сборку Ubuntu от непропатченной. Альтернатива перед релизом, если `2.13` не выйдет в -updates: отдельный PR с переключением на rollback journal (golden PHP — с решением владельца).
3. **Защита ветки `source`** (опционально; required status checks: build, transfer-smoke ×2, PR release-smoke ×2) — настройка репозитория, решает владелец.
4. **Stage 1** — закрыт по коду и CI (Run #250, 18/18). Формальная приёмка — решение владельца.
5. **Этапы 2–7** (HANDOVER §3) — только после приёмки Stage 1 и отдельной команды. Для каждого пункта вести запись «требование → проверка → доказательство → статус».
6. **Stage 2 — разведка (read-only, 2026-12-18):**
   - **2.1 register.js.** В `main` 7 файлов `assets/*/register.js` покрывают 10 шаблонов: chroma → chroma-live; luxury → aura-skyline, solaris-riviera; medical → lumin-dental, medcore-tech, solis-med; nova → nova-pulse-landing; prism → prism-flow; soiree → soiree-atelier; valmont → valmont-palace. Они дают редактируемые секции (`data-wb-section`), привязки полей и форм к редактору. В `source` все 11 `main-port` регистрируются общим `main-port/index.ts`, но полноценный runtime с привязками (260 строк, `data-wb-section`) есть только у `soiree-atelier`; у остальных 10 runtime — 20 строк (статический HTML, без `data-wb-section`). **Уточнено владельцем 2026-12-18:** «10» — это именно 10 шаблонов `main-port` со статичной 20-строчной заглушкой против 260-строчного runtime у `soiree-atelier`: 9 шаблонов из `main` с `register.js` (без привязок в `source`) + `forma-atelier` (в `main` нет `register.js`, переносить не из чего).
   - **2.2 пилот chroma-live.** `assets.ts` = 10 JPEG (expo-hall 408 КБ, venue-atrium 442 КБ, main-stage 394 КБ, 4 спикера 97–119 КБ, 3 аватара ~9 КБ): base64 2 255 364 Б, бинарно 1 691 516 Б (−25 %, −564 КБ). Ассеты идут в модель проекта `site.assets[].data` (схема `src/core/schema.ts:186–190`, base64 — ZERO DIFF ядра), экспорт пишет файлы из неё (`src/export/files.ts:72`). Безопасный путь без правки ядра: держать JPEG бинарными в репозитории, а в ленивом загрузчике runtime читать их и отдавать в модель тот же base64 → `site.json`, все 4 экспорта и `assemble-publish.mjs` получают те же байты, ожидаемый golden diff = 0 (`live-export`, `source-ahead` по chroma-live). Офлайн-HTML собирается захватом в браузере по http (`checks/build-offline-catalogue.mjs`), не по `file://` → данные встраиваются как раньше; проверить `workspace-smoke + standalone` локально (на PR не идёт). HOME_BUDGET не меняется: `mp-assets-chroma-live` — ленивый чанк (2 255 899 Б, gzip 1 699 781 Б), на главной не грузится. Выигрыш по передаче ≈ 0 (JPEG не сжимается gzip), выигрыш — размер репозитория/диска и парсинг JS. Риск: JPEG не класть в `/assets/photos/` — `lazy-photos-smoke` считает эти запросы, а в `photo-map.json` у chroma-live `[]`.
7. **Stage 2.5 — PR `ci/2.5-publish-dry-run-and-race-guard` (без merge):** `publish-site.yml` — новый `target = dry-run` (та же сборка, те же проверки, сборка поверх `main` и release-smoke, ключ лицензии если задан; коммит только локально, в summary — что изменилось бы, push нет); шаг `base` запоминает SHA `main` при checkout; перед push в `main` — `git fetch --depth=1 origin main` и сравнение: сдвинулся → `::error::main moved from X to Y … re-run Publish site`, exit 1 (в dry-run — warning); `--force` для `main` нет, `site-preview` как раньше. Проверено: YAML, actionlint 1.7.12 — 0 замечаний; имитация шага на локальном git (dry-run без сдвига/со сдвигом, main со сдвигом → отказ без push, main без сдвига → push). Реальная публикация не запускалась. Golden 0 diff.
   **Разведка (было):**  (read-only, 2026-12-18): сборка `source → main`.**
   - Publish site #63 (`bf48eca`, target main, 2026-12-12 07:41): все проверки и release-smoke на собранном сайте прошли, упал шаг «Commit and push» — `! [rejected] HEAD -> main (fetch first)`. Причина: пока шёл прогон (~9 мин), в `main` напрямую пушились коммиты владельца (07:37–07:51: SOLARIS RIVIERA/AURA SKYLINE, luxury-правки). Workflow берёт `main` один раз (`fetch-depth: 1`) и пушит без повторной сборки — гонка.
   - #62 (`aa4cdaa`): упал `checks / main export-corpus` — `page.setContent: Timeout 10000ms` у archive-objects, vibe-cart, neo-labs (278/281). Флейк тяжёлых шаблонов; сейчас `main export-corpus` зелёный в каждом push CI (Run #255).
   - #61 (`ab3ae31`): отменён через 20 с (ручная отмена/перезапуск), не ошибка.
   - Сухой прогон локально 2026-12-18 (без push): `assemble-publish.mjs` поверх текущего `main` `9218f73` + legacy `0b4615f` — успех (kept 214 prev-release, pruned 1); `main checks/release-smoke.mjs` на собранном сайте (Chromium) — успех. Итог дерева: 36 изменённых, 197 новых, 1 удалённый файл. Отличие от CI: ключ лицензии dev, только Chromium, сборка с веткой 2.2.
   - Что чинить (узкий PR, решение владельца): (а) режим `target = dry-run` — та же сборка и проверки, но без push (артефакт с деревом); (б) перед push — `git fetch origin main` и проверка, что `main` не сдвинулся, иначе понятная ошибка «main moved, rerun» (без force); (в) правило: не пушить в `main` вручную во время Publish. Опционально: retry/таймаут для export-corpus — только отдельно и без ослабления проверок.
8. **Stage 2.7 — PR `feat/2.7-single-source-catalogue-count` (без merge):** `scripts/stage-site.mjs` — `catalogueCount()` = ключи `photo-map.json` минус `HIDDEN_TEMPLATES` (`archive-objects`, если не задан `VITE_ARCHIVE_OBJECTS` — как в `src/catalogue/index.ts`), сейчас 301; три регулярки → `\d{3}`. Проверено: staging `main/checks` старой и новой версией побайтно идентичен, меняются ровно 8 мест (3 «All N templates», 1 «1–6 of N», 4 «.size, N)»). Тест `tests/catalogue-count.test.ts`: число = видимым шаблонам `TEMPLATES`, множество ключей `photo-map.json` = множеству id, текущее значение 301. vitest 2445 passed / 6 skipped, typecheck, lint, build ✓, golden 0 diff.
   **Разведка (было):**  (read-only, 2026-12-18): единый источник числа шаблонов.**
   - В `source` число зашито в одном месте: `scripts/stage-site.mjs:16` `CATALOGUE_COUNT = 301` + три регулярки (строки 62–64) с перечнем старых чисел `26[4-9]|27x|28x|29x|300`, которые приходится расширять при каждом росте каталога (PR #61).
   - В `main` эти числа стоят в 8 местах проверок: `release-smoke.mjs` (55, 314, 653 «All 300 templates»; 404 «1–6 of 300»; 305 `.size, 300)`), `build-offline-catalogue.mjs:39`, `capture-catalogue.mjs:52`, `export-corpus.mjs:34` (`.size, 280)`). Все 8 сейчас переписываются регулярками на 301; `main` не трогаем.
   - Фактический источник правды — список шаблонов каталога в сборке (`api.b5` в prod, его читает `lazy-photos-smoke`); `src/catalogue/photo-map.json` = 302 ключа = 301 видимый + скрытый `archive-objects`.
   - Предложение (самый узкий PR, только `scripts/stage-site.mjs` + 1 тест): считать `CATALOGUE_COUNT` из каталога (ключи `photo-map.json` минус скрытые), регулярки заменить на `\d{3}` в тех же трёх шаблонах (совпадают ровно те же 8 мест в `main`), плюс vitest: вычисленное число = числу видимых шаблонов реестра. Golden не затрагивается.
9. **2026-12-19 — анализ остатка Этапа 2 и §8:**
   - **2.6 PR `ci/2.6-billing-worker-checks` (без merge):** у Worker биллинга (`workers/billing`, 601 строка) был 1 node-тест (`check-webhooks.mjs`, 4 теста), и его не запускали ни CI, ни vitest; миграции 0006/0007 не применял ни один тест. Добавлено: `check-migrations.mjs` (цепочка 0001…0007 без пропусков на чистой БД; каждая таблица из SQL Worker существует; число `?` в позиционных `INSERT … VALUES` = числу столбцов) и `check-webhook-guards.mjs` (RevenueCat без секрета → 401, чужое окружение → 400 без записи, 405/404; возвраты Paddle по порядку событий, старая доставка не перетирает). Мутационно проверено: лишний `?`, неверная таблица, снятое условие `event_ms<?` — тесты падают. Job `billing-worker` в `source-build.yml` (PR и push, без npm install). Код Worker не менялся → выпуск биллинга не требуется.
   - **Аудит Worker (только чтение), решение владельца:** (а) `Authorization` RevenueCat сравнивается обычным `===` — заменить на сравнение за постоянное время; (б) события RevenueCat из незнакомого стора (не APP_STORE/PLAY_STORE) получают 400 → бесконечные повторы у провайдера; лучше 204 с записью события без снимка. Оба — правка кода Worker = отдельный выпуск биллинга. Фактическую версию развёрнутого Worker из сессии проверить нельзя (Cloudflare вне сети); предложение: эндпоинт `/version` с SHA сборки — тоже релиз биллинга.
   - **2.4 `photos.js` — только разведка:** 44 файла, 31,8 МБ base64. В production они уже НЕ в бандле: `build/external-photos.ts` вырезает base64 WebP в `assets/photos/<sha256>.webp` и оставляет заглушки, грузятся по требованию. Значит перенос в бинарные файлы даёт только размер репозитория (~−8 МБ), трафик и HOME_BUDGET не меняются. Риск выше, чем у main-port: модули разной формы (строки с `data:`-префиксом, объекты, `{width,height,data}`, склеенные `'…' +`), а плагин распознаёт только модули без `import` — простой `?inline` выключит внешние фото и раздует главный бандл. Нужен отдельный дизайн плагина (читать `photos/*.webp` по манифесту) и пилот на 1 модуле. Рекомендация: после 2.3, отдельным решением.
   - **2.1 — рекомендация:** 10 статичных runtime `main-port` не дописывать по одному (у soiree-atelier 260 строк ручной разметки секций) — это задача Этапа 3 (тонкий TemplateAdapter + стабильные id). Сделать их первыми пилотами адаптера `legacy-theme`.
   - **§8 перепроверка 2026-12-19 (archive.ubuntu.com):** noble-updates и noble-security — `libsqlite3-0 3.45.1-1ubuntu2.12`, noble-proposed — `2.13`. Блокер остаётся. Запасной путь (rollback journal при SQLite < 3.51.3 без известного патча) меняет `bootstrap.php` → golden PHP/PHP-update — только с решением владельца.
## Блок эстафеты
- **Последний агент:** Claude Code (облачная сессия), 2026-12-18
- **Ветка:** `feat/2.2-pilot-chroma-live-binary-assets` (от `source` `6ece023…`)
- **PR:** в `source`, без merge (номер — см. GitHub)
- **HEAD:** последний коммит ветки (см. `git log`)

**Stage 2.3 — PR `feat/2.3-main-port-binary-assets` (без merge)**
- Остальные 10 `main-port/*/assets.ts` → бинарные файлы в `<шаблон>/assets/` (НЕ `/assets/photos/`): 57 файлов (JPEG, WebP, WOFF2, TTF, 1 SVG). Base64 каждого файла проверен на каноничность до записи.
- Загрузка: Vite `?inline` → тот же base64 (проверка префикса `data:<mime>;base64,`); `forma-atelier/icons.svg` — через `?raw` + base64 в коде (Vite инлайнит SVG URL-кодированием, не base64). `src/core/*` не тронут.
- `vite.config.ts`: общий `manualChunks` — `assets/*?inline|?raw` остаются в своих ленивых чанках `mp-assets-<id>`.
- Тест `tests/main-port-binary-assets.test.ts` — все 11 шаблонов: sha256(JSON(ASSETS)) = значению до переноса, число ассетов, каждый data = байты файла.
- Репозиторий: 10 модулей 11 141 444 Б base64 → 8 352 500 Б бинарно + 14 761 Б модулей (−2 774 183 Б, −24,9 %). С пилотом 2.2: −3 338 000 Б.
- Сборка: те же 168 файлов в `dist/assets`, чанки `mp-assets-*` ±0,3 КБ (обёртка; forma-atelier −185 Б), отдельных бинарных файлов нет.
- Локально: golden 0 diff (`catalogue-export` зелёный), vitest 2453 passed / 6 skipped, typecheck, lint 0 ошибок, build ✓, `lazy-photos-smoke chromium` — Home 1.60 MB, 301 шаблон ✓.

**Что уже сделано и проверено (2.2 пилот chroma-live)**
- 10 JPEG вынесены из base64 в `src/catalogue/main-port/chroma-live/assets/*.jpg` (НЕ `/assets/photos/`); round-trip base64 → файл → base64 побайтно совпал для всех 10.
- `assets.ts` (2 256 065 Б → ~2 КБ) импортирует их через Vite `?inline` и отдаёт в `site.assets` тот же base64 (проверка префикса `data:image/jpeg;base64,`, иначе ошибка). `src/core/*` и схема не тронуты.
- `vite.config.ts`: `manualChunks` относит `assets/*.jpg?inline` к тому же ленивому чанку `mp-assets-chroma-live` (иначе они ушли бы в runtime-чанк).
- Тест-страж `tests/main-port-binary-assets.test.ts`: sha256(JSON(ASSETS)) = значению до пилота; каждый data = байты файла.
- Локально: `catalogue-export` зелёный, `git diff tests/golden` = 0; vitest 2443 passed / 6 skipped; typecheck ✓; lint 0 ошибок (1 старое предупреждение); build ✓.
- Сборка: чанк `mp-assets-chroma-live` 2 255 899 → 2 256 096 Б (+197 Б обёртка), gzip 1 699 781 → 1 699 912 Б; отдельных .jpg в `dist/assets` нет.
- `lazy-photos-smoke chromium`: Home 1.60 MB (без изменений), 301 шаблон с фото по требованию ✓. WebKit — только в CI.

**Что НЕ успели / блокеры**
- `workspace-smoke + standalone`, `server-smoke`, `main-checks` идут только на push (после merge).
- §8 SQLite WAL-reset — блокер публикации.

**Точный следующий шаг**
- PR #65 (2.2) — ждёт решения владельца по merge. Разведка 2.5 и 2.7 записана выше (пункты 7–8).
- Решение владельца по merge PR 2.2; затем 2.3 (остальные 10 `assets.ts` тем же способом).

## Запреты
- `main` — не трогать. PR #54 — не трогать.
- `src/core/*` и `tests/golden/live-*.json` — zero diff без отдельного разрешения; `GOLDEN_UPDATE=1` запрещён.
- `HOME_BUDGET` не выше 1 700 000 байт, в том числе через переменные среды; проверки не ослаблять.
- Merge — только по явной команде владельца, методом merge commit. Ветки не удалять.

## Stage 3.2 — TemplateAdapter pilot (ветка `feat/3.2-template-adapter-pilot`, 2026-12-19 UTC)
- Пилот: `chroma-live` (main-port, legacy-theme). Адаптер `src/catalogue/main-port/adapter.ts` (~90 строк, общий для всех main-port): Kit-манифест `kit.json` + универсальный `KIT_DOM_BRIDGE`; подключение — 3 строки в `runtime.ts` шаблона и необязательный параметр в `makeMainPortRenderer`.
- `kit.json` строит `node scripts/build-kit-manifest.mjs <id> --stable-only --write` (скрипт научен main-port): 108 текстов только со стабильными ключами (81 `data-i18n` + 27 `sel:`), 5 фото-слотов статичной разметки, 10 цветовых переменных, 5 разделов (home/schedule/speakers/venue/tickets — скрытие по стабильному `data-route`).
- Ноль diff: мост и скрипты выводятся только в редакторе или после правок; экспорт нетронутого шаблона HTML/PHP/Next побайтно = `ae0617e` (дайджесты закреплены в `tests/main-port-adapter.test.ts`). `src/core/*` и `tests/golden/*` — 0 diff.
- Не входит (честные пробелы): формы (нужна `site.forms` → меняется `tests/golden/source-ahead.json` → отдельный PR с одобрением golden); фото, которые подставляет скрипт страницы (карточки спикеров); тексты, генерируемые из JS-данных (расписание).

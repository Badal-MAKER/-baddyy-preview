# STATE — эстафетная палочка Codex ↔ Claude Code

> Живой GitHub (`git log`, PR, CI) главнее этого текста. При расхождении верь GitHub и обнови этот файл.
> Протокол работы — `AGENTS.md` / `CLAUDE.md`. Стратегия и правила владельца — `docs/HANDOVER.md` (его раздел 7 архивный).

**Обновлено:** 2026-12-18 20:45 UTC — Claude Code (облачная сессия)

**Статус:** Этап 1 закрыт по коду и CI. 1C-архив — ветка `fix/1c-leads-archive`, PR в `source` открыт (без merge), golden обновлён точечно по решению владельца. ЖЁСТКИЙ РЕЛИЗНЫЙ БЛОКЕР §8 (SQLite WAL-reset). Этапы 2–7 — после приёмки.

## Живые SHA (проверено `git ls-remote` в момент обновления)
- `source` = `5cbff33835129910a677449e7112797176985a93`
- `main`   = `9218f7315e23042551a7f4ed87eb204c974b0553` (не трогать)
- PR #54   = `e779641b4d9ae4d02304db88c61782f9487dcb0a` (не трогать, не мержить)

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

- Post-merge CI на `5cbff33…` (после PR #63): Run #252 — **18/18 success** — https://github.com/Badal-MAKER/-baddyy-preview/actions/runs/50366838066
- Post-merge CI на `cccb450…` (после PR #62): Run #250 — **18/18 success** (job `PR release-smoke` на push пропускается по замыслу) — https://github.com/Badal-MAKER/-baddyy-preview/actions/runs/50354441796
  - transfer-smoke Chromium: `Home: 1.60 MB` (≤ 1 700 000, assert прошёл); WebKit: `1.49 MB`. Точные байты при успехе скрипт не печатает.
  - release-smoke Chromium и WebKit — success.
- Предыдущий: Run #246 на `9fe0609…` (после PR #61) — 18/18: https://github.com/Badal-MAKER/-baddyy-preview/actions/runs/50346675941

## Открытые PR и ветки
- **#54** — ЗАКРЫТ без merge 2026-12-18 (владелец): «Superseded by PR #59 (localized alt) and PR #60 (home budget reduced to 1.60/1.49 MB without raising HOME_BUDGET).» Ветка `feat/pr54-budget-and-card-alt` сохранена (`e779641…`).
- Ветка **`fix/1c-leads-archive`** (без PR — стоп на golden), см. блок эстафеты.

## Открытые хвосты
1. **1C — архив заявок.** Решения владельца 2026-12-18: (а) порог 25 000 активных / перенос до 20 000, `WB_LEADS_ACTIVE_MAX` (целое ≥ 10, иначе 25 000) — ОДОБРЕНО; (б) точечное обновление 262 Next-SHA в `tests/golden/live-export.json` — ОДОБРЕНО и выполнено (html/php/php-update — 0 diff, 4 записи вне дампа не тронуты); (в) межпроцессная блокировка НЕ добавляется — **задача Stage 5** (multi-process / горизонтальное масштабирование: несколько процессов Next на одном `data/` сейчас не защищены, блокировка — внутри процесса).
2. **⛔ ЖЁСТКИЙ РЕЛИЗНЫЙ БЛОКЕР до публикации `source → main` — SQLite WAL-reset (ТЗ §8).** Факт (changelogs.ubuntu.com, archive.ubuntu.com, 2026-12-18): CI — PDO `sqlite_version()=3.45.1`, `libsqlite3-0 3.45.1-1ubuntu2.11`; исправление «Fix WAL-Reset corruption race (LP: #2171337)» было в `2.10`, откатано в `2.11`, отсутствует в `2.12` (текущая noble-updates/noble-security), возвращено в `2.13` — пока только `noble-proposed`. Нужно `libsqlite3-0 ≥ 3.45.1-1ubuntu2.13` из -updates (или SQLite 3.51.3+/3.53.0+). Отдельный риск: `src/export/assets/php/bootstrap.php:412–418` судит только по номеру `3.45.1` и не отличает пропатченную сборку Ubuntu от непропатченной. Альтернатива перед релизом, если `2.13` не выйдет в -updates: отдельный PR с переключением на rollback journal (golden PHP — с решением владельца).
3. **Защита ветки `source`** (опционально; required status checks: build, transfer-smoke ×2, PR release-smoke ×2) — настройка репозитория, решает владелец.
4. **Stage 1** — закрыт по коду и CI (Run #250, 18/18). Формальная приёмка — решение владельца.
5. **Этапы 2–7** (HANDOVER §3) — только после приёмки Stage 1 и отдельной команды. Для каждого пункта вести запись «требование → проверка → доказательство → статус».
6. **Stage 2 — разведка (read-only, 2026-12-18):**
   - **2.1 register.js.** В `main` 7 файлов `assets/*/register.js` покрывают 10 шаблонов: chroma → chroma-live; luxury → aura-skyline, solaris-riviera; medical → lumin-dental, medcore-tech, solis-med; nova → nova-pulse-landing; prism → prism-flow; soiree → soiree-atelier; valmont → valmont-palace. Они дают редактируемые секции (`data-wb-section`), привязки полей и форм к редактору. В `source` все 11 `main-port` регистрируются общим `main-port/index.ts`, но полноценный runtime с привязками (260 строк, `data-wb-section`) есть только у `soiree-atelier`; у остальных 10 runtime — 20 строк (статический HTML, без `data-wb-section`). «10» = 9 шаблонов из `main` без привязок + `forma-atelier` (в `main` нет `register.js`, переносить не из чего).
   - **2.2 пилот chroma-live.** `assets.ts` = 10 JPEG (expo-hall 408 КБ, venue-atrium 442 КБ, main-stage 394 КБ, 4 спикера 97–119 КБ, 3 аватара ~9 КБ): base64 2 255 364 Б, бинарно 1 691 516 Б (−25 %, −564 КБ). Ассеты идут в модель проекта `site.assets[].data` (схема `src/core/schema.ts:186–190`, base64 — ZERO DIFF ядра), экспорт пишет файлы из неё (`src/export/files.ts:72`). Безопасный путь без правки ядра: держать JPEG бинарными в репозитории, а в ленивом загрузчике runtime читать их и отдавать в модель тот же base64 → `site.json`, все 4 экспорта и `assemble-publish.mjs` получают те же байты, ожидаемый golden diff = 0 (`live-export`, `source-ahead` по chroma-live). Офлайн-HTML собирается захватом в браузере по http (`checks/build-offline-catalogue.mjs`), не по `file://` → данные встраиваются как раньше; проверить `workspace-smoke + standalone` локально (на PR не идёт). HOME_BUDGET не меняется: `mp-assets-chroma-live` — ленивый чанк (2 255 899 Б, gzip 1 699 781 Б), на главной не грузится. Выигрыш по передаче ≈ 0 (JPEG не сжимается gzip), выигрыш — размер репозитория/диска и парсинг JS. Риск: JPEG не класть в `/assets/photos/` — `lazy-photos-smoke` считает эти запросы, а в `photo-map.json` у chroma-live `[]`.
## Блок эстафеты
- **Последний агент:** Claude Code (облачная сессия), 2026-12-18
- **Ветка:** `fix/1c-leads-archive` (от `source` `5cbff33…`)
- **PR:** нет — СТОП перед golden по правилу владельца
- **HEAD:** последний коммит ветки `fix/1c-leads-archive` (см. `git log`)

**Что уже сделано и проверено**
- PR #63 смержен (`5cbff33…`), Run #252 18/18; в `source` есть `docs/HANDOVER.md` (тело = md5 `7cb518ee…`), `docs/STATE.md`, `AGENTS.md` = `CLAUDE.md`.
- 1C архив (TDD): `tests/next-lead-archive.test.ts` — 7 тестов, до правки 6 падали; после — зелёные (3 прогона подряд). Правка: `src/export/assets/next/{leads,lead-route,admin-csv,admin-page,admin-actions}.ts(x)`; обвязка `tests/security-hardening.test.ts` (только заглушка импорта).
- Оценка роста (тот же формат лида): 20k = 8,9 МБ / ~70 мс на обновление; 50k = 22 МБ / ~207 мс; 200k = 90 МБ / ~1 с; POST = 2 обновления + 1 чтение под одной блокировкой.
- Локально: typecheck ✓, lint 0 ошибок, build ✓, vitest 2431 passed / 6 skipped; падает только `catalogue-export` (golden).
- Golden diff (EXPORT_DUMP до/после, без GOLDEN_UPDATE): html 0, php 0, php-update 0; next — 262 шаблона, ровно 5 файлов в каждом (`app/(admin)/admin/actions.ts`, `app/(admin)/admin/leads.csv/route.ts`, `app/(admin)/admin/page.tsx`, `app/api/lead/route.ts`, `lib/leads.ts`), 1310 экземпляров, 0 добавлено/удалено.

**Что НЕ успели / блокеры**
- Решение владельца по порогу и по точечному обновлению 262 Next-SHA в `tests/golden/live-export.json`.
- SQLite WAL-reset (ТЗ §8) — read-only проверка.

**Точный следующий шаг**
- После «да» владельца: точечно обновить только Next-SHA 262 шаблонов в `tests/golden/live-export.json` (без GOLDEN_UPDATE=1, повторив EXPORT_DUMP-аудит), открыть PR `fix/1c-leads-archive` → `source` без merge, дождаться PR CI.

## Запреты
- `main` — не трогать. PR #54 — не трогать.
- `src/core/*` и `tests/golden/live-*.json` — zero diff без отдельного разрешения; `GOLDEN_UPDATE=1` запрещён.
- `HOME_BUDGET` не выше 1 700 000 байт, в том числе через переменные среды; проверки не ослаблять.
- Merge — только по явной команде владельца, методом merge commit. Ветки не удалять.

# STATE — эстафетная палочка Codex ↔ Claude Code

> Живой GitHub (`git log`, PR, CI) главнее этого текста. При расхождении верь GitHub и обнови этот файл.
> Протокол работы — `AGENTS.md` / `CLAUDE.md`. Стратегия и правила владельца — `docs/HANDOVER.md` (его раздел 7 архивный).

**Обновлено:** 2026-12-18 17:45 UTC — Claude Code (облачная сессия)

## Живые SHA (проверено `git ls-remote` в момент обновления)
- `source` = `9fe06094098afe3ef27b60c55564199d9dbc9a20`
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

- Post-merge CI на `9fe0609…`: Run #246 — **18/18 success** — https://github.com/Badal-MAKER/-baddyy-preview/actions/runs/50346675941
  - transfer-smoke Chromium: `Home: 1.60 MB` (≤ 1 700 000, assert прошёл); WebKit: `1.49 MB`. Точные байты при успехе скрипт не печатает.
  - release-smoke Chromium и WebKit — success (впервые после Run #228).

## Открытые PR
- **#62** `ci/1f5-pr-required-smoke` → `source`, HEAD `3263ea6c5db69e8cb637315895c086692aff401d`, open, не смержен. 1F.5: `transfer-smoke` ×2 и новый `pr-release-smoke` ×2 запускаются на `pull_request`; полная матрица push без изменений. PR CI Run #247 — success (7 мин 42 с): https://github.com/Badal-MAKER/-baddyy-preview/actions/runs/50350272952. Ждёт команды владельца на merge.
- **#54** — не трогать.
- **#63** `docs/shared-agent-state` → `source` — этот docs-PR, open, ждёт команды владельца на merge.

## Открытые хвосты
1. **1C — критерий архивирования заявок.** `slice(0, 20000)` убран (PR #56), но архивирование `leads.json` для больших и многоинстансных сайтов не спроектировано. Нужен отдельный критерий (порог, формат архива, чтение админкой/CSV, конкурентность).
2. **SQLite WAL-reset — проверить до Stage 2 и до любого выпуска.** CI: PHP 8.3.6, SQLite 3.45.1, Ubuntu `libsqlite3-0 3.45.1-1ubuntu2.11`. Наличие патча в этой сборке НЕ подтверждено (HANDOVER §8). По официальным данным: исправленная сборка 3.51.3+/3.53.0+ или подтверждённый патч ОС; иначе рассмотреть rollback journal. Без разрешения CI и зависимости не менять.
3. **Защита ветки `source`** (required status checks: build, transfer-smoke ×2, PR release-smoke ×2) — настройка репозитория, решает владелец.
4. **Приёмка Stage 1** — после merge PR #62 и post-merge 18/18.
5. **Этапы 2–7** (HANDOVER §3) — только после приёмки Stage 1 и отдельной команды. Для каждого пункта вести запись «требование → проверка → доказательство → статус».

## Блок эстафеты
- **Последний агент:** Claude Code (облачная сессия), 2026-12-18
- **Ветка:** `docs/shared-agent-state` (от `source` `9fe0609…`)
- **PR:** #63 https://github.com/Badal-MAKER/-baddyy-preview/pull/63 (open, без merge)
- **HEAD:** см. `git log` ветки `docs/shared-agent-state`

**Что уже сделано и проверено**
- PR #60 смержен (merge commit), Run #244: transfer-smoke ×2 зелёные, оставались 2 таймаута release-smoke.
- PR #61 смержен, Run #246: 18/18. Локально: typecheck ✓, lint ✓ (0 ошибок, 1 старое предупреждение), vitest 2426 passed / 6 skipped / 0 failed, release-smoke Chromium EXIT=0. Staged `release-smoke.mjs`: ровно 5 замен 300→301.
- PR #62 открыт, Run #247 success; новые PR-job-ы реально запускаются.
- Этот docs-PR: `docs/HANDOVER.md` (тело с 3-й строки побайтно = исходник, md5 `7cb518ee…`), `docs/STATE.md`, `AGENTS.md` = `CLAUDE.md`. В `dist/` и в `assemble-publish.mjs` не попадают: Vite публикует только `public/`, publish берёт `dist/` и checkout `main`.

**Что НЕ успели / блокеры**
- Merge PR #62 и PR #63 — ждут команды владельца.
- `/workspace/shared` в облачных сессиях Claude Code отсутствует. Файлы `BADDY_CODEX_CHECKPOINT.md` и `BADDY_1F1_*` не передавались. Источник правды теперь — этот файл и GitHub.
- WAL-reset (хвост 2) не проверен.

**Точный следующий шаг**
- По команде владельца: `gh api -X PUT repos/Badal-MAKER/-baddyy-preview/pulls/62/merge -f merge_method=merge -f sha=3263ea6c5db69e8cb637315895c086692aff401d`, затем дождаться post-merge CI на `source` (ожидается 18/18) и обновить этот файл.

## Запреты
- `main` — не трогать. PR #54 — не трогать.
- `src/core/*` и `tests/golden/live-*.json` — zero diff без отдельного разрешения; `GOLDEN_UPDATE=1` запрещён.
- `HOME_BUDGET` не выше 1 700 000 байт, в том числе через переменные среды; проверки не ослаблять.
- Merge — только по явной команде владельца, методом merge commit. Ветки не удалять.

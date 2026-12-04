# Исходный код webstudio Baddyy

Ветка `source` — исходный код приложения (React 19, Vite 7, TypeScript, Tailwind 4, Tauri 2, Capacitor 8).

- Происхождение: коммит `8a487f2` от 30.11.2026, ветка `claude/adoring-mendel-2cvlb2` репозитория `millennium-global-trade`, перенесён без изменений.
- Ветка `main` — опубликованная сборка (GitHub Pages). Изменения 1–4 декабря сделаны прямо в сборке `main` и в этот код ещё не перенесены.
- Сборка проверяется GitHub Actions: `.github/workflows/source-build.yml` (типы, линт, тесты, сборка веб-версии, артефакт `baddyy-web-dist`).

Команды: `npm ci`, `npm run dev`, `npm run build`, `npm run check`.

## Сверка с опубликованной сборкой (4.12.2026)
Код этой ветки не совпадает в точности ни с одной опубликованной сборкой:
- первая сборка `main` (`74b0ef4`, `index-C1PlZdjm.js`) содержит шаблоны, которых нет в этом коде: `b2b-ferroline-systems`, `b2b-waymark-freight`, `realestate-home-comparison`, `realestate-storage-units`, `shop-optical-frames`, `shop-outdoor-resale`;
- сборки начиная с `7929616` не содержат части функций этого кода (например, проверки «/admin не закрыт в robots.txt», диалога «Изменить URL», плашки «Экспорт ограничен»).
Перенос изменений начинается только после того, как найдена точная версия кода, из которой собирались сборки `main`.

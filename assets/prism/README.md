# PRISM FLOW catalogue integration

The adapter registers `prism-flow` in category `saas`, before the existing category entries, using Baddy's existing compatibility exports and lazy resource loader. It leaves the current application entry bundle, store and other templates intact. The shared hook adds only the PRISM installer and cover observer.

The standalone source uses the four supplied images, converted without resizing, and a local Cyrillic-capable DejaVu Sans WOFF2 font. Native builds attach those five assets to the site; the renderer resolves static CSS/HTML paths and dynamic module images through the same asset map, including image replacements from editor properties. Export lookup keys use escaped slashes so resource deduplication cannot rewrite the map keys.

The adapter binds supplied text/image fields and translated static labels (65 fields). It honors the builder locale and keeps edits after SPA rerenders and language changes. Native headers/footers are disabled because the template supplies both.

Publication version 1.1 completes RU copy, mobile header layout, focused quantity entry, local form validation, modal focus trapping, sandbox-safe internal routes and submit handling. The ROI amount is explicitly labelled as gross time value, with both formula terms disclosed. Activation and contact remain local demos.

`checks/prism-flow-smoke.mjs` verifies source and native demos, module variants, cents calculations, filters/search/sorting, slider bounds, form errors and success, mobile menu, focus trapping, editor text changes and offline export. It checks all views in both locales at 390/768/1280/1440 and creates real 1440×900 homepage screenshots. No production dependencies or build step are added.

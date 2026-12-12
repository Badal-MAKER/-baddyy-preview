# PRISM FLOW — Baddy SaaS template

Version 1.1.0 · slug `prism-flow` · category `saas` · root `#prism-flow`.

The single standalone entry is `index.html`; routes are `#/home`, `#/catalog`, `#/product/ingest-studio`, `#/product/ai-curate`, `#/product/web-publish`, `#/about` and `#/contact`. CSS and Vanilla JS are inline. Data and bilingual copy are held in `ASSETS`, `NODES`, `MODULES`, `I18N` and `STATIC_COPY` inside the script.

The template includes a four-stage pipeline inspector, searchable/filterable/sortable modules, distinct plan variants, quantities, a workspace stack with PRISM20 discount, illustrative ROI sliders and a locally validated demo form. The formula is `round(releases * 2.4 + seats * 0.5)` hours; the displayed value excludes subscription costs. Pipeline JSON, SLA/latency illustrations and activation are demonstrations, not live services. No payments or personal-data transmission occurs.

Four user images remain at native resolution: hero 2688×1512; module images 2304×1728. Local DejaVu Sans supports Latin and Cyrillic. See `assets/credits.json` and `assets/fonts-LICENSE.txt`. Images are original user attachments converted to WebP; their baked-in photographic/mockup text remains part of the supplied imagery.

Deployment adaptations complete RU copy and accessible labels, improve the mobile header, keep quantity input focused, validate email locally, trap modal focus, and handle links/forms safely inside a sandbox. Native Baddy text/image bindings and asset embedding are implemented in `assets/prism/register.js` on the application side. The original version 1.0 archive remains a separate handoff artifact.

Verification is performed by `checks/prism-flow-smoke.mjs` in the repository. A successful run checks both languages, all views at 390/768/1280/1440, source and sandboxed native interactions, editor text changes and offline HTML export. Genuine homepage screenshots at 1440×900 are written to `previews/home-en.webp` and `previews/home-ru.webp`; the integration branch saves them only after the checks pass. Check the corresponding CI result for the published revision. `manifest.offline` is set true by the successful offline-export check.

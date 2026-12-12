# Medical templates 2.0

Continuation of SOLIS MED, LUMIN DENTAL and MEDCORE TECH after their original medical catalogue release.

The redesign changes the templates themselves: responsive hero layouts, palettes, typography, navigation, cards, input surfaces, footer and a linked three-step journey. SOLIS uses olive, burgundy and terracotta; LUMIN pairs emerald with pearl and apricot; MEDCORE pairs ink, lavender and lime. Each has a new optimized editorial hero, with 1600px and 800px WebP variants. Existing treatment and equipment images remain available.

Visitors can compare up to three services or products by price, description, duration or specification and selected configuration. Comparison follows navigation and language changes within the current page session and offers the existing booking, treatment-planning or quotation action. It does not store contact details. The new copy is included in the native editor field map and offline export.

`checks/medical-trio.mjs` exercises comparison capacity, removal and reset, existing calculations and forms, all routes in EN/RU at 360, 390, 768, 1280 and 1440px, opaque iframes, native editor changes and offline export. The medical acceptance workflow runs this suite in Chromium and WebKit and retains measured results and real previews as artifacts. Version 2.0 passed both browser jobs in workflow run 49008560833 (source commit 7d51835b16439e7d7ac7d1944b30d61dc1f3f3c6). The general Baddyy release checks also passed in both engines. Review branch: redesign/medical-trio-v2; pull request #36.

## Generated editorial assets

Generated with the built-in OpenAI image tool. These are fictional interiors, not evidence of a real facility or equipment certification. Optimized project files are `assets/hero-editorial-v2.webp` and `assets/hero-editorial-v2-800.webp` inside each template.

Prompt briefs:

- SOLIS: architectural editorial photograph of a welcoming medical clinic atrium with olive tree, travertine arches, terracotta plaster, burgundy chair, amber glass and afternoon leaf shadows. No people, text or logos.
- LUMIN: architectural editorial photograph of a boutique dental consultation lounge with emerald wall, ivory seats, apricot reception desk, fluted glass and a treatment room visible beyond. No people, text or logos.
- MEDCORE: architectural editorial photograph of a medical engineering showroom with ultrasound machine, patient monitor, lavender panels, ink cabinetry, lime glass and warm daylight. No people, text or logos.

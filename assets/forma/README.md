# FORMA Atelier integration

The 18 files under `/forma-atelier/` are unchanged copies of the nested
`FORMA-шаблон-для-Baddy.zip` supplied by the user. SHA-256 checksums are recorded
in `original-files.json` and checked by `checks/forma-smoke.mjs`.

`register.js` uses Baddy's existing template array, lazy resource loader, hero
renderer registry and buildTemplate API. Registration is called after the
existing category sorting, placing FORMA first in ecommerce while preserving
older template order. There is one site page and one original HTML entry;
all five views remain internal hash routes.

Runtime-only adaptations for sandboxed srcdoc and offline exports:

- Resolve the original images and fonts from site assets; no external host.
- Inline the original SVG symbol sprite with prefixed IDs (data-URL SVG use
  references are unreliable in opaque-origin frames).
- Initialize a fragment before the original script reaches history.replaceState,
  which is restricted in opaque srcdoc origins.
- Keep local hash links inside the frame and dispatch locally validated submit
  events where the demo sandbox disallows native form navigation.
- Connect the original data-baddy attributes to 76 native text/image fields.
  Unedited HTML, including the original heading markup, remains intact.
- Use the exact manifest WebP previews and switch them with the catalogue locale.

The source's safe localStorage wrapper is retained. In ordinary standalone
pages it persists language, wishlist and cart; an opaque sandbox falls back to
its in-memory storage. The adapter does not access the parent window.

No React rewrite, application dependency, CDN, backend or build step was added.
The GitHub Actions workflow uses the existing Playwright verification approach.

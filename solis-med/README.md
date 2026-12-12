# SOLIS MED

Category: medical. Root: #solis-med. Single index.html, scoped CSS and Vanilla JS.

## Navigation
- #/home
- #/diagnostics
- #/checkups
- #/doctors
- #/booking

## Local use
Open index.html or serve this folder over HTTP. No runtime dependencies or external requests. Language: ?lang=en or ?lang=ru. Local storage is optional and guarded.

## Editing
Embedded JSON in #solis-med-data is the source of content and numeric data. edit-map.json maps stable field IDs to configuration paths. All rendered copy and images expose data-baddy-* attributes. A MutationObserver retains inline text/image edits during rerendering in this session. Lists are driven by stable item IDs. Native Baddy integration is provided separately in assets/medical/register.js.

## Demo limitations
All services, people, credentials, stock, availability and technical specifications are fictional demonstration data. No clinical advice, real booking, message, payment or credit application. Contact values are held in memory only. Clinic hours use UTC+3. Prices use integer USD values; totals and discounts are computed, not independent fields. Tax 20% is an editable example assumption, not jurisdiction guidance. Leasing is a simple total/36 illustration without fees or interest.

## Assets
Four user-provided photographs in original order; hero has 1600/800 WebP variants. Credits record original filenames. Full-size originals were not upscaled. DejaVu Sans Latin/Cyrillic WOFF2 subset and original license included.

## Verification
Browser tests passed in Chromium at 360/390/768/1280/1440 px in EN/RU. Real 1440x900 homepage previews included. Native Baddy editor and offline export passed. See tests/acceptance.md.

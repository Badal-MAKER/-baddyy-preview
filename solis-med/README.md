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
Version 2.0 adds a fictional AI-generated architectural editorial hero (see assets/credits.json and docs/medical-redesign.md). The original four supplied photographs remain available; hero has 1600/800 WebP variants. Credits record original filenames. Full-size originals were not upscaled. DejaVu Sans Latin/Cyrillic WOFF2 subset and original license included.

## Version 1.0 baseline verification
Browser tests passed in Chromium at 360/390/768/1280/1440 px in EN/RU. Real 1440x900 homepage previews included. Native Baddy editor and offline export passed. See tests/acceptance.md.

## Version 2.0

Redesigned layout and palette, larger typography, linked journey and comparison of up to three options. Comparison updates prices for selected configurations and retains choices while navigating or changing language during this session. New editable copy is included in edit-map.json. Version 2.0 passed Chromium and WebKit acceptance at 360/390/768/1280/1440px in EN/RU, including comparison, native editing and offline export. Verified source commit: 7d51835b16439e7d7ac7d1944b30d61dc1f3f3c6; workflow run 49008560833.

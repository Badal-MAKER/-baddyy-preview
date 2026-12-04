# Store preparation — webstudio Baddyy

| File | Purpose |
|---|---|
| `app-store/metadata.json` | App Store Connect: name, subtitle, keywords, descriptions (ru, en-US), App Privacy, export compliance, Info.plist keys |
| `google-play/listing.json` | Google Play Console: listing (ru-RU, en-US), Data safety, permission rationale |
| `PRIVACY.md` | Privacy policy text (publish at the URL given in both stores) |

Icons and splash screens are generated from `resources/icon.svg` and `resources/splash.svg` with `npm run assets`
(PWA, Tauri `src-tauri/icons`, Android mipmaps/splash, iOS AppIcon/Splash).

# STORE_COMPLIANCE — webstudio Baddyy

Bundle / application ID: `com.webstudiobaddyy.app` · Product name everywhere: **webstudio Baddyy**

This file maps App Store Review Guidelines and Google Play policies to concrete places in the code, so a reviewer (or you before submission) can verify each point. Status: ✅ done in code · ⚙️ needs your account / manual step · ⚠️ decision for you.

## 1. Honest UI and functionality (Apple 2.1, 2.3, 2.3.1 · Google Play "Deceptive behavior")

| Requirement | Where | Status |
|---|---|---|
| Every advertised feature exists and works | Plan matrix `src/billing/plans.ts` → `TIER_FEATURES` is the only source for Paywall text **and** for unlocking (`entitlementsFor`). Test `tests/billing.test.ts` checks every plan → feature mapping | ✅ |
| No hidden or "secret" features, no remote switch that changes behaviour after review | No remote config. Sandbox plan switcher is enabled only in `vite dev` or with `VITE_BILLING_SANDBOX=1`; `sandboxEnabled()` reads `import.meta.env` statically, so in release builds the check is the constant `false` (the class may remain in the bundle but is unreachable) — **never set this flag for store builds** | ✅ / ⚙️ |
| Clear behaviour when the AI server is off | `src/ai/client.ts` classifies `offline / timeout / model_not_found / unauthorized …` with RU/EN hints; every AI button shows the message, the rest of the app keeps working (tests in `tests/ai.test.ts`) | ✅ |
| App is useful without paying (Apple 3.1.1 "free apps must work") | Free plan: all 13 templates, beginner editor, themes, HTML export, full QA report, domain wizard | ✅ |
| AI-generated content is labelled and reviewable | AI never publishes: it writes into the project, the user reviews; toasts say "review the texts"; Terms §5 | ✅ |

## 2. In-app purchases and subscriptions (Apple 3.1.1, 3.1.2 · Google Play Payments policy)

| Requirement | Where | Status |
|---|---|---|
| Digital features on iOS/Android are sold only via StoreKit / Play Billing | `src/platform/capacitor.ts → billingProviders()` = RevenueCat (StoreKit 2 / Play Billing 7) + direct native adapters; no external payment links in the mobile build (`Buy a key on the website` appears only when `supportsLicenseKeys` — Windows/web) | ✅ |
| Paywall shows name, period, full price, what is included, renewal terms | `src/app/Paywall.tsx`: plan name, period ("per month / per year / one-time"), store-localised price (`products()`), feature list per tier, `plan.renewal` text, auto-renew disclosure paragraph | ✅ |
| Links to Terms of Use (EULA) and Privacy Policy on the Paywall | `Paywall.tsx` → `LegalDoc` (`store/TERMS.md`, `store/PRIVACY.md`); same URLs in App Store Connect | ✅ / ⚙️ publish URLs |
| **Restore Purchases** button | `Paywall.tsx` and Project → Plan (`Panels.tsx → SettingsPanel`) → `BillingService.restore()` | ✅ |
| Manage / cancel subscription | "Manage subscription" opens `apps.apple.com/account/subscriptions` or Play subscriptions | ✅ |
| Entitlements unlock immediately after purchase / restore / expiry | `BillingService` notifies `store.ts → billing.subscribe` → UI updates instantly; expiry → free (projects kept). E2E step "entitlements updated instantly" | ✅ |
| Unverified / pending purchases never unlock | RevenueCat entitlement verification (`INFORMATIONAL`): a `FAILED` response grants nothing; pending purchases have no active entitlement; native adapter ignores `verified:false` (`tests/billing-lifecycle.test.ts`) | ✅ |
| Auto-renew off is shown | "Pro is active until <date>. Auto-renew is off." from the provider's `willRenew` / expiry (`planStatus`) | ✅ |
| Entitlements cannot be granted by editing local files | `BillingService.refresh()` re-derives the plan from provider answers (store receipt, verified licence key); the cache is used only while its own provider is unreachable. Refunds disappear when the store stops reporting them (`tests/billing.test.ts`). Server-side receipt validation (RevenueCat / App Store Server API) is still recommended | ✅ / ⚙️ |
| Paid operations enforced where they run | `src/app/gates.ts → exportOptionsFor()` throws for formats/limits the plan does not include and derives badge, `/admin` and white-label only from entitlements (`tests/gates.test.ts`) | ✅ |
| Platform-correct purchase wording | Paywall names only the current store (iOS → App Store, Android → Google Play, Apple 2.3.10); Windows/web show licence-key terms (no auto-renew claims) | ✅ |
| Products configured in the stores | Product IDs in `plans.ts` (`com.webstudiobaddyy.app.pro.monthly`, `…pro.yearly`, `…studio.monthly`, `…studio.yearly`, `…lifetime`); RevenueCat entitlements `pro`, `studio`; keys in `VITE_RC_IOS_KEY` / `VITE_RC_ANDROID_KEY` at build time | ⚙️ |
| Price shown = price charged | Paywall uses the store price; the USD reference price is labelled "reference, the store shows the final price" when the store is unreachable | ✅ |

## 3. Windows licensing (outside the stores)

- Keys: `WSB1.<payload>.<Ed25519 signature>`, verified offline (`src/billing/license.ts`), UI `src/app/License.tsx` (validation messages for format / signature / product / expiry).
- ⚙️ **Before release** run `node scripts/issue-license.mjs keygen`, set the PUBLIC key as `VITE_LICENSE_PUBLIC_KEY` for the release build, keep the PRIVATE key only with the key shop (password manager / CI secret), issue keys with `node scripts/issue-license.mjs issue <plan> <email> [days]`. Without the variable the build uses the development key (its private half is not published).
- Full rules (rights, verification, auto-renew, expiry, refunds, offline, protection limits): `docs/BILLING_RULES.md`.
- Sell keys on your website (Paddle / Lemon Squeezy / Stripe) — allowed outside app stores.

## 4. Privacy (Apple 5.1 · Google Play User Data · GDPR)

| Item | Where | Status |
|---|---|---|
| Privacy policy text | `store/PRIVACY.md` (shown in-app) | ✅ / ⚙️ host at the URL in metadata |
| App Privacy "nutrition label" | `store/app-store/metadata.json → appPrivacy`: *Purchase History* and anonymous *User ID* (RevenueCat), not linked, no tracking; mirrored in `PrivacyInfo.xcprivacy` and Play Data safety | ✅ |
| Google Play Data safety | `store/google-play/listing.json → dataSafety` | ✅ |
| Privacy manifest | `ios/App/App/PrivacyInfo.xcprivacy` (no tracking, FileTimestamp C617.1, UserDefaults CA92.1). RevenueCat & Capacitor ship their own manifests | ✅ / ⚙️ add the file to the App target in Xcode (drag into project, tick "App") |
| Permission strings | `Info.plist`: `NSLocalNetworkUsageDescription`, `NSPhotoLibraryUsageDescription`, `NSCameraUsageDescription` (the image picker offers "Take Photo"); Android: `INTERNET`, `ACCESS_NETWORK_STATE` only | ✅ |
| No ATT prompt needed | No tracking, no IDFA | ✅ |
| Local network / cleartext | iOS `NSAllowsLocalNetworking` (no arbitrary loads). Android `network_security_config.xml` allows cleartext for the user's own LAN AI server (justified in the listing) | ✅ |
| Analytics in **generated** sites | Off by default; GA4/GTM only when the user enters an ID, with a cookie-notice warning in the UI | ✅ |

## 4a. Placeholders the owner must replace before submission (release blockers)

| Placeholder | Where | What to do |
|---|---|---|
| Product website | build env `VITE_PRODUCT_SITE` (empty → licence shop/account buttons hidden) | Set to your real domain once `/buy` and `/account` exist |
| Support / privacy e-mail | build env `VITE_SUPPORT_EMAIL` (in-app legal texts), `store/*.json`, `store/PRIVACY.md`, `store/TERMS.md` | Use a mailbox you control |
| Policy / terms / support / marketing URLs | `store/app-store/metadata.json`, `store/google-play/listing.json` (`https://<your-domain>/…`) | Publish `store/PRIVACY.md` and `store/TERMS.md` and fill the URLs |
| Licence public key | `src/billing/license.ts → LICENSE_PUBLIC_KEY_B64` (development key) | `npm run license -- keygen`, replace, keep the private key secret |

Exported sites contain none of these: the free-plan badge is plain text without a link.

## 5. AI processing (Apple 5.1.2(i), 4.7 · Google Play "AI-generated content")

- The app ships **no model and calls no cloud AI** by itself. Requests go only to the server address the user enters (Ollama / LM Studio on their own PC). If the address is not local/LAN, the AI panel shows a warning that site texts will be sent to a third-party server (Apple 5.1.2(i)); Privacy explains the same.
- Output is validated (`parseSite`, Design Guardrails, length limits) and never auto-published.
- Google Play: the app does not generate content inside the app for other users; users can report problems via support e-mail in the listing.

## 6. Review preparation

- `store/app-store/metadata.json → reviewNotes` explains offline use, the AI prerequisite and where Restore Purchases is.
- ⚙️ Create a sandbox tester (App Store Connect) and license testers (Play Console); give the reviewer a demo path.
- ⚙️ Screenshots: iPhone 6.9" 1320×2868, iPad 13" 2064×2752, Android phone ≥1080×1920, feature graphic 1024×500 (take them from the running app).
- Age rating 4+ / Everyone (no user-generated content shared between users, no web browsing outside the user's own site preview).
- Export compliance: only standard HTTPS → `ITSAppUsesNonExemptEncryption = false`.

## 7. Build & submission checklist

1. `npm ci && npm run check` (typecheck, lint, tests) → `npm run build:all` (three bundles + isolation check).
2. iOS: `npm run cap:sync` → `npx cap open ios` → set Team & signing → add `PrivacyInfo.xcprivacy` to the target → Product › Archive → Distribute to App Store Connect.
3. Android: `npm run cap:sync` → `npx cap open android` → Build › Generate Signed App Bundle (upload key) → Play Console (Play App Signing).
4. Windows: on Windows with Rust + MSVC + WebView2: `npm run tauri:build` → `.msi` / `-setup.exe`; sign with an Authenticode certificate (`bundle.windows.certificateThumbprint` or `signCommand`) to avoid SmartScreen warnings.

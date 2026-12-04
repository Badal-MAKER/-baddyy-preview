# webstudio Baddyy

Cross-platform website studio (`com.webstudiobaddyy.app`): reference templates, Beginner / Pro modes, on-canvas editing, offline AI (Ollama / LM Studio), optional `/admin`, export to HTML / PHP+SQLite / Next.js, a Google-rules QA auditor with Auto-Fix and re-check, plans with honest entitlements.

| Doc | Content |
|---|---|
| `docs/PROMPT.md` | Owner's specification (verbatim, v2 + addenda) |
| `docs/ARCHITECTURE.md` | Architecture, `site.json` schema, modules, plan/entitlement matrix, build plan |
| `docs/STAGES.md` | Work stages and status |
| `docs/REPORT.md` | Verification and re-verification report |
| `STORE_COMPLIANCE.md` | App Store / Google Play compliance map and submission checklist |

```bash
npm ci
npm run dev            # studio in the browser (sandbox plan switcher available)
npm run check          # typecheck + lint + unit/integration tests
npm run build:all      # web, Windows and mobile bundles + platform isolation check
npm run e2e -- <key>   # Playwright end-to-end scenario on the production build
RUN_NEXT_BUILD=1 npx vitest run tests/export-next.test.ts   # real `next build` of an exported site
npm run tauri:build    # Windows installer (on Windows)
npm run cap:sync && npx cap open ios|android
```

Source layout: `src/core` (schema, renderer, sections, templates, guardrails) · `src/ai` · `src/export` · `src/qa` · `src/publish` · `src/billing` · `src/platform` (web / tauri / capacitor) · `src/app` (React UI).

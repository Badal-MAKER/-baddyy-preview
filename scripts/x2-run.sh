#!/usr/bin/env bash
# Catalogue x2: build the test studio once, then accept categories one by one (UI run, full-page shots, contact sheets).
#   bash scripts/x2-run.sh saas ecommerce realestate        (ONLY=<id,...> limits the UI run to some templates)
set -u
cd "$(dirname "$0")/.."
VITE_BILLING_SANDBOX=1 npx vite build > .e2e/x2-build.log 2>&1 || { echo "build failed"; exit 1; }
COVERAGE_OUT=.e2e/coverage.json npx vitest run tests/catalogue-coverage.test.ts > .e2e/x2-coverage.log 2>&1 || { echo "coverage failed"; exit 1; }
for CAT in "$@"; do
  NEW=$(node -e "const inv=require('./docs/evidence/catalog-x2/inventory-before.json').byCategory['$CAT'].map(r=>r.id);console.log(require('./.e2e/coverage.json').rows.filter(r=>r.category==='$CAT'&&!inv.includes(r.id)).map(r=>r.id).join(' '))")
  ROOT=${OUTROOT:-docs/evidence/catalog-x2}
  OUT=$ROOT/$CAT
  [ -n "${ONLY:-}" ] && OUT=$ROOT/$CAT/rerun-$(echo "$ONLY" | tr ',' '_')
  [ -n "${ONLY:-}" ] && [ -n "${OUTROOT:-}" ] && OUT=$ROOT/$CAT/$(echo "$ONLY" | tr ',' '_')
  CAT=$CAT node scripts/x2-category.mjs "$OUT" > ".e2e/x2-$CAT.out" 2>&1; echo "$CAT ui exit $?: $(tail -1 .e2e/x2-$CAT.out)"
  SHOW=$NEW; [ -n "${ONLY:-}" ] && SHOW=$(echo "$ONLY" | tr ',' ' ')
  node scripts/x2-fullpage.mjs ".e2e/x2-work-$CAT" $SHOW > /dev/null && python3 scripts/x2-contact-sheets.py ".e2e/x2-work-$CAT/shots" "$OUT/sheets" $SHOW > /dev/null && echo "$CAT sheets ok"
done

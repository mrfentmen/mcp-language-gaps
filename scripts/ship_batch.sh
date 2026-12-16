#!/usr/bin/env bash
set -euo pipefail

N="${1:?usage: ship_batch.sh <batch-number>}"
ROOT="/Users/dtaxk/Desktop/mcp-language-gaps"
cd "$ROOT"

echo "=== batch $N: generate ==="
ONLY_BATCH="$N" node scripts/build_language_batch.mjs

SLUGS=$(node -e "import('./scripts/language-batches63-72.mjs').then(m=>{const b=m['batch$N'];if(!b)process.exit(1);console.log(b.map(c=>c.slug+'-mcp').join(' '))})")
COUNT=$(echo "$SLUGS" | wc -w | tr -d ' ')
if [ "$COUNT" -ne 10 ]; then
  echo "expected 10 packages, got $COUNT"
  exit 1
fi
echo "batch$N slugs: $SLUGS"

cd "$ROOT/vendor/awesome-servers/mcp/servers"
for d in $SLUGS; do
  echo "build $d"
  node /tmp/mrf-deps/node_modules/typescript/bin/tsc -p "$d/tsconfig.json"
done

for d in $SLUGS; do
  echo "test $d"
  (cd "$d" && node --test --test-reporter=dot tests/tools.test.mjs)
done

cd "$ROOT"
echo "=== smoke $N ==="
node scripts/smoke_missing_batches.mjs "$N" | tail -2

cd "$ROOT/vendor/awesome-servers/mcp/servers"
echo "=== publish $N ==="
for d in $SLUGS; do
  echo "publish $d"
  (cd "$d" && npm publish --access public --loglevel=warn) || echo "publish attempt failed: $d"
done

echo "waiting for npm staging..."
for i in $(seq 1 18); do
  MISSING=""
  for d in $SLUGS; do
    read -r ok latest tarball < <(node "$ROOT/scripts/npm_live.mjs" "$d" 1.0.0)
    if [ "$ok" != "1" ]; then
      MISSING="$MISSING $d"
    fi
  done
  echo "poll $i missing:${MISSING:- none}"
  if [ -z "$MISSING" ]; then
    break
  fi
  sleep 20
done

FAIL=0
for d in $SLUGS; do
  read -r ok latest tarball < <(node "$ROOT/scripts/npm_live.mjs" "$d" 1.0.0)
  if [ "$ok" = "1" ] && [ "$latest" != "1.0.0" ]; then
    npm dist-tag add "@mrfentmen/$d@1.0.0" latest >/dev/null 2>&1 || true
    read -r ok latest tarball < <(node "$ROOT/scripts/npm_live.mjs" "$d" 1.0.0)
  fi
  if [ "$ok" != "1" ] || [ "$latest" != "1.0.0" ]; then
    echo "FAIL $d: 1.0.0/public latest missing (latest=$latest)"
    FAIL=1
    continue
  fi
  code=$(curl -s -o /dev/null -w '%{http_code}' "$tarball" || echo 000)
  if [ "$code" != "200" ]; then
    echo "FAIL $d: tarball $code $tarball"
    FAIL=1
  else
    echo "OK $d 1.0.0 tarball=200"
  fi
done
if [ "$FAIL" -ne 0 ]; then
  echo "batch $N not shippable; dirs kept"
  exit 1
fi

cd "$ROOT/vendor/awesome-servers"
git add $(for d in $SLUGS; do echo "mcp/servers/$d"; done)
echo "staged $(git diff --cached --name-only | wc -l | tr -d ' ') files"
git commit -m "mcp: add batch${N} missing-format servers (10)" >/dev/null
git push origin main

cd "$ROOT/vendor/awesome-servers/mcp/servers"
rm -rf $SLUGS
echo "batch $N pushed and local dirs deleted"

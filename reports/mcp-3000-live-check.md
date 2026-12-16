# Live npm missing-check — 3000 ideas

Checked: 2026-11-19 (registry.npmjs.org, unscoped exact + @mrfentmen/ scoped)

Only `available` names may be built. Anything else is held out of the build.

| Set | Status | Count |
|---|---|---:|
| build-1000 | available | 1000 |
| extra-2000 | available | 2000 |

## Earlier round: the 1200-catalog names are already taken

A prior live-check round (same method) found all 1000 sampled 1200-catalog names return 200 under `@mrfentmen/` — published 2026-11-14 under maintainer mrfentmen (verified by hand with `npm view`, e.g. `@mrfentmen/fashion-capsule-wardrobe-check-mcp@1.0.0`). Those names are held out and were NOT rebuilt. The build queue uses only fresh names verified below.

## Held out (not available)

None. All 3000 names available.

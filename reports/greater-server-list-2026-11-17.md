# Greater server list — 128 candidates

Checked: 2026-11-17

This expands the previous 22-item shortlist into two tracks:

- **28 API-backed servers** — exact npm name free and zero exact MCP registry hits, unless noted.
- **100 consumer base workflows** — ten empty lanes, ten bases per lane. Using the existing six angles per base gives **600 packages**.

No code was written. API auth and terms still need a build-time check.

---

## Track 1 — 28 API-backed servers

All rows returned **npm free / registry 0** on 2026-11-17, except where the note says otherwise.

### Tier A — build first

| # | Server | API | Auth | Why it matters |
|---:|---|---|---|---|
| 1 | `can-i-enter-mcp` | canienter.com | Paid per request | Entry rules for 199 passports and 39,402 routes |
| 2 | `devlifecheck-mcp` | devlifecheck.com/developers | Key | Device security-support dates, recalls, evidence |
| 3 | `gridvigil-mcp` | gridvigil.com/developers | Keyless | ERCOT, PJM, CAISO demand, pressure, generation mix |
| 4 | `bookrank-mcp` | openbookrank.com/en/open-data | Keyless | Book ranks, series order, ISBN lookup |
| 5 | `carspecs-mcp` | carspecsapi.com/docs | Key | VIN decode, trims, vehicle specs |
| 6 | `brieftape-mcp` | brieftape.com | Key | SEC, Fed, FDA and BLS feeds by ticker |
| 7 | `cruisefeed-mcp` | cruisefeed.io | Access request | Sailings, ships, itineraries, ports |
| 8 | `cloverly-mcp` | cloverly.com/carbon-offset-documentation | Key | Carbon estimates and offsets |
| 9 | `apitemplate-io-mcp` | apitemplate.io | Key | PDF and image template rendering |
| 10 | `eidosspeech-mcp` | eidosspeech.xyz | Key | Text-to-speech with 1,200+ voices |
| 11 | `inboxsink-mcp` | inboxsink.com/docs | Key | Test inbox and OTP extraction for agents |
| 12 | `congressinvests-mcp` | congressinvests.com | Key | Congressional trade disclosures |

### Tier B — good niche, verify demand

| # | Server | API | Auth | Why it matters |
|---:|---|---|---|---|
| 13 | `aquanode-mcp` | docs.aquanode.io | Keyless | GPU prices and availability across clouds |
| 14 | `arbeitsamt-mcp` | jobsuche.api.bund.dev | OAuth | German federal job board |
| 15 | `codecogs-mcp` | editor.codecogs.com/docs | Keyless | LaTeX to PNG, SVG and PDF |
| 16 | `estimatetax-mcp` | estimatetax.net/api | Keyless | Federal, state and local tax estimates |
| 17 | `docstruct-mcp` | docstruct.pages.dev | Keyless | Invoice, receipt and contract extraction |
| 18 | `contaclt-mcp` | contaclt.com/dados/api | Keyless | Brazilian payroll and severance math |
| 19 | `apimetro-mcp` | apimetro.dev/swagger | Keyless | Mexico City metro and bus data |
| 20 | `amanah-sunnah-mcp` | sunnah.amanahagent.cloud/developers | Key | Quran, hadith, tafsir and narrator lookup |
| 21 | `coinnudge-mcp` | coinnudge.site/data/api-docs | Key | Funding rates, open interest, market breadth |
| 22 | `blitapp-mcp` | blitapp.com/api | Key | Scheduled recurring screenshots |
| 23 | `bidledger-mcp` | bidledger API | Keyless | EU tender search and deadlines |

### Tier C — account-gated or transport risk

| # | Server | API | Auth | Note |
|---:|---|---|---|---|
| 24 | `marqeta-mcp` | marqeta.com/docs | Sandbox | Card issuing; business account likely needed |
| 25 | `travelperk-mcp` | travelperk.com/docs | Sandbox | Business travel bookings |
| 26 | `hellosign-mcp` | developers.hellosign.com | Test key | Dropbox Sign e-signatures |
| 27 | `stytch-mcp` | stytch.com/docs | Test project | Auth users, sessions, magic links |
| 28 | `aishub-mcp` | aishub.net/api | Key | Vessel tracking; listing is **HTTP-only**, so check TLS before shipping |

### Explicitly not on the build list

- **Name already taken:** `chargebee`, `unit`, `lithic`, `checkr`, `gusto`, `shippo`, `easypost`, `pandadoc`, `netlify`, `neon`, `turso`, `webflow`, `qdrant`, `pinecone`, `typesense`, `shopify`, `woocommerce`, `strapi`, `ghost`, `sanity`, `contentful`, `erstat`.
- **Already covered by an official or external MCP:** `globalentity`, `cityalert`, `infermedica`, `dropmail`, `brewpage`, `compressgif`, `connectmeguru`, `dabloons`, `favicondl`, `invoicein`, `goldbean`.
- **Dead or blocked:** `fastdol` returns 402 Payment Required; `aviationapi` docs did not resolve; `farmdash` says it already ships 84 agent tools.
- **Plain HTTP only:** `aishub`, `cep-la`. Do not ship without a proxy or vendor TLS.

---

## Track 2 — 100 consumer base workflows

Ten empty lanes. Ten bases each. Each base can become six angle servers: **check, plan, match, index, cost, sim**. That is **600 packages** total.

### 1. Caregiving

1. Medication schedule
2. Caregiver task calendar
3. Home safety audit
4. Respite care finder
5. Care plan summary
6. Emergency contact folder
7. Doctor visit prep
8. Mobility equipment fit
9. Caregiver burnout check
10. Family care coordination

### 2. Elder care

1. Assisted living compare
2. In-home care compare
3. Fall risk audit
4. Long-term cost estimate
5. Senior housing waitlist
6. Transportation plan
7. Meal support plan
8. Social isolation check
9. Benefits eligibility
10. End-of-life document checklist

### 3. Estate and probate

1. Asset inventory
2. Beneficiary gap check
3. Will readiness
4. Executor checklist
5. Probate document pack
6. Digital legacy
7. Trust funding check
8. Inheritance tax estimate
9. Funeral cost compare
10. Family property split

### 4. Medical bills and claims

1. Bill audit
2. EOB reconciliation
3. Prior authorization tracker
4. Insurance appeal letter
5. Payment plan compare
6. Coding error check
7. Provider price compare
8. Denial triage
9. HSA and FSA check
10. Medical debt negotiation

### 5. Benefits and retirement

1. Eligibility screener
2. Medicare plan compare
3. Social Security timing
4. Medicaid application
5. SNAP budget
6. Unemployment claim
7. Disability claim
8. Open enrollment
9. Prescription assistance
10. Benefits renewal calendar

### 6. Job search and salary

1. Resume match
2. Application tracker
3. Interview prep
4. Offer compare
5. Salary benchmark
6. Skills gap
7. Relocation cost
8. Freelance rate
9. Layoff plan
10. Onboarding plan

### 7. College and student aid

1. FAFSA checklist
2. Scholarship fit
3. Loan repayment
4. School compare
5. Major ROI
6. Dorm budget
7. Transfer credit
8. Study abroad budget
9. Internship search
10. Graduation audit

### 8. Debt and bankruptcy

1. Debt inventory
2. Payoff order
3. Settlement offer
4. Credit report dispute
5. Bankruptcy prep
6. Student loan forgiveness
7. Medical debt relief
8. Auto loan refinance
9. Collection response
10. Emergency budget

### 9. Small-business compliance

1. License and permit
2. Insurance
3. Payroll setup
4. Contract review
5. Tax calendar
6. Pricing
7. Hiring compliance
8. Vendor risk
9. Lease review
10. Disaster recovery

### 10. Tenant rights and renting

1. Lease audit
2. Deposit recovery
3. Repair request
4. Rent affordability
5. Move-out checklist
6. Eviction risk
7. Roommate agreement
8. Renters insurance
9. Utility setup
10. Neighborhood fit

---

## Recommended build order

### Phase 1 — prove the API track (6)

`can-i-enter`, `devlifecheck`, `gridvigil`, `bookrank`, `carspecs`, `brieftape`.

### Phase 2 — fill the next six (6)

`cruisefeed`, `cloverly`, `apitemplate-io`, `eidosspeech`, `inboxsink`, `congressinvests`.

### Phase 3 — test one consumer lane (60 packages)

Caregiving: 10 bases × 6 angles.

### Phase 4 — scale only if Phase 3 sells

Elder care, estate/probate, medical bills.

Do not build all 600 at once. One lane is the real test.

---

## Limits

- Registry checked with name search; a private or differently named server can still exist.
- npm checked exact `name` and `@mrfentmen/name`; scoped names may be free under other scopes.
- API availability and terms were not re-read row by row today. Verify auth, quotas and redistribution rights at build time.
- Tax, legal, medical and benefits tools need “not advice” wording and source citations.

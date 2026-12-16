# Food and drink MCP gaps — 2026-11-19

Checked: 2026-11-19.
Scope: public veg, nutrition, recipe, grocery, restaurant, coffee/tea, cocktail, wine/beer servers.
This is a gap list, not a build claim. Verify auth, terms, and data rights at build time.

## Veggie Tools MCP — how detailed

- Repo: `CameronWhiteside/veggie-tools-mcp`.
- State: demo, hard-coded data, Cloudflare Worker.
- Tools: 7.
  - `get_plant_info`
  - `companion_planting`
  - `planting_calendar`
  - `diagnose_pest`
  - `soil_requirements`
  - `watering_guide`
  - `list_vegetables`
- Plant data: about 36 entries.
  - Base crops: tomato, lettuce, carrot, pepper, cucumber, basil, zucchini.
  - Heirloom/specialty variants for tomato, lettuce, carrot, pepper, cucumber, bean, radish, chard, kohlrabi, cauliflower.
- Each entry can give: depth, spacing, germination, harvest, soil pH, sun, water, companions, avoid, pests, tips.
- Zones: USDA zones 1–10 with first/last frost ranges.
- Not nutrition. No calories, macros, vitamins, labels, barcodes, or live data.

## Vegetable nutrition — answer

- I found no serious veg-only nutrition MCP.
- One nearby server exists: vegetable yield percentage.
  - Covers 305 raw vegetables/fruits.
  - Gives edible yield, refuse percent, refuse kind, and USDA household weights.
  - No-key lookup; useful for “how much to buy,” not for full nutrition.
- General nutrition MCPs already cover vegetables:
  - USDA FoodData Central servers.
  - Edamam Food MCP.
  - Cook nutrition MCP.
  - Food Facts MCP: USDA plus FatSecret.
  - OpenNutrition and Open Food Facts servers.
  - MyFitnessPal and personal nutrition trackers.
  - HealthyFastFood for chain restaurant items.
- So a separate “broccoli nutrition MCP” is weak. The gap is veg-specific workflows, not veg nutrient facts.

## Food/drink coverage already found

- Recipes: HowToCook, Spoonacular, MealDB, cookwith/recipe servers.
- Groceries: Instacart, Kroger, Swiss groceries, Israel grocery, Grocy, Lufa Farms, weekly-deals servers, Bhumi farm finder.
- Farm/commodity data: Agmarknet, Leaf, Cropwise, FarmerConnect.
- Restaurants/reservations/POS: EatApp, OpenTable bridge, TableAll, POS.do, Resy tools, ResDiary, Toast, Thmenu, SeatSwiper, Paxaver, school/campus lunch servers.
- Coffee/tea: coffee-mcp platform, For Five Coffee, hou-tea, Luckin, iJava cafe, Starbucks nutrition tool.
- Cocktails: Decent Cocktails, cocktail.glass, 24cocktails, Bar Assistant servers.
- Wine/beer: Wine Labs, Emile wine cellar, BrewSource, Untappd.
- Food safety/additives: additive/E-number safety server; kosher place checks exist in J-GTI.

## Gaps worth filling

These are the missing or thin spots I would build first.

### Tier 1 — clean local-data builds

1. `veg-nutrition-plan-mcp`
   - Why: veg-only meal calcium/iron/protein planning, not another nutrient lookup.
   - Data: local food table; cite USDA.
2. `veg-yield-budget-mcp`
   - Why: turn yield/refuse data into buy amounts and cost.
   - Data: USDA SR28 refuse logic; local sample data.
3. `baby-food-check-mcp`
   - Why: no strong baby-food/formula MCP found.
   - Risk: high. Needs “not medical advice” wording and official sources.
4. `school-lunch-compare-mcp`
   - Why: existing servers are district-specific.
   - Data: local sample plus district adapters; verify terms per district.
5. `farmers-market-stock-mcp`
   - Why: Bhumi/Lufa cover farms/stores, but no broad local market-day stock board found.
   - Data: local market JSON first; vendor feeds later.
6. `small-bar-pour-cost-mcp`
   - Why: cocktail recipes exist, small-bar cost control does not.
   - Data: local bottle prices, pour sizes, waste rate.
7. `independent-cafe-drink-estimate-mcp`
   - Why: Starbucks/chains are covered; indie cafe drinks are thin.
   - Data: local drink build table; mark as estimate.
8. `boba-kombucha-check-mcp`
   - Why: no strong boba/kombucha MCP found.
   - Data: local menu/sugar/caffeine table; mark as estimate.
9. `allergen-menu-scan-mcp`
   - Why: allergen flags exist inside bigger servers, but no focused local audit tool.
   - Data: user-supplied menu text; no vendor API needed.
10. `halal-kosher-food-check-mcp`
    - Why: finance halal and kosher place checks exist; packaged-food cert lookup is thinner.
    - Risk: needs cert-source citations; no religious ruling.

### Tier 2 — only with vendor approval/API key

- `restaurant-waitlist-mcp`
- `campus-meal-plan-balance-mcp`
- `meal-kit-compare-mcp`
- `wine-price-history-mcp`
- `beer-availability-mcp`

## Build order

1. Veg nutrition plan.
2. Veg yield budget.
3. Baby-food check, with medical disclaimer.
4. Farmers-market stock.
5. Small-bar pour cost.
6. Indie cafe drink estimate.
7. Allergen menu scan.
8. Halal/kosher packaged-food check.
9. Boba/kombucha check.
10. School-lunch compare adapter.

## More lanes we can take

These are new consumer lanes outside the old 10. I looked for public MCPs first.

### Already crowded — skip or go narrow

- Smart home control: Home Assistant MCPs exist.
- Car data/value/recalls: Vehicles.dev, RevvedUp, CarJam, TrackOut, RepairWorth exist.
- Vet/pet services: PetCare Atlas, ezyVet, Cooper, Sage vet imaging, grooming analytics, Petfinder exist.
- Baby tracking: Baby Buddy and Huckleberry MCPs exist.
- Childcare platforms: Procare and SF ELFA/CareWait exist.
- Wedding/event planning: Aisle, Zola, Aisley, Wedding Computer, Wedding Harmony, HoneyBook, Eventship, Eventcombo exist.
- Moving cost/movers: Haulest MCP exists.
- Homebuy/mortgage math: real-estate-mcp and mortgage parsers exist.
- Insurance quotes: Jerry, Insurify, Quotor, carrier MCPs exist.
- Subscriptions: subscription tracker and Stripe MCPs exist.
- Energy use/bills: Eliq, Utilify, Octopus, HomeWizard, Enedis/Linky, Emporia, IoTaWatt exist.
- Travel planning/packing: many travel MCPs exist.

### Thin lanes — good for local audit servers

1. `home-maintenance-schedule-mcp`
   - Why: generic maintenance-log exists, but no home seasonal checklist/cost lane.
   - Data: local home task table.
2. `appliance-warranty-recall-board-mcp`
   - Why: I found no focused appliance warranty/recall MCP.
   - Data: user appliance list; recall source must be checked at build time.
3. `hoa-fee-rule-tracker-mcp`
   - Why: I found no focused HOA fee/rule tracker.
   - Data: local HOA docs entered by user.
4. `emergency-kit-expiry-audit-mcp`
   - Why: I found no direct emergency kit/food/water/battery expiry MCP.
   - Data: local kit inventory.
5. `pet-lifetime-cost-planner-mcp`
   - Why: vet prices exist, but lifetime pet cost planning is thin.
   - Data: local cost table; vet prices as estimates.
6. `childcare-waitlist-compare-mcp`
   - Why: SF and Procare tools are platform/city-specific.
   - Data: local provider list; verify terms before scraping.
7. `small-event-vendor-payment-tracker-mcp`
   - Why: wedding vendor tools exist, but small-event deposits/payments are thin.
   - Data: local event budget.
8. `move-box-inventory-mcp`
   - Why: moving cost/movers exist, but box-by-box move inventory is thin.
   - Data: local box list.
9. `first-home-buyer-doc-pack-mcp`
   - Why: mortgage parsers exist, but buyer doc checklist is thin.
   - Data: local checklist; not legal/financial advice.
10. `home-energy-waste-walkthrough-mcp`
    - Why: meter/bill servers exist, but room-by-room waste checklist is thin.
    - Data: local walkthrough table.

## More food/drink gaps

1. `local-restaurant-nutrition-estimate-mcp`
   - Why: chains are covered by HealthyFastFood; indie menus are thin.
   - Data: user-pasted menu; mark as estimate.
2. `food-truck-finder-board-mcp`
   - Why: I found no focused food-truck schedule MCP.
   - Data: local schedule board first.
3. `community-fridge-stock-board-mcp`
   - Why: I found no focused community fridge stock MCP.
   - Data: local volunteer-entered stock.
4. `homebrew-recipe-calc-mcp`
   - Why: BrewSource covers brewing knowledge; homebrew batch calc is thin.
   - Data: local recipe math.
5. `fermentation-log-mcp`
   - Why: I found no focused kimchi/sourdough/yogurt ferment log MCP.
   - Data: local batch log.
6. `pet-food-nutrition-compare-mcp`
   - Why: human nutrition is crowded; pet food compare is thin.
   - Data: label data entered by user; not vet advice.
7. `protein-powder-compare-mcp`
   - Why: general nutrition covers powders, but focused label compare is thin.
   - Data: label table; mark as estimate.
8. `stadium-airport-food-finder-mcp`
   - Why: restaurant finders exist, but venue food maps are thin.
   - Data: local venue list first.

## Bigger sweep — 50 lanes

Checked 2026-11-19/20. Local-first lens: a lane is thin if no focused public MCP does that exact job.

### Crowded — skip or go narrow

- Lease/rent data: RentCast, landlord math, rental dataset MCPs.
- Expense split: Splitwise, Spliteo, xupersplit, Hermes expense MCPs.
- Property ops: Togetha, Rentvine, Lendlord, MaintainX, maintenance-log.
- School comms/data: ParentSquare, SchoolScope, PowerSchool, Canvas/Gradescope, RCSD, Smartschool.
- Elder/med: CareCompanion, CareLoop, Dosewise, dala, MedTracker, HealthEx, Eka.
- Pet care: pet-care-ai, pet-log, ezyVet, Veterical, meong-care.
- Pet sitters: Rover MCP, Bowmark boarding search.
- Parking: Parclick, Yespark, ParkGraph, airport parking index.
- Toll/fuel/mileage: TollCalc, TRANSCEND, MileMaker, Fuelistic, mileage-log, TeslaMate.
- Visa/docs: Orizn, YourVisa, SimpleVisa, Singapore visa.
- Flight help: flight-claim, Amadeus, AirLabs, VariFlight, flightclaw.
- Hostels/hotels: HostelWorld MCP, Booking/WinWin/TravelCode MCPs.
- Bills/invoices: Bill.com, Billstride, AgentInvoice, Invoice Ninja, office-suite, Kelo, FinOps.
- Refunds/chargebacks: Chargeback, AfterShip, Pagos, Postcept, Shopify, Stripe.
- Freelance gigs: Freelance Clearing, Baiivo, Upwork MCPs, Malt, Kwork.
- Tax: Grove, Filed, Arc & Ledger, TaxBandits, TaxMCP, GOBL.
- Charity: Together, Chariot, Givebutter, Funraise, FundraiseUp, GiveRadar.
- Debt: Avenir, debt-payoff-planner, finance-mcp, DebtFree, Plaid, Finta, EnvelopeBudget.
- Coupons/prices: price-tracker, SecretPass, DesiDime, PriceMinder.
- Health records: Flexpa, FHIR, HealthEx, PopHIVE, CDC.
- Dental/eye: Open Dental, dental-mcp, Luma, Ocuco.
- Sleep/fitness: ScreenTime, Oura, Fitbit, Withings, Eight Sleep, Aurboda, TrainingPeaks, gym-mcp, openGym, Garmin, Speediance.
- Jobs: Hunt, JobTrack, jobsearch-mcp, Workopia, job-apply-mcp, HeadHunter.
- Shifts: Timeero, Shiftyasan, scheduling engine, Vacation Tracker.
- Shop stock: inventory-mcp, Shopify, CS-Cart, Fynd, Clover.
- Creator deals: Creator Sponsor, Creator Deals, Track Podcasts, Sponsorable.
- Civic vote: Turnout, voting-mcp, Elections Canada, civicAPI.
- Courts: CourtListener, eCourtDate, DocketLayer, reminders.
- Volunteer/shifts: ConnectorZone volunteer stack, Planning Center.
- Team sports: TeamSnap, TeamCalendar, ESPN, SportMonks, APIfootball.
- Camp/hike: recreation-mcp, Campertunity, Trailforks, Komoot, AllTrails, bergauf.
- Games: BGG, boardgame rules, Game Crafter, FoundryVTT.
- Events: Eventcombo.

### Thin — best new builds

1. `storage-unit-inventory-cost-mcp` — no focused storage-unit MCP found.
2. `neighbor-issue-log-mcp` — local noise/issue log; no focused MCP found.
3. `home-safety-check-mcp` — smoke/CO/ladder/detector checks; thin.
4. `school-supply-cost-mcp` — supply list cost compare; thin.
5. `family-reunion-plan-mcp` — FamilyWall/meetup exist, reunion split/log thin.
6. `lost-pet-flyer-search-mcp` — Petfinder exists, flyer/search log thin.
7. `parking-ticket-appeal-pack-mcp` — parking search exists, ticket appeal pack thin.
8. `teen-driver-practice-log-mcp` — no focused teen practice log found.
9. `hostel-work-exchange-compare-mcp` — hostel search exists, work-exchange compare thin.
10. `side-job-pay-tracker-mcp` — gig platforms exist, odd-job cash log thin.
11. `first-aid-kit-expiry-mcp` — no focused kit expiry MCP found.
12. `craft-fair-booth-profit-mcp` — BoothTally/FairKeep are apps, no MCP found.
13. `jury-duty-doc-pack-mcp` — court tools exist, jury summons checklist thin.
14. `home-outage-alert-log-mcp` — net alerts exist, home outage/boil-water log thin.
15. `volunteer-shift-log-mcp` — church/work schedulers exist, small-group log thin.
16. `amateur-team-practice-plan-mcp` — pro/team data exists, small-team practice thin.
17. `camp-permit-reservation-tracker-mcp` — parks/trails exist, permit/reservation log thin.
18. `game-night-club-log-mcp` — game data exists, club night/score log thin.
19. `library-hold-event-tracker-mcp` — no focused library hold/event MCP found.
20. `storage-room-declutter-plan-mcp` — Homebox exists, room-by-room purge plan thin.

## Sweep 2 — life events, lessons, permits, yard, parties, swaps

Checked 2026-11-20. Same local-first lens.

### Crowded — skip or go narrow

- Memorial/funeral: `Forever In Our Hearts`, Passare planning tools.
- Estate/will: SwiftProbate, Simply Estate search, FinalPeace, BeyondWill.
- Divorce/custody: OurFamilyWizard co-parent MCPs, co-parenting brief.
- Immigration: Civica, immigration-mcp, Transita, VisaFlo, EB1A/NIW.
- Music lessons: PitchHighway, MIDI/music-assistant/Spotify/MuseScore/Reaper.
- Swim: AquaMobile booking exists.
- CPR/first-aid classes: Australia Wide First Aid courses, CPR Training MCP.
- Fishing plans: DIY fishing-plan MCP exists (weather plus tide).
- Boats: Charter Boats MCP, VesselAPI, Marine Data Cloud, PostSail.
- Trash pickup: Indianapolis trash-day MCP, bin-collection examples.
- Party/photo booth: Sky High Party Rentals, Pictor, Guest Pictures photo booth.
- Reunion/genealogy: FamilySearch, Gramps, GEDCOM, A2Me, FamilyWall.
- Events: Eventbrite MCP covers generic event search.

### Thin — best new builds

1. `trade-school-cost-compare-mcp` — no focused CDL/pilot/trade-school MCP found.
2. `license-checklist-log-mcp` — fishing/hunting license rules log; no focused MCP found.
3. `burn-permit-check-mcp` — only Maine burn-permit MCP found; multi-area checklist thin.
4. `yard-service-season-log-mcp` — trash-day exists; snow/leaf/bulk/dump-run log thin.
5. `hazardous-drop-off-log-mcp` — paint/meds/sharps/e-waste/tire site hours log; none found.
6. `kids-party-vendor-compare-mcp` — rental/booth servers exist; bounce/magician/venue quote compare thin.
7. `swap-free-stuff-log-mcp` — tool/seed/toy/book/gear swap log; no focused MCP found.
8. `block-party-plan-mcp` — generic events exist; block-party/parade/permit plan thin.
9. `swim-lesson-progress-log-mcp` — booking exists; community-pool level progress thin.
10. `music-lesson-practice-log-mcp` — music tools exist; studio practice/fee log thin.
11. `memorial-service-plan-mcp` — planners exist; readings/music/guestbook local plan thin.

## Limits

- Web listings change fast; a private or renamed server can still exist.
- I did not re-read every API terms page.
- Food, baby, allergy, medical, and religious topics need careful wording and sources.
- No code was written in this step.

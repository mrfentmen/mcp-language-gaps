import { writeFileSync } from "node:fs"
import { resolve } from "node:path"

const root = resolve(".")
const A = (id, title, labels) => ({ id, title, labels })
// 8 angles x 5 concepts = 40 ideas per lane x 50 lanes = 2000 ideas
const ANGLES = [
  A("Audit", "check", ["Coverage", "Gaps", "Costs", "Deadlines"]),
  A("Planner", "plan", ["Goals", "Schedule", "Budget", "Dependencies"]),
  A("Matcher", "match", ["Criteria", "Candidates", "Scores", "Shortlist"]),
  A("Archive", "index", ["Records", "Tags", "History", "Exports"]),
  A("Budget", "cost", ["Line items", "Actuals", "Forecast", "Savings"]),
  A("Simulator", "sim", ["Inputs", "Scenarios", "Outputs", "Assumptions"]),
  A("Compare", "compare", ["Options", "Prices", "Pros", "Cons"]),
  A("Tracker", "track", ["Entries", "Streaks", "Reminders", "Milestones"]),
]
// [laneId, Lane Title, source, [conceptSlug, Concept Title] x5]
const LANES = [
["chicago","Chicago","CTA schedules, park district data, city ordinance pages",[["deep-dish-tour","Deep Dish Tour"],["cta-commute","CTA Commute"],["lakefront-trail","Lakefront Trail"],["winter-parking-ban","Winter Parking Ban"],["neighborhood-guide","Neighborhood Guide"]]],
["houston","Houston","METRO schedules, city alerts, park maps",[["tex-mex-tour","Tex Mex Tour"],["bayou-trails","Bayou Trails"],["rodeo-plan","Rodeo Plan"],["hurricane-shutters","Hurricane Shutters"],["astros-outing","Astros Outing"]]],
["seattle","Seattle","ferry schedules, trail guides, market hours",[["coffee-crawl","Coffee Crawl"],["ferry-commute","Ferry Commute"],["rain-gear-kit","Rain Gear Kit"],["pike-market-run","Pike Market Run"],["hiking-daytrip","Hiking Daytrip"]]],
["miami","Miami","transit schedules, beach flags, park permits",[["hurricane-shutters","Hurricane Shutters"],["beach-day-pack","Beach Day Pack"],["art-deco-walk","Art Deco Walk"],["everglades-trip","Everglades Trip"],["condo-insurance","Condo Insurance"]]],
["boston","Boston","MBTA schedules, historic trail maps, city parking rules",[["t-commute","T Commute"],["marathon-training","Marathon Training"],["historic-walk","Historic Walk"],["snow-parking-space","Snow Parking Space"],["harbor-trip","Harbor Trip"]]],
["denver","Denver","trail conditions, venue calendars, city codes",[["ski-day-trip","Ski Day Trip"],["altitude-adjust","Altitude Adjust"],["red-rocks-show","Red Rocks Show"],["bike-commute-route","Bike Commute Route"],["hail-roof-check","Hail Roof Check"]]],
["london","London","TfL open data, park maps, theatre listings",[["tube-commute","Tube Commute"],["pub-walk","Pub Walk"],["theatre-night","Theatre Night"],["heathrow-transfer","Heathrow Transfer"],["rain-gear-kit","Rain Gear Kit"]]],
["paris","Paris","RATP schedules, museum hours, park rules",[["metro-navigate","Metro Navigate"],["boulangerie-tour","Boulangerie Tour"],["museum-day","Museum Day"],["seine-picnic","Seine Picnic"],["versailles-daytrip","Versailles Daytrip"]]],
["tokyo","Tokyo","rail timetables, ward maps, shop hours",[["rail-pass-plan","Rail Pass Plan"],["ramen-tour","Ramen Tour"],["konbini-eats","Konbini Eats"],["kyoto-daytrip","Kyoto Daytrip"],["coin-laundry-map","Coin Laundry Map"]]],
["sydney","Sydney","ferry timetables, beach safety data, park maps",[["ferry-commute","Ferry Commute"],["beach-safety-check","Beach Safety Check"],["harbour-walk","Harbour Walk"],["bbq-park-book","BBQ Park Book"],["blue-mountains-daytrip","Blue Mountains Daytrip"]]],
["coffee","Coffee","brew ratios, roaster data, user taste notes",[["home-espresso","Home Espresso"],["pour-over-brew","Pour Over Brew"],["cold-brew-batch","Cold Brew Batch"],["bean-subscription","Bean Subscription"],["cafe-crawl","Cafe Crawl"]]],
["tea","Tea","steep charts, vendor data, user stash",[["loose-leaf-steep","Loose Leaf Steep"],["matcha-whisk","Matcha Whisk"],["iced-tea-batch","Iced Tea Batch"],["tea-cafe-visit","Tea Cafe Visit"],["teaware-care","Teaware Care"]]],
["baking","Baking","recipe ratios, oven temps, pantry data",[["sourdough-starter","Sourdough Starter"],["cookie-batch","Cookie Batch"],["layer-cake","Layer Cake"],["pie-crust-flake","Pie Crust Flake"],["bread-storage","Bread Storage"]]],
["grilling","Grilling","cut temps, fuel data, weather",[["charcoal-setup","Charcoal Setup"],["gas-grill-care","Gas Grill Care"],["brisket-smoke","Brisket Smoke"],["veggie-grill-basket","Veggie Grill Basket"],["grill-deep-clean","Grill Deep Clean"]]],
["canning","Canning and Preserving","USDA guidelines, harvest calendars, jar stock",[["water-bath-basics","Water Bath Basics"],["dill-pickles","Dill Pickles"],["strawberry-jam","Strawberry Jam"],["tomato-sauce-can","Tomato Sauce Can"],["jar-storage-audit","Jar Storage Audit"]]],
["running","Running","training plans, shoe specs, race calendars",[["couch-5k-plan","Couch 5K Plan"],["marathon-build","Marathon Build"],["shoe-rotation","Shoe Rotation"],["winter-running-kit","Winter Running Kit"],["race-day-pack","Race Day Pack"]]],
["cycling","Cycling","fit charts, trail maps, shop rates",[["bike-fit-basics","Bike Fit Basics"],["flat-repair-kit","Flat Repair Kit"],["commute-route-safe","Commute Route Safe"],["winter-bike-storage","Winter Bike Storage"],["group-ride-ready","Group Ride Ready"]]],
["swimming","Swimming","pool schedules, drill libraries, gear specs",[["lap-workout-plan","Lap Workout Plan"],["open-water-ready","Open Water Ready"],["goggle-fit-find","Goggle Fit Find"],["pool-etiquette","Pool Etiquette"],["triathlon-swim-leg","Triathlon Swim Leg"]]],
["hiking","Hiking","trail data, weather, gear lists",[["day-hike-pack","Day Hike Pack"],["blister-care-kit","Blister Care Kit"],["bear-safety-basics","Bear Safety Basics"],["trail-snack-plan","Trail Snack Plan"],["ten-essentials-check","Ten Essentials Check"]]],
["camping","Camping","campground data, fire rules, gear specs",[["tent-setup-practice","Tent Setup Practice"],["camp-kitchen-box","Camp Kitchen Box"],["campfire-safety","Campfire Safety"],["sleep-warm-system","Sleep Warm System"],["campsite-booking","Campsite Booking"]]],
["fishing","Fishing","stocking reports, regs, tackle specs",[["knot-tying-practice","Knot Tying Practice"],["lake-access-map","Lake Access Map"],["tackle-box-audit","Tackle Box Audit"],["catch-clean-cook","Catch Clean Cook"],["ice-fishing-kit","Ice Fishing Kit"]]],
["sailing","Sailing","wind data, marina rates, safety checklists",[["knot-skills-drill","Knot Skills Drill"],["day-charter-compare","Day Charter Compare"],["trailer-launch-steps","Trailer Launch Steps"],["life-jacket-fit","Life Jacket Fit"],["marina-cost-compare","Marina Cost Compare"]]],
["photography","Photography","light data, camera specs, print shop rates",[["portrait-light-find","Portrait Light Find"],["landscape-tripod-plan","Landscape Tripod Plan"],["photo-backup-system","Photo Backup System"],["lens-cleaning-care","Lens Cleaning Care"],["print-framing-order","Print Framing Order"]]],
["painting-art","Painting and Drawing","supply specs, technique guides, gallery calls",[["acrylic-start-kit","Acrylic Start Kit"],["watercolor-wash","Watercolor Wash"],["canvas-prep-steps","Canvas Prep Steps"],["brush-care-clean","Brush Care Clean"],["sketchbook-habit","Sketchbook Habit"]]],
["knitting","Knitting and Sewing","pattern data, yarn specs, machine manuals",[["scarf-first-project","Scarf First Project"],["sweater-fit-math","Sweater Fit Math"],["yarn-stash-audit","Yarn Stash Audit"],["needle-types-guide","Needle Types Guide"],["pattern-reading-basics","Pattern Reading Basics"]]],
["woodworking","Woodworking","cut lists, finish specs, lumber prices",[["shelf-build-plan","Shelf Build Plan"],["tool-sharpening-station","Tool Sharpening Station"],["finish-oil-coats","Finish Oil Coats"],["shop-safety-setup","Shop Safety Setup"],["lumber-buying-guide","Lumber Buying Guide"]]],
["wine","Wine","vintage charts, pairing guides, cellar sensors",[["tasting-notes-log","Tasting Notes Log"],["food-pairing-match","Food Pairing Match"],["cellar-temp-monitor","Cellar Temp Monitor"],["glass-care-polish","Glass Care Polish"],["winery-trip-plan","Winery Trip Plan"]]],
["board-games","Board Games","rules summaries, player counts, store stock",[["game-night-picks","Game Night Picks"],["two-player-duels","Two Player Duels"],["party-game-stack","Party Game Stack"],["rule-teach-script","Rule Teach Script"],["game-shelf-audit","Game Shelf Audit"]]],
["birding","Birding","migration data, feeder guides, optic specs",[["feeder-setup-mix","Feeder Setup Mix"],["warbler-id-spring","Warbler ID Spring"],["binocular-fit-find","Binocular Fit Find"],["migration-calendar","Migration Calendar"],["bird-bath-care","Bird Bath Care"]]],
["stargazing","Stargazing","dark sky maps, phase calendars, scope specs",[["dark-sky-trip","Dark Sky Trip"],["telescope-setup-first","Telescope Setup First"],["meteor-shower-watch","Meteor Shower Watch"],["moon-phase-log","Moon Phase Log"],["astro-photo-start","Astro Photo Start"]]],
["plumbing-diy","DIY Plumbing","fixture manuals, parts specs, shutoff maps",[["leak-fix-first","Leak Fix First"],["drain-clear-steps","Drain Clear Steps"],["toilet-flapper-swap","Toilet Flapper Swap"],["faucet-swap-guide","Faucet Swap Guide"],["shutoff-valve-map","Shutoff Valve Map"]]],
["electrical-diy","DIY Electrical","code summaries, device specs, panel maps",[["breaker-panel-map","Breaker Panel Map"],["outlet-swap-safe","Outlet Swap Safe"],["dimmer-install-match","Dimmer Install Match"],["smoke-alarm-network","Smoke Alarm Network"],["led-retrofit-plan","LED Retrofit Plan"]]],
["painting-home","Home Painting","paint specs, color tools, disposal rules",[["room-prep-tape","Room Prep Tape"],["roller-technique-wall","Roller Technique Wall"],["exterior-touchup","Exterior Touchup"],["paint-disposal-drop","Paint Disposal Drop"],["color-sample-boards","Color Sample Boards"]]],
["lawn-care","Lawn Care","seed specs, soil data, mower manuals",[["mow-schedule-height","Mow Schedule Height"],["overseed-fall-plan","Overseed Fall Plan"],["weed-spot-treat","Weed Spot Treat"],["sprinkler-head-fix","Sprinkler Head Fix"],["leaf-cleanup-route","Leaf Cleanup Route"]]],
["pest-control","Pest Control","pest guides, product labels, entry maps",[["ant-trail-bait","Ant Trail Bait"],["mouse-entry-seal","Mouse Entry Seal"],["wasp-nest-watch","Wasp Nest Watch"],["pantry-moth-trap","Pantry Moth Trap"],["mosquito-yard-dump","Mosquito Yard Dump"]]],
["moving-diy","DIY Moving","truck specs, box counts, address checklists",[["truck-size-estimate","Truck Size Estimate"],["furniture-wrap-pads","Furniture Wrap Pads"],["stair-carry-plan","Stair Carry Plan"],["utility-transfer-dates","Utility Transfer Dates"],["address-change-list","Address Change List"]]],
["resumes","Resumes","job posts, ATS guides, sample bullets",[["bullet-verb-bank","Bullet Verb Bank"],["ats-format-check","ATS Format Check"],["cover-note-draft","Cover Note Draft"],["portfolio-link-audit","Portfolio Link Audit"],["reference-list-ready","Reference List Ready"]]],
["interviews","Interviews","question banks, salary data, company pages",[["star-story-bank","STAR Story Bank"],["salary-ask-script","Salary Ask Script"],["whiteboard-prep-drills","Whiteboard Prep Drills"],["thank-you-note-send","Thank You Note Send"],["video-setup-check","Video Setup Check"]]],
["freelancing","Freelancing","rate surveys, contract templates, tax calendars",[["rate-setting-math","Rate Setting Math"],["invoice-terms-net","Invoice Terms Net"],["client-intake-form","Client Intake Form"],["scope-creep-flag","Scope Creep Flag"],["tax-quarterly-set","Tax Quarterly Set"]]],
["babysitting","Babysitting","rate surveys, routine templates, emergency forms",[["rate-card-sheet","Rate Card Sheet"],["bedtime-routine-plan","Bedtime Routine Plan"],["emergency-card-fridge","Emergency Card Fridge"],["activity-bag-pack","Activity Bag Pack"],["parent-handoff-notes","Parent Handoff Notes"]]],
["tutoring","Tutoring","curriculum guides, drill banks, session logs",[["session-plan-60","Session Plan 60"],["phonics-drill-deck","Phonics Drill Deck"],["times-table-sprints","Times Table Sprints"],["test-prep-countdown","Test Prep Countdown"],["progress-notes-share","Progress Notes Share"]]],
["carseats","Car Seats","fit manuals, recall lists, growth charts",[["install-angle-check","Install Angle Check"],["fit-by-age-stage","Fit By Age Stage"],["travel-seat-pick","Travel Seat Pick"],["second-hand-screen","Second Hand Screen"],["expiration-track-date","Expiration Track Date"]]],
["playgrounds","Playgrounds","park maps, safety guides, meetup chats",[["age-fit-structure","Age Fit Structure"],["surface-check-mulch","Surface Check Mulch"],["sun-shade-plan","Sun Shade Plan"],["snack-pack-cooler","Snack Pack Cooler"],["meetup-plan-saturday","Meetup Plan Saturday"]]],
["libraries","Libraries","catalog APIs, event calendars, loan rules",[["card-signup-visit","Card Signup Visit"],["holds-list-queue","Holds List Queue"],["storytime-weekly","Storytime Weekly"],["summer-reading-log","Summer Reading Log"],["ebook-loan-setup","Ebook Loan Setup"]]],
["orchards","Orchards and Pick-Your-Own","harvest calendars, farm maps, entry fees",[["apple-picking-day","Apple Picking Day"],["cider-mill-visit","Cider Mill Visit"],["berry-season-alert","Berry Season Alert"],["pumpkin-patch-pick","Pumpkin Patch Pick"],["blossom-festival-trip","Blossom Festival Trip"]]],
["volunteering","Volunteering","shift boards, org needs, hour logs",[["shift-signup-weekly","Shift Signup Weekly"],["food-bank-sort","Food Bank Sort"],["park-cleanup-crew","Park Cleanup Crew"],["mentor-match-intake","Mentor Match Intake"],["hour-tracking-log","Hour Tracking Log"]]],
["reunions","Family Reunions","guest lists, venue rates, photo shares",[["guest-list-collect","Guest List Collect"],["venue-picnic-shelter","Venue Picnic Shelter"],["potluck-assign-dishes","Potluck Assign Dishes"],["photo-share-album","Photo Share Album"],["memory-book-pages","Memory Book Pages"]]],
["graduations","Graduations","school calendars, venue rules, vendor rates",[["party-plan-backyard","Party Plan Backyard"],["announcement-list-mail","Announcement List Mail"],["gift-thanks-track","Gift Thanks Track"],["photo-spot-setup","Photo Spot Setup"],["open-house-hours","Open House Hours"]]],
["newborns","Newborns","pediatric guides, registry data, meal trains",[["sleep-shift-schedule","Sleep Shift Schedule"],["diaper-stock-count","Diaper Stock Count"],["freezer-meal-train","Freezer Meal Train"],["visitor-rules-window","Visitor Rules Window"],["vaccine-visit-prep","Vaccine Visit Prep"]]],
["backyard-wedding","Backyard Weddings","budget guides, vendor rates, timeline templates",[["budget-split-sheet","Budget Split Sheet"],["guest-list-tiers","Guest List Tiers"],["playlist-build-dance","Playlist Build Dance"],["photo-timeline-day","Photo Timeline Day"],["favor-assembly-line","Favor Assembly Line"]]],
]

const title = (s) => s.split("-").map((w) => w[0].toUpperCase() + w.slice(1)).join(" ")
const ideas = []
for (const [laneId, laneTitle, source, concepts] of LANES) {
  for (const [concept, conceptTitle] of concepts) {
    for (const a of ANGLES) {
      const verb = { Audit: "Audits", Planner: "Plans", Matcher: "Matches", Archive: "Indexes", Budget: "Budgets", Simulator: "Simulates", Compare: "Compares", Tracker: "Tracks" }[a.id]
      const name = `${laneId}-${concept}-${a.title}-mcp`
      ideas.push({
        name, lane: laneTitle, laneId, angle: a.id, concept: conceptTitle,
        summary: `${verb} ${conceptTitle.toLowerCase()} in the ${laneTitle} lane. Uses ${source}. No paid API.`,
        source, labels: a.labels,
      })
    }
  }
}

const lines = [
  "# 2,000 extra MCP ideas — 50 new lanes (desk-check queue)",
  "",
  `Generated: ${new Date().toISOString().slice(0, 10)}`,
  "",
  `- Lanes: ${LANES.length} (none overlap the 40 lanes in mcp-1200-catalog.md)`,
  `- Ideas: ${ideas.length} (40 per lane: 5 concepts x 8 angles)`,
  "- Each idea: narrow sub-server, user-supplied or public/open data, no paid API.",
  "- Status: documented, NOT live-checked vs npm/registry. Run a live name check before building any one.",
  "",
  "| # | Server | Lane | Angle | Summary |",
  "|---|---|---|---|---|",
]
ideas.forEach((it, i) => lines.push(`| ${i + 1} | \`${it.name}\` | ${it.lane} | ${it.angle} | ${it.summary} |`))
lines.push("")
writeFileSync(resolve(root, "reports/mcp-2000-extra-catalog.md"), lines.join("\n"))
writeFileSync(resolve(root, "data/mcp-2000-extra.json"), JSON.stringify(ideas, null, 1))
console.log(`lanes=${LANES.length} ideas=${ideas.length}`)

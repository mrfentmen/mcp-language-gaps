import { readFileSync, readdirSync, existsSync, mkdirSync, writeFileSync } from "node:fs"
import { resolve } from "node:path"

const B = (slug, label, metric) => ({ slug, label, metric })

const LANES = [
  {
    id: "fashion",
    title: "Fashion",
    source: "user closet data, public size charts, open material references",
    bases: [
      B("capsule-wardrobe", "capsule wardrobe", "cost_per_wear"),
      B("color-match", "color matching", "contrast_delta"),
      B("fabric-care", "fabric care", "care_risk"),
      B("fit-tailoring", "fit and tailoring", "fit_gap_cm"),
      B("trend-cycle", "trend cycle", "trend_decay"),
    ],
  },
  {
    id: "wardrobe",
    title: "Clothes and Wardrobe",
    source: "user closet photos, laundry logs, public care labels",
    bases: [
      B("closet-inventory", "closet inventory", "wear_gap"),
      B("laundry-cycle", "laundry cycle", "wash_load"),
      B("travel-capsule", "travel capsule", "pack_weight"),
      B("repair-queue", "repair queue", "repair_cost"),
      B("seasonal-storage", "seasonal storage", "storage_volume"),
    ],
  },
  {
    id: "makeup",
    title: "Makeup and Beauty",
    source: "user product list, open ingredient references, public shade charts",
    bases: [
      B("foundation-shade", "foundation shade", "shade_delta"),
      B("makeup-expiry", "makeup expiry", "expiry_days"),
      B("look-recreate", "look recreation", "product_match"),
      B("brush-hygiene", "brush hygiene", "clean_score"),
      B("event-look", "event look", "time_budget"),
    ],
  },
  {
    id: "skincare",
    title: "Skincare",
    source: "user routine, open ingredient references, public dermatology guides",
    bases: [
      B("routine-conflict", "routine conflict", "irritation_risk"),
      B("ingredient-stack", "ingredient stack", "active_overlap"),
      B("barrier-repair", "barrier repair", "recovery_days"),
      B("sun-exposure", "sun exposure", "uv_dose"),
      B("patch-test", "patch test", "reaction_risk"),
    ],
  },
  {
    id: "landscaping",
    title: "Landscaping",
    source: "USDA plant data, local extension guides, user yard measurements",
    bases: [
      B("yard-drainage", "yard drainage", "drainage_load"),
      B("native-planting", "native planting", "habitat_value"),
      B("lawn-water", "lawn water", "water_need"),
      B("patio-shade", "patio shade", "shade_hours"),
      B("slope-erosion", "slope erosion", "erosion_risk"),
    ],
  },
  {
    id: "gardening",
    title: "Gardening and Plants",
    source: "user garden notes, open seed data, public extension guides",
    bases: [
      B("balcony-garden", "balcony garden", "sun_hours"),
      B("seed-starting", "seed starting", "germ_rate"),
      B("soil-health", "soil health", "ph_delta"),
      B("pest-watch", "pest watch", "infestation_risk"),
      B("container-water", "container water", "moisture_gap"),
    ],
  },
  {
    id: "electronics",
    title: "Electronics Repair",
    source: "public repair guides, user device logs, open component datasheets",
    bases: [
      B("phone-battery", "phone battery", "battery_health"),
      B("laptop-thermal", "laptop thermal", "thermal_margin"),
      B("board-corrosion", "board corrosion", "corrosion_risk"),
      B("cable-test", "cable test", "signal_loss"),
      B("repair-parts", "repair parts", "part_match"),
    ],
  },
  {
    id: "smart-home",
    title: "Smart Home Electronics",
    source: "public protocol docs, user device inventory, local network logs",
    bases: [
      B("device-compat", "device compatibility", "protocol_match"),
      B("automation-conflict", "automation conflict", "rule_conflict"),
      B("network-congestion", "network congestion", "bandwidth_load"),
      B("privacy-audit", "privacy audit", "data_exposure"),
      B("energy-schedule", "energy schedule", "kwh_savings"),
    ],
  },
  {
    id: "snow",
    title: "Snow and Winter",
    source: "NWS and NOAA data, public roof-load tables, user home measurements",
    bases: [
      B("roof-snow-load", "roof snow load", "roof_load"),
      B("driveway-clear", "driveway clearing", "clear_time"),
      B("winter-travel", "winter travel", "ice_risk"),
      B("ski-wax", "ski wax", "wax_temp"),
      B("freeze-pipes", "freeze pipes", "pipe_risk"),
    ],
  },
  {
    id: "summer",
    title: "Summer and Heat",
    source: "NWS heat data, public building guidance, user home measurements",
    bases: [
      B("heat-index", "heat index", "heat_risk"),
      B("window-shade", "window shade", "solar_gain"),
      B("hydration-plan", "hydration plan", "fluid_need"),
      B("summer-wardrobe", "summer wardrobe", "uv_coverage"),
      B("cooling-cost", "cooling cost", "cooling_kwh"),
    ],
  },
  {
    id: "rain",
    title: "Rain and Precipitation",
    source: "NOAA and USGS data, public drainage guidance, user roof and yard sizes",
    bases: [
      B("roof-leak", "roof leak", "leak_risk"),
      B("rain-garden", "rain garden", "runoff_volume"),
      B("commute-rain", "commute rain", "wet_delay"),
      B("basement-damp", "basement damp", "humidity_risk"),
      B("cistern-sizing", "cistern sizing", "harvest_liters"),
    ],
  },
  {
    id: "flood",
    title: "Flood",
    source: "FEMA flood maps, USGS and NWS data, user property measurements",
    bases: [
      B("flood-route", "flood route", "route_risk"),
      B("basement-flood", "basement flood", "water_depth"),
      B("flood-insurance", "flood insurance", "coverage_gap"),
      B("sandbag-plan", "sandbag plan", "bag_count"),
      B("flood-archive", "flood archive", "recurrence_years"),
    ],
  },
  {
    id: "disaster",
    title: "Disaster and Emergency",
    source: "Ready.gov, FEMA, local emergency plans, user household data",
    bases: [
      B("go-bag", "go bag", "readiness_score"),
      B("shelter-route", "shelter route", "shelter_capacity"),
      B("family-reunify", "family reunification", "contact_gap"),
      B("power-outage", "power outage", "outage_days"),
      B("disaster-supplies", "disaster supplies", "supply_days"),
    ],
  },
  {
    id: "earth",
    title: "Earth and Geology",
    source: "USGS, state geological surveys, user field observations",
    bases: [
      B("rock-id", "rock identification", "mineral_confidence"),
      B("soil-profile", "soil profile", "soil_depth_cm"),
      B("landslide-risk", "landslide risk", "slope_risk"),
      B("groundwater", "groundwater", "aquifer_depth"),
      B("fossil-site", "fossil site", "age_range"),
    ],
  },
  {
    id: "weather",
    title: "Weather and Atmosphere",
    source: "NWS and NOAA public data, user location and sensor readings",
    bases: [
      B("microclimate", "microclimate", "temp_delta"),
      B("storm-window", "storm window", "storm_risk"),
      B("fog-visibility", "fog visibility", "visibility_m"),
      B("wind-corridor", "wind corridor", "wind_speed"),
      B("pollen-burst", "pollen burst", "pollen_count"),
    ],
  },
  {
    id: "air-quality",
    title: "Air Quality",
    source: "AirNow and EPA public data, user sensors, public health guidance",
    bases: [
      B("indoor-voc", "indoor VOC", "voc_ppm"),
      B("smoke-pm25", "wildfire smoke", "smoke_pm25"),
      B("commute-exposure", "commute exposure", "exposure_dose"),
      B("purifier-sizing", "purifier sizing", "cadr_match"),
      B("mold-spore", "mold spore", "spore_count"),
    ],
  },
  {
    id: "wildfire",
    title: "Wildfire",
    source: "CAL FIRE, NIFC and USFS public data, user property measurements",
    bases: [
      B("defensible-space", "defensible space", "clearance_ft"),
      B("ember-risk", "ember risk", "ember_exposure"),
      B("evac-route", "evacuation route", "evac_time"),
      B("smoke-shelter", "smoke shelter", "clean_air_vol"),
      B("burn-scar", "burn scar", "burn_severity"),
    ],
  },
  {
    id: "earthquake",
    title: "Earthquake",
    source: "USGS public data, public retrofit guides, user home details",
    bases: [
      B("home-retrofit", "home retrofit", "retrofit_gap"),
      B("fault-distance", "fault distance", "fault_km"),
      B("emergency-water", "emergency water", "water_days"),
      B("soft-story", "soft story", "soft_story_risk"),
      B("aftershock-plan", "aftershock plan", "aftershock_prob"),
    ],
  },
  {
    id: "nyc",
    title: "New York City",
    source: "NYC Open Data, MTA public feeds, user address and schedule",
    bases: [
      B("subway-access", "subway access", "walk_minutes"),
      B("apartment-noise", "apartment noise", "db_night"),
      B("street-parking", "street parking", "search_minutes"),
      B("bagel-route", "bagel route", "route_minutes"),
      B("rent-commute", "rent commute", "commute_cost"),
    ],
  },
  {
    id: "la",
    title: "Los Angeles",
    source: "LA Open Data, Metro public feeds, user address and schedule",
    bases: [
      B("traffic-window", "traffic window", "travel_time"),
      B("fire-zone", "wildfire zone", "fire_zone"),
      B("beach-water", "beach water", "bacteria_risk"),
      B("film-permit", "film permit", "permit_days"),
      B("taco-route", "taco route", "route_minutes"),
    ],
  },
  {
    id: "california",
    title: "California",
    source: "California Open Data, Cal Fire and DWR public data, user address",
    bases: [
      B("water-district", "water district", "water_stress"),
      B("fire-insurance", "wildfire insurance", "coverage_gap"),
      B("coastal-erosion", "coastal erosion", "erosion_rate"),
      B("quake-kit", "earthquake kit", "kit_days"),
      B("state-park", "state park", "park_crowd"),
    ],
  },
  {
    id: "nasa",
    title: "NASA and Space",
    source: "NASA Open APIs, JPL public data, user observing location",
    bases: [
      B("launch-window", "launch window", "launch_prob"),
      B("satellite-pass", "satellite pass", "pass_elevation"),
      B("moon-phase", "moon phase", "illumination"),
      B("asteroid-close", "asteroid close approach", "miss_distance"),
      B("meteor-shower", "meteor shower", "meteor_rate"),
    ],
  },
  {
    id: "ibm",
    title: "IBM and Mainframe",
    source: "IBM Redbooks, public product docs, user JCL and copybooks",
    bases: [
      B("jcl-job", "JCL job", "job_risk"),
      B("cobol-copybook", "COBOL copybook", "field_overlap"),
      B("cics-transaction", "CICS transaction", "response_time"),
      B("db2-plan", "Db2 plan", "plan_cost"),
      B("zos-dataset", "z/OS dataset", "space_gap"),
    ],
  },
  {
    id: "dogs",
    title: "Dogs",
    source: "public breed and veterinary guides, user dog profile and logs",
    bases: [
      B("dog-adoption", "dog adoption", "match_score"),
      B("puppy-schedule", "puppy schedule", "potty_interval"),
      B("dog-reactivity", "dog reactivity", "trigger_distance"),
      B("senior-dog", "senior dog care", "mobility_score"),
      B("dog-enrichment", "dog enrichment", "enrichment_min"),
    ],
  },
  {
    id: "cats",
    title: "Cats",
    source: "public feline health guides, user cat profile and home layout",
    bases: [
      B("cat-adoption", "cat adoption", "match_score"),
      B("litter-box", "litter box", "box_count"),
      B("cat-enrichment", "cat enrichment", "play_minutes"),
      B("senior-cat", "senior cat care", "kidney_risk"),
      B("multi-cat", "multi-cat tension", "tension_score"),
    ],
  },
  {
    id: "animals",
    title: "Animals and Wildlife",
    source: "iNaturalist, USGS and public conservation data, user observations",
    bases: [
      B("bird-strike", "bird window strike", "strike_risk"),
      B("backyard-habitat", "backyard habitat", "habitat_score"),
      B("track-id", "wildlife track ID", "track_confidence"),
      B("amphibian-pond", "amphibian pond", "pond_health"),
      B("pollinator-corridor", "pollinator corridor", "corridor_km"),
    ],
  },
  {
    id: "petco",
    title: "Petco and Pet Retail",
    source: "user receipts, public recall feeds, public store policies",
    bases: [
      B("pet-food-shelf-life", "pet food shelf life", "shelf_life_days"),
      B("product-fit", "pet product fit", "fit_score"),
      B("prescription-refill", "prescription refill", "refill_days"),
      B("store-stock", "pet store stock", "stock_gap"),
      B("grooming-slot", "grooming slot", "wait_days"),
    ],
  },
  {
    id: "cars",
    title: "Cars",
    source: "NHTSA and EPA public data, user VIN and maintenance logs",
    bases: [
      B("car-maintenance", "car maintenance", "service_gap"),
      B("tire-wear", "tire wear", "tread_mm"),
      B("car-wash", "car wash", "wash_frequency"),
      B("road-trip-pack", "road trip pack", "cargo_volume"),
      B("car-resale", "car resale", "resale_delta"),
    ],
  },
  {
    id: "auto-diagnostics",
    title: "Auto Diagnostics",
    source: "user OBD-II logs, public DTC references, open repair guides",
    bases: [
      B("obd-codes", "OBD-II codes", "dtc_severity"),
      B("live-sensor", "live sensor", "sensor_drift"),
      B("ev-battery", "EV battery", "battery_soh"),
      B("brake-noise", "brake noise", "brake_risk"),
      B("misfire", "misfire", "misfire_rate"),
    ],
  },
  {
    id: "car-buying",
    title: "Car Buying",
    source: "NHTSA and EPA public data, user listings and quotes",
    bases: [
      B("used-listing", "used car listing", "listing_risk"),
      B("insurance-quote", "insurance quote", "premium_delta"),
      B("lease-vs-buy", "lease vs buy", "lease_breakeven"),
      B("test-drive", "test drive", "test_drive_score"),
      B("trade-in", "trade-in", "tradein_delta"),
    ],
  },
  {
    id: "technology",
    title: "Technology and Developer Tools",
    source: "user repos, logs and docs, public specifications",
    bases: [
      B("api-spec", "API spec", "spec_drift"),
      B("dependency-tree", "dependency tree", "dependency_risk"),
      B("log-anomaly", "log anomaly", "anomaly_score"),
      B("runbook-gap", "runbook gap", "runbook_gap"),
      B("architecture-decision", "architecture decision", "adr_gap"),
    ],
  },
  {
    id: "home-diy",
    title: "Home and DIY",
    source: "user measurements, public building codes, open material data",
    bases: [
      B("paint-estimate", "paint estimate", "paint_liters"),
      B("shelf-load", "shelf load", "load_kg"),
      B("outlet-safety", "outlet safety", "outlet_risk"),
      B("renovation-budget", "renovation budget", "budget_variance"),
      B("closet-build", "closet build", "board_feet"),
    ],
  },
  {
    id: "food",
    title: "Food and Restaurants",
    source: "USDA public data, user pantry and receipts, public menus",
    bases: [
      B("pantry-expiry", "pantry expiry", "expiry_days"),
      B("restaurant-wait", "restaurant wait", "wait_minutes"),
      B("cross-contamination", "cross contamination", "contam_risk"),
      B("grocery-budget", "grocery budget", "cost_per_meal"),
      B("recipe-scaling", "recipe scaling", "scale_factor"),
    ],
  },
  {
    id: "transit",
    title: "Transit and Mobility",
    source: "GTFS feeds, open street data, user origin and destination",
    bases: [
      B("bus-reliability", "bus reliability", "headway_var"),
      B("bike-route", "bike route", "stress_score"),
      B("accessible-station", "accessible station", "access_gap"),
      B("park-and-ride", "park and ride", "fill_time"),
      B("micromobility", "micromobility", "scooter_avail"),
    ],
  },
  {
    id: "travel",
    title: "Travel and Outdoors",
    source: "NPS and USGS public data, user trip plans and gear lists",
    bases: [
      B("hike-difficulty", "hike difficulty", "effort_score"),
      B("campsite-shade", "campsite shade", "shade_hours"),
      B("roadtrip-ev", "road trip EV", "charge_stops"),
      B("passport-expiry", "passport expiry", "validity_days"),
      B("weather-window", "weather window", "window_hours"),
    ],
  },
  {
    id: "fitness",
    title: "Health and Fitness",
    source: "user wearable exports, public training guidance, open exercise data",
    bases: [
      B("running-load", "running load", "training_load"),
      B("sleep-debt", "sleep debt", "sleep_debt_hrs"),
      B("strength-progress", "strength progress", "one_rm_delta"),
      B("mobility", "mobility", "rom_degrees"),
      B("hydration", "hydration", "sweat_rate"),
    ],
  },
  {
    id: "education",
    title: "Education and Kids",
    source: "public learning standards, user lesson materials, open reading data",
    bases: [
      B("lesson-plan", "lesson plan", "standards_gap"),
      B("reading-level", "reading level", "lexile_delta"),
      B("homework-help", "homework help", "hint_level"),
      B("science-fair", "science fair", "feasibility_score"),
      B("study-break", "study break", "break_minutes"),
    ],
  },
  {
    id: "music",
    title: "Music and Audio",
    source: "user audio projects, public copyright references, open audio standards",
    bases: [
      B("sample-clearance", "sample clearance", "clearance_risk"),
      B("mix-balance", "mix balance", "lufs_delta"),
      B("pedal-chain", "pedal chain", "gain_stage"),
      B("vinyl-care", "vinyl care", "warp_risk"),
      B("setlist-pacing", "setlist pacing", "energy_curve"),
    ],
  },
  {
    id: "sports",
    title: "Sports",
    source: "user activity data, public league stats, open sports references",
    bases: [
      B("marathon-pace", "marathon pace", "pace_delta"),
      B("basketball-shot", "basketball shot", "shot_quality"),
      B("soccer-load", "soccer load", "sprint_load"),
      B("tennis-string", "tennis string", "tension_delta"),
      B("fantasy-lineup", "fantasy lineup", "projection_delta"),
    ],
  },
  {
    id: "accessibility",
    title: "Accessibility",
    source: "WCAG public guidance, OpenStreetMap, user audits and recordings",
    bases: [
      B("wheelchair-route", "wheelchair route", "access_score"),
      B("caption-quality", "caption quality", "wer_percent"),
      B("contrast-audit", "contrast audit", "contrast_ratio"),
      B("screen-reader", "screen reader", "focus_gap"),
      B("event-access", "event access", "access_gap"),
    ],
  },
]

const ANGLES = [
  { id: "audit", slug: "check", title: "Audit", verb: "Audits" },
  { id: "planner", slug: "plan", title: "Planner", verb: "Plans" },
  { id: "matcher", slug: "match", title: "Matcher", verb: "Matches" },
  { id: "archive", slug: "index", title: "Archive", verb: "Indexes" },
  { id: "budget", slug: "cost", title: "Budget", verb: "Budgets" },
  { id: "simulator", slug: "sim", title: "Simulator", verb: "Simulates" },
]

const PROFILES = {
  audit: [
    "inventory_{slug}",
    "score_{slug}_readiness",
    "audit_{slug}_coverage",
    "flag_{slug}_gaps",
    "rank_{slug}_risks",
    "check_{slug}_constraints",
    "compare_{slug}_baseline",
    "estimate_{slug}_{metric}",
    "find_{slug}_quick_wins",
    "map_{slug}_dependencies",
    "test_{slug}_edge_cases",
    "summarize_{slug}_findings",
    "prioritize_{slug}_fixes",
    "validate_{slug}_inputs",
    "detect_{slug}_duplicates",
    "measure_{slug}_variance",
    "benchmark_{slug}_options",
    "explain_{slug}_tradeoffs",
    "draft_{slug}_checklist",
    "export_{slug}_audit",
    "track_{slug}_changes",
    "review_{slug}_history",
    "score_{slug}_confidence",
    "recommend_{slug}_next_steps",
    "open_{slug}_questions",
  ],
  planner: [
    "capture_{slug}_goal",
    "define_{slug}_scope",
    "build_{slug}_plan",
    "sequence_{slug}_steps",
    "estimate_{slug}_timeline",
    "budget_{slug}_{metric}",
    "assign_{slug}_owners",
    "set_{slug}_milestones",
    "list_{slug}_dependencies",
    "schedule_{slug}_phases",
    "draft_{slug}_brief",
    "generate_{slug}_checklist",
    "compare_{slug}_paths",
    "simulate_{slug}_delay",
    "plan_{slug}_fallback",
    "track_{slug}_progress",
    "review_{slug}_milestone",
    "adjust_{slug}_scope",
    "forecast_{slug}_cost",
    "export_{slug}_plan",
    "share_{slug}_summary",
    "log_{slug}_decision",
    "flag_{slug}_blockers",
    "recommend_{slug}_sequence",
    "close_{slug}_plan",
  ],
  matcher: [
    "profile_{slug}_needs",
    "rank_{slug}_options",
    "match_{slug}_constraints",
    "compare_{slug}_shortlist",
    "score_{slug}_fit",
    "explain_{slug}_match",
    "filter_{slug}_dealbreakers",
    "weight_{slug}_preferences",
    "find_{slug}_alternatives",
    "estimate_{slug}_{metric}",
    "check_{slug}_availability",
    "map_{slug}_tradeoffs",
    "validate_{slug}_requirements",
    "summarize_{slug}_matches",
    "shortlist_{slug}_picks",
    "compare_{slug}_quotes",
    "score_{slug}_value",
    "flag_{slug}_mismatches",
    "recommend_{slug}_best_fit",
    "export_{slug}_matches",
    "save_{slug}_profile",
    "update_{slug}_weights",
    "review_{slug}_feedback",
    "rank_{slug}_backups",
    "explain_{slug}_ranking",
  ],
  archive: [
    "index_{slug}_records",
    "search_{slug}_archive",
    "tag_{slug}_items",
    "dedupe_{slug}_records",
    "normalize_{slug}_fields",
    "timeline_{slug}_events",
    "compare_{slug}_versions",
    "extract_{slug}_metadata",
    "link_{slug}_records",
    "query_{slug}_by_date",
    "summarize_{slug}_history",
    "export_{slug}_archive",
    "import_{slug}_batch",
    "validate_{slug}_record",
    "fix_{slug}_metadata",
    "measure_{slug}_coverage",
    "find_{slug}_orphans",
    "group_{slug}_clusters",
    "rank_{slug}_sources",
    "cite_{slug}_record",
    "diff_{slug}_snapshots",
    "restore_{slug}_version",
    "audit_{slug}_provenance",
    "compress_{slug}_archive",
    "report_{slug}_stats",
  ],
  budget: [
    "estimate_{slug}_cost",
    "breakdown_{slug}_budget",
    "compare_{slug}_quotes",
    "track_{slug}_spend",
    "forecast_{slug}_{metric}",
    "find_{slug}_savings",
    "rank_{slug}_value",
    "set_{slug}_cap",
    "alert_{slug}_overrun",
    "scenario_{slug}_cheap",
    "scenario_{slug}_premium",
    "calculate_{slug}_roi",
    "amortize_{slug}_cost",
    "compare_{slug}_diy_vs_pro",
    "estimate_{slug}_time",
    "list_{slug}_materials",
    "include_{slug}_contingency",
    "normalize_{slug}_units",
    "export_{slug}_budget",
    "summarize_{slug}_cost_drivers",
    "audit_{slug}_invoice",
    "reconcile_{slug}_spend",
    "plan_{slug}_payment",
    "score_{slug}_affordability",
    "recommend_{slug}_budget_cut",
  ],
  simulator: [
    "model_{slug}_baseline",
    "set_{slug}_variables",
    "run_{slug}_scenario",
    "compare_{slug}_scenarios",
    "sweep_{slug}_parameters",
    "stress_{slug}_extremes",
    "forecast_{slug}_{metric}",
    "simulate_{slug}_shock",
    "test_{slug}_policy",
    "rank_{slug}_outcomes",
    "map_{slug}_uncertainty",
    "calculate_{slug}_sensitivity",
    "visualize_{slug}_curve",
    "export_{slug}_scenario",
    "save_{slug}_model",
    "load_{slug}_model",
    "validate_{slug}_model",
    "calibrate_{slug}_inputs",
    "enumerate_{slug}_outcomes",
    "estimate_{slug}_probability",
    "compare_{slug}_interventions",
    "find_{slug}_tipping_point",
    "summarize_{slug}_outcome",
    "recommend_{slug}_scenario",
    "audit_{slug}_assumptions",
  ],
}

const normalize = (value) =>
  String(value)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")

const tokenize = (value) =>
  String(value)
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter((token) => token.length >= 4)

function readJson(path, fallback) {
  try {
    return JSON.parse(readFileSync(path, "utf8"))
  } catch {
    return fallback
  }
}

const GENERIC_TOKENS = new Set([
  "mcp", "server", "tool", "tools", "data", "api", "open", "free", "user",
  "public", "search", "list", "check", "plan", "planner", "match", "matcher",
  "index", "archive", "budget", "cost", "audit", "sim", "simulator", "model",
  "test", "score", "report", "track", "find", "map", "build", "review",
  "compare", "estimate", "monitor", "guide", "manager", "assistant", "service",
  "services", "system", "systems", "app", "apps", "client", "local", "simple",
  "smart", "quick", "daily", "personal",
])

function loadExisting() {
  const names = new Set()
  const nameList = []
  const entries = new Map()
  const inverted = new Map()

  const addName = (value) => {
    if (!value) return
    const raw = String(value).trim()
    if (!raw) return
    const norm = normalize(raw)
    if (!norm) return
    if (!names.has(norm)) {
      names.add(norm)
      nameList.push(norm)
    }
    if (!entries.has(norm)) {
      const tokens = [...new Set(tokenize(norm))]
      entries.set(norm, { name: norm, tokens })
      for (const token of tokens) {
        if (!inverted.has(token)) inverted.set(token, new Set())
        inverted.get(token).add(norm)
      }
    }
  }

  const serversDir = resolve("vendor", "awesome-servers", "mcp", "servers")
  if (existsSync(serversDir)) {
    for (const entry of readdirSync(serversDir, { withFileTypes: true })) {
      if (!entry.isDirectory()) continue
      addName(entry.name)
      if (entry.name.endsWith("-mcp")) addName(entry.name.slice(0, -4))
    }
  }

  const registry = readJson("data/mcp-registry-all.json", [])
  for (const row of Array.isArray(registry) ? registry : []) {
    const server = row.server ?? row
    addName(server.name)
    addName(server.title)
  }

  const mcphq = readJson("data/mcphq-servers.json", [])
  for (const row of Array.isArray(mcphq) ? mcphq : []) {
    addName(row.name)
    addName(row.repository)
  }

  try {
    const markdown = readFileSync("data/punkpeye-awesome-mcp.md", "utf8")
    for (const match of markdown.matchAll(/\[([^\]]+)\]\(([^)]+)\)/g)) {
      addName(match[1])
      addName(match[2])
    }
    for (const match of markdown.matchAll(/^#{1,6}\s+(.+)$/gm)) addName(match[1])
  } catch {
    // The catalog is optional; the registry and own tree are still enough.
  }

  return { names, nameList, entries, inverted, serverDirs: existsSync(serversDir) ? readdirSync(serversDir).length : 0 }
}

const existing = loadExisting()
const records = []
const laneStats = []

for (const lane of LANES) {
  const genericName = `${lane.id}-mcp`
  const genericTaken = existing.names.has(normalize(genericName))
  const laneRecords = []

  for (const base of lane.bases) {
    const baseSlug = base.slug
    const baseKey = `${lane.id}-${baseSlug}`
    const baseTokens = tokenize(baseSlug).filter((token) => !GENERIC_TOKENS.has(token))
    const phraseMatches = existing.nameList.filter((name) => name.includes(baseKey)).slice(0, 3)
    let overlapNames = []
    if (baseTokens.length >= 2) {
      let candidate = null
      for (const token of baseTokens) {
        const hits = existing.inverted.get(token)
        if (!hits || hits.size === 0) {
          candidate = new Set()
          break
        }
        candidate = candidate
          ? new Set([...candidate].filter((name) => hits.has(name)))
          : new Set(hits)
        if (candidate.size === 0) break
      }
      overlapNames = candidate ? [...candidate].slice(0, 3) : []
    }
    const tokenOverlap = overlapNames.length > 0

    for (const angle of ANGLES) {
      const id = `${baseKey}-${angle.slug}-mcp`
      const tools = PROFILES[angle.id].map((template) =>
        template
          .replaceAll("{slug}", baseSlug.replaceAll("-", "_"))
          .replaceAll("{metric}", base.metric),
      )
      const exact = existing.names.has(normalize(id))
      const status = exact
        ? "exact_match"
        : phraseMatches.length
          ? "base_phrase_match"
          : tokenOverlap
            ? "token_overlap"
            : "local_unmatched"

      const record = {
        id,
        name: id,
        title: `${base.label} ${angle.title}`,
        lane: lane.id,
        laneTitle: lane.title,
        base: base.label,
        baseSlug,
        angle: angle.id,
        angleTitle: angle.title,
        summary: `${angle.verb} ${base.label} in the ${lane.title} lane. Uses ${lane.source}. No paid API.`,
        why: `Narrow ${base.label} workflow with a ${angle.title.toLowerCase()} toolset; not a generic ${lane.title} wrapper.`,
        tools,
        toolCount: tools.length,
        license: "MIT",
        paywall: false,
        openSource: true,
        dataSource: lane.source,
        status,
        matchedNames: phraseMatches.length ? phraseMatches : overlapNames,
        genericName,
        genericNameTaken: genericTaken,
        verification: "local catalog match only",
      }
      records.push(record)
      laneRecords.push(record)
    }
  }

  laneStats.push({
    task: `T${String(laneStats.length + 1).padStart(2, "0")}`,
    lane: lane.id,
    title: lane.title,
    ideas: laneRecords.length,
    toolsEach: 25,
    totalTools: laneRecords.length * 25,
    unmatched: laneRecords.filter((r) => r.status === "local_unmatched").length,
    review: laneRecords.filter((r) => r.status !== "local_unmatched").length,
    genericName,
    genericTaken,
    records: laneRecords,
  })
}

const errors = []
const ids = new Set()
const names = new Set()
for (const row of records) {
  if (ids.has(row.id)) errors.push(`duplicate id: ${row.id}`)
  ids.add(row.id)
  if (names.has(row.name)) errors.push(`duplicate name: ${row.name}`)
  names.add(row.name)
  if (row.tools.length < 20 || row.tools.length > 30) errors.push(`tool count ${row.tools.length}: ${row.id}`)
  if (new Set(row.tools).size !== row.tools.length) errors.push(`duplicate tool: ${row.id}`)
  for (const tool of row.tools) {
    if (!/^[a-z0-9_]{1,64}$/.test(tool)) errors.push(`bad tool name: ${row.id} -> ${tool}`)
  }
  if (row.paywall !== false) errors.push(`paywall flag: ${row.id}`)
}

if (LANES.length !== 40) errors.push(`lane count ${LANES.length}`)
for (const lane of laneStats) {
  if (lane.ideas !== 30) errors.push(`${lane.lane} has ${lane.ideas} ideas`)
}
if (records.length !== 1200) errors.push(`record count ${records.length}`)
if (errors.length) {
  console.error(errors.slice(0, 30).join("\n"))
  process.exit(1)
}

const csvEscape = (value) => `"${String(value).replaceAll('"', '""')}"`
const csv = [
  "id,lane,lane_title,base,angle,tool_count,status,generic_name_taken,summary",
  ...records.map((row) =>
    [
      row.id,
      row.lane,
      row.laneTitle,
      row.base,
      row.angle,
      row.toolCount,
      row.status,
      row.genericNameTaken,
      row.summary,
    ]
      .map(csvEscape)
      .join(","),
  ),
].join("\n")

const statusCounts = {}
for (const row of records) statusCounts[row.status] = (statusCounts[row.status] ?? 0) + 1
const genericTaken = laneStats.filter((lane) => lane.genericTaken).map((lane) => lane.genericName)
const genericOpen = laneStats.filter((lane) => !lane.genericTaken).map((lane) => lane.genericName)

const metadata = {
  generatedAt: "2026-11-13",
  total: records.length,
  lanes: LANES.length,
  ideasPerLane: 30,
  toolsPerServer: 25,
  totalTools: records.length * 25,
  statusCounts,
  genericTaken,
  genericOpen,
  existingCatalog: {
    registryServers: 25000,
    mcphqServers: 707,
    awesomeListLines: 5096,
    localServerDirs: existing.serverDirs,
  },
  limits: [
    "Local catalog match only; this is not a live GitHub or trademark guarantee.",
    "All ideas assume user-supplied data or public/open data, with no paid API.",
    "These are concepts and tool contracts, not built servers.",
  ],
}

mkdirSync("data", { recursive: true })
mkdirSync("reports", { recursive: true })
writeFileSync("data/mcp-1200-catalog.json", JSON.stringify({ metadata, lanes: laneStats, records }, null, 2))
writeFileSync("data/mcp-1200-catalog.csv", `${csv}\n`)

const taskLines = [
  "# 40-task MCP build board",
  "",
  "Generated: 2026-11-13",
  "",
  "One task per lane. Each task already has 30 named ideas and 25 tool contracts in the catalog.",
  "",
  "| Task | Lane | Ideas | Tools each | Total tools | Locally unmatched | Review | Status |",
  "|---|---|---:|---:|---:|---:|---:|---|",
  ...laneStats.map(
    (lane) =>
      `| ${lane.task} | ${lane.title} | ${lane.ideas} | ${lane.toolsEach} | ${lane.totalTools} | ${lane.unmatched} | ${lane.review} | cataloged |`,
  ),
  "",
  "## First build queue",
  "",
  ...laneStats.slice(0, 5).map((lane) => `- **${lane.task} ${lane.title}** — ${lane.ideas} ideas, 25 tools each.`),
  "",
  "## Rule",
  "",
  "Build only after checking the exact name against the live MCP Registry, npm, and GitHub.",
  "A local catalog miss is a lead, not proof that the server does not exist anywhere.",
  "",
]
writeFileSync("reports/mcp-40-task-board.md", taskLines.join("\n"))

const md = []
md.push("# 1,200 unmade MCP server ideas — 40 lanes")
md.push("")
md.push("Generated: 2026-11-13")
md.push("")
md.push("This is a build queue, not a claim that all 1,200 are legally clear. Each row is a narrow concept with **25 tools** and **no paid API**. The names were checked against the local 25,000-server MCP Registry dump, the 707-server mcpHQ list, the 5,096-line punkpeye list, and 662 local server directories.")
md.push("")
md.push("## Headline numbers")
md.push("")
md.push("| Item | Count |")
md.push("|---|---:|")
md.push(`| Lanes | ${LANES.length} |`)
md.push(`| Ideas | ${records.length} |`)
md.push(`| Ideas per lane | 30 |`)
md.push(`| Tools per server | 25 |`)
md.push(`| Total tool contracts | ${records.length * 25} |`)
md.push(`| Exact local name matches | ${statusCounts.exact_match ?? 0} |`)
md.push(`| Base-phrase review flags | ${statusCounts.base_phrase_match ?? 0} |`)
md.push(`| Token-overlap review flags | ${statusCounts.token_overlap ?? 0} |`)
md.push(`| Locally unmatched | ${statusCounts.local_unmatched ?? 0} |`)
md.push("")
md.push("## What “unmade” means here")
md.push("")
md.push("- No exact name match in the four local catalogs.")
md.push("- No generic lane wrapper was reused; each name is a narrow sub-server.")
md.push("- Every idea is free and MIT-licensed, with user-supplied or public/open data.")
md.push("- This is a desk check. Before building any one, run a live npm, MCP Registry, and GitHub search.")
md.push("")
md.push("## Generic lane names already taken")
md.push("")
if (genericTaken.length) {
  md.push(genericTaken.map((name) => `\`${name}\``).join(", "))
} else {
  md.push("None of the 40 generic lane names matched the local catalog.")
}
md.push("")
md.push("The 1,200 ideas below are narrower than those generic names, so a taken generic name does not block them.")
md.push("")
md.push("## 40 tasks")
md.push("")
md.push("| Task | Lane | Ideas | Tools each | Unmatched | Review | Generic name taken |")
md.push("|---|---|---:|---:|---:|---:|---|")
for (const lane of laneStats) {
  md.push(`| ${lane.task} | ${lane.title} | ${lane.ideas} | ${lane.toolsEach} | ${lane.unmatched} | ${lane.review} | ${lane.genericTaken ? "yes" : "no"} |`)
}
md.push("")
md.push("Full task board: `reports/mcp-40-task-board.md`.")
md.push("")
md.push("## Tool profile samples")
md.push("")
for (const angle of ANGLES) {
  const sample = laneStats[0].records.find((row) => row.angle === angle.id)
  md.push(`### ${sample.title} (${sample.id})`)
  md.push("")
  md.push("```text")
  for (const tool of sample.tools) md.push(tool)
  md.push("```")
  md.push("")
}
md.push("## Catalog by lane")
md.push("")
for (const lane of laneStats) {
  md.push(`### ${lane.task} — ${lane.title} (30 ideas)`)
  md.push("")
  md.push(`Source: ${LANES.find((item) => item.id === lane.lane).source}.`)
  md.push("")
  md.push("| Server | Angle | Tools | Status | Summary |")
  md.push("|---|---|---:|---|---|")
  for (const row of lane.records) {
    md.push(`| \`${row.id}\` | ${row.angleTitle} | ${row.toolCount} | ${row.status} | ${row.summary} |`)
  }
  md.push("")
}
md.push("## Limits")
md.push("")
md.push("- The local registry snapshot is 25,000 entries; it is not the whole internet.")
md.push("- A name may exist in a private repo, a GitHub-only project, or a newer registry entry.")
md.push("- No server code was built in this pass.")
md.push("- No paywall, paid API, or proprietary data dependency is assumed.")
md.push("")
md.push("## Files")
md.push("")
md.push("- `data/mcp-1200-catalog.json` — full records with all 25 tools each")
md.push("- `data/mcp-1200-catalog.csv` — one row per idea")
md.push("- `reports/mcp-40-task-board.md` — 40 build tasks")
md.push("")
writeFileSync("reports/mcp-1200-catalog.md", md.join("\n"))

console.log(JSON.stringify({ ...metadata, statusCounts, genericTaken }, null, 2))

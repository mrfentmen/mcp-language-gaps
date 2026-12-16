import { generateServers } from "./build_collection_batch.mjs"

const bases = [
  // NYC
  {
    audit: "nyc-subway-access-check-mcp",
    title: "Subway Access Audit",
    prefix: "subway_access",
    entity: "station access item",
    summary: "Audit station entrances, elevators, fare tools and transfer walks for subway access.",
    categories: ["Entrances", "Elevators", "Fare", "Transfers"],
    metric: ["access_minutes", "Access minutes", "min", 15, "lower"],
    samples: [
      ["Main entrance", 0, 8, 0, "good"],
      ["Elevator status", 1, 1, 0, "fair"],
      ["OMNY card", 2, 1, 0, "good"],
      ["Transfer walk", 3, 12, 0, "good"],
    ],
    budget: [
      ["Station access survey", 0],
      ["Elevator repair fund", 500],
      ["OMNY card", 0],
      ["Transfer route map", 0],
    ],
    keywords: ["nyc", "subway", "access", "transit", "elevator"],
  },
  {
    audit: "nyc-apartment-noise-check-mcp",
    title: "Apartment Noise Audit",
    prefix: "apartment_noise",
    entity: "noise reading",
    summary: "Audit street, neighbor, HVAC and night noise readings for an apartment.",
    categories: ["Street", "Neighbor", "HVAC", "Night"],
    metric: ["noise_db", "Noise", "dB", 45, "lower"],
    samples: [
      ["Street-facing wall", 0, 52, 0, "fair"],
      ["Shared wall", 1, 40, 0, "good"],
      ["HVAC vent", 2, 48, 0, "fair"],
      ["Night bedroom", 3, 38, 0, "good"],
    ],
    budget: [
      ["Door seal", 40],
      ["Window insert", 250],
      ["HVAC service", 180],
      ["White noise machine", 50],
    ],
    keywords: ["nyc", "apartment", "noise", "housing", "quiet"],
  },
  {
    audit: "nyc-street-parking-check-mcp",
    title: "Street Parking Audit",
    prefix: "street_parking",
    entity: "parking block",
    summary: "Audit parking signs, meters, sweep windows and garage fallback for a street parking plan.",
    categories: ["Signs", "Meters", "Sweep", "Garage"],
    metric: ["park_minutes", "Park minutes", "min", 20, "lower"],
    samples: [
      ["Sign survey", 0, 8, 0, "good"],
      ["Meter zone", 1, 4, 0, "good"],
      ["Sweep window", 2, 15, 0, "fair"],
      ["Garage fallback", 3, 6, 40, "good"],
    ],
    budget: [
      ["Sign survey", 0],
      ["Meter app", 0],
      ["Sweep reminder", 0],
      ["Garage reserve", 120],
    ],
    keywords: ["nyc", "parking", "street", "meter", "garage"],
  },
  {
    audit: "nyc-bagel-route-check-mcp",
    title: "Bagel Route Audit",
    prefix: "bagel_route",
    entity: "bagel stop",
    summary: "Audit bagel stops, walking time, freshness windows and budget for a bagel route.",
    categories: ["Stops", "Walk", "Freshness", "Budget"],
    metric: ["route_minutes", "Route minutes", "min", 45, "lower"],
    samples: [
      ["Main bagel stop", 0, 15, 6, "new"],
      ["Backup bakery", 1, 12, 5, "good"],
      ["Walk link", 2, 20, 0, "good"],
      ["Coffee stop", 3, 8, 4, "good"],
    ],
    budget: [
      ["Bagels", 18],
      ["Coffee", 12],
      ["Walk route", 0],
      ["Backup stop", 15],
    ],
    keywords: ["nyc", "bagel", "route", "food", "walking"],
  },
  {
    audit: "nyc-rent-commute-check-mcp",
    title: "Rent Commute Audit",
    prefix: "rent_commute",
    entity: "commute option",
    summary: "Audit rent, commute time, transfers and monthly pass costs for apartment choices.",
    categories: ["Rent", "Commute", "Transfers", "Pass"],
    metric: ["commute_minutes", "Commute minutes", "min", 45, "lower"],
    samples: [
      ["Apartment A rent", 0, 2400, 0, "good"],
      ["Door-to-door commute", 1, 38, 0, "good"],
      ["Transfer count", 2, 2, 0, "good"],
      ["Monthly pass", 3, 132, 132, "new"],
    ],
    budget: [
      ["Rent deposit", 2400],
      ["Metro pass", 132],
      ["Moving van", 300],
      ["Commute trial", 0],
    ],
    keywords: ["nyc", "rent", "commute", "apartment", "transit"],
  },

  // LA
  {
    audit: "la-traffic-window-check-mcp",
    title: "Traffic Window Audit",
    prefix: "traffic_window",
    entity: "traffic window",
    summary: "Audit departure windows, freeway segments, incidents and alternate routes for LA traffic.",
    categories: ["Departure", "Freeway", "Incidents", "Alternate"],
    metric: ["travel_minutes", "Travel minutes", "min", 45, "lower"],
    samples: [
      ["Morning departure", 0, 35, 0, "good"],
      ["Freeway segment", 1, 50, 0, "fair"],
      ["Incident check", 2, 10, 0, "good"],
      ["Alternate route", 3, 40, 0, "good"],
    ],
    budget: [
      ["Route survey", 0],
      ["Fuel", 40],
      ["Toll pass", 60],
      ["Transit backup", 20],
    ],
    keywords: ["la", "traffic", "freeway", "commute", "route"],
  },
  {
    audit: "la-fire-zone-check-mcp",
    title: "Wildfire Zone Audit",
    prefix: "fire_zone",
    entity: "fire zone item",
    summary: "Audit fire zone status, defensible space, evacuation route and insurance for an LA property.",
    categories: ["Zone", "Defensible Space", "Route", "Insurance"],
    metric: ["defensible_ft", "Defensible space", "ft", 100, "higher"],
    samples: [
      ["Zone map", 0, 1, 0, "good"],
      ["Defensible space", 1, 100, 500, "good"],
      ["Evacuation route", 2, 12, 0, "good"],
      ["Insurance policy", 3, 1, 1800, "good"],
    ],
    budget: [
      ["Zone report", 0],
      ["Brush clearing", 500],
      ["Go bag", 80],
      ["Insurance review", 0],
    ],
    keywords: ["la", "wildfire", "fire-zone", "defensible-space", "insurance"],
  },
  {
    audit: "la-beach-water-check-mcp",
    title: "Beach Water Audit",
    prefix: "beach_water",
    entity: "beach sample",
    summary: "Audit bacteria readings, closures, access and testing cadence for LA beach water.",
    categories: ["Bacteria", "Closure", "Access", "Testing"],
    metric: ["bacteria_mpn", "Bacteria", "MPN/100mL", 100, "lower"],
    samples: [
      ["Surf zone sample", 0, 45, 0, "good"],
      ["Closure status", 1, 1, 0, "good"],
      ["Access path", 2, 2, 0, "good"],
      ["Lab test", 3, 1, 40, "new"],
    ],
    budget: [
      ["Water test kit", 40],
      ["Beach parking", 15],
      ["Rinse station", 0],
      ["Closure alert", 0],
    ],
    keywords: ["la", "beach", "water-quality", "bacteria", "ocean"],
  },
  {
    audit: "la-film-permit-check-mcp",
    title: "Film Permit Audit",
    prefix: "film_permit",
    entity: "permit item",
    summary: "Audit film permit status, location fees, parking and insurance for an LA shoot.",
    categories: ["Permit", "Location", "Parking", "Insurance"],
    metric: ["permit_days", "Permit days", "days", 3, "higher"],
    samples: [
      ["Film permit", 0, 5, 600, "good"],
      ["Location fee", 1, 1, 1200, "good"],
      ["Parking plan", 2, 4, 300, "good"],
      ["Insurance certificate", 3, 1, 500, "good"],
    ],
    budget: [
      ["Permit fee", 600],
      ["Location fee", 1200],
      ["Parking", 300],
      ["Insurance", 500],
    ],
    keywords: ["la", "film", "permit", "production", "location"],
  },
  {
    audit: "la-taco-route-check-mcp",
    title: "Taco Route Audit",
    prefix: "taco_route",
    entity: "taco stop",
    summary: "Audit taco stops, walking time, price and closing windows for an LA taco route.",
    categories: ["Stops", "Walk", "Price", "Hours"],
    metric: ["route_minutes", "Route minutes", "min", 60, "lower"],
    samples: [
      ["Taco stand", 0, 20, 8, "new"],
      ["Truck stop", 1, 15, 10, "good"],
      ["Walk link", 2, 25, 0, "good"],
      ["Late stop", 3, 10, 9, "good"],
    ],
    budget: [
      ["Tacos", 27],
      ["Drinks", 9],
      ["Parking", 10],
      ["Route map", 0],
    ],
    keywords: ["la", "taco", "route", "food", "walking"],
  },

  // NASA
  {
    audit: "nasa-launch-window-check-mcp",
    title: "Launch Window Audit",
    prefix: "launch_window",
    entity: "launch window",
    summary: "Audit launch dates, weather constraints, range status and backup windows.",
    categories: ["Date", "Weather", "Range", "Backup"],
    metric: ["window_hours", "Window hours", "h", 2, "higher"],
    samples: [
      ["Primary window", 0, 4, 0, "good"],
      ["Weather check", 1, 2, 0, "good"],
      ["Range status", 2, 1, 0, "good"],
      ["Backup window", 3, 3, 0, "good"],
    ],
    budget: [
      ["Range fee", 0],
      ["Weather brief", 0],
      ["Travel", 400],
      ["Backup window", 0],
    ],
    keywords: ["nasa", "launch", "window", "space", "weather"],
  },
  {
    audit: "nasa-satellite-pass-check-mcp",
    title: "Satellite Pass Audit",
    prefix: "satellite_pass",
    entity: "satellite pass",
    summary: "Audit pass time, elevation, visibility and radio setup for a satellite pass.",
    categories: ["Time", "Elevation", "Visibility", "Radio"],
    metric: ["elevation_deg", "Elevation", "deg", 30, "higher"],
    samples: [
      ["Pass time", 0, 19, 0, "good"],
      ["Max elevation", 1, 45, 0, "good"],
      ["Visibility window", 2, 8, 0, "good"],
      ["Radio setup", 3, 1, 120, "good"],
    ],
    budget: [
      ["Antenna", 120],
      ["Radio", 80],
      ["Tracking app", 0],
      ["Cable", 20],
    ],
    keywords: ["nasa", "satellite", "pass", "orbit", "radio"],
  },
  {
    audit: "nasa-moon-phase-check-mcp",
    title: "Moon Phase Audit",
    prefix: "moon_phase",
    entity: "moon observation",
    summary: "Audit moon phase, rise time, cloud cover and viewing location for a night observation.",
    categories: ["Phase", "Rise", "Cloud", "Location"],
    metric: ["illumination_pct", "Illumination", "%", 50, "higher"],
    samples: [
      ["Waxing moon", 0, 62, 0, "good"],
      ["Moonrise", 1, 19, 0, "good"],
      ["Cloud cover", 2, 25, 0, "good"],
      ["Viewing spot", 3, 1, 0, "good"],
    ],
    budget: [
      ["Binoculars", 100],
      ["Tripod", 40],
      ["Red light", 15],
      ["Viewing permit", 0],
    ],
    keywords: ["nasa", "moon", "phase", "night-sky", "observation"],
  },
  {
    audit: "nasa-asteroid-close-check-mcp",
    title: "Asteroid Close Approach Audit",
    prefix: "asteroid_close",
    entity: "close approach",
    summary: "Audit close approach date, distance, size and observation plan for an asteroid.",
    categories: ["Date", "Distance", "Size", "Observation"],
    metric: ["distance_lunar", "Distance", "lunar distances", 10, "higher"],
    samples: [
      ["Approach date", 0, 1, 0, "good"],
      ["Close distance", 1, 6, 0, "good"],
      ["Asteroid size", 2, 30, 0, "good"],
      ["Observation plan", 3, 1, 0, "good"],
    ],
    budget: [
      ["Telescope time", 0],
      ["Tracking software", 0],
      ["Travel", 50],
      ["Camera adapter", 80],
    ],
    keywords: ["nasa", "asteroid", "close-approach", "space", "telescope"],
  },
  {
    audit: "nasa-meteor-shower-check-mcp",
    title: "Meteor Shower Audit",
    prefix: "meteor_shower",
    entity: "shower plan",
    summary: "Audit peak date, radiant position, dark-sky site and gear for a meteor shower.",
    categories: ["Peak", "Radiant", "Site", "Gear"],
    metric: ["dark_hours", "Dark hours", "h", 4, "higher"],
    samples: [
      ["Peak night", 0, 6, 0, "good"],
      ["Radiant position", 1, 1, 0, "good"],
      ["Dark-sky site", 2, 5, 0, "good"],
      ["Gear kit", 3, 1, 80, "good"],
    ],
    budget: [
      ["Park pass", 10],
      ["Blanket", 30],
      ["Red flashlight", 15],
      ["Thermos", 25],
    ],
    keywords: ["nasa", "meteor", "shower", "night-sky", "observation"],
  },

  // IBM
  {
    audit: "ibm-jcl-job-check-mcp",
    title: "JCL Job Audit",
    prefix: "jcl_job",
    entity: "JCL job",
    summary: "Audit JCL steps, condition codes, datasets and restart plan for a batch job.",
    categories: ["Steps", "Condition", "Datasets", "Restart"],
    metric: ["step_count", "Step count", "steps", 6, "lower"],
    samples: [
      ["Compile step", 0, 1, 0, "good"],
      ["Condition code", 1, 0, 0, "good"],
      ["Input dataset", 2, 3, 0, "good"],
      ["Restart plan", 3, 1, 0, "good"],
    ],
    budget: [
      ["Job run", 0],
      ["Dataset storage", 40],
      ["Restart test", 0],
      ["Documentation", 0],
    ],
    keywords: ["ibm", "jcl", "mainframe", "batch", "job"],
  },
  {
    audit: "ibm-cobol-copybook-check-mcp",
    title: "COBOL Copybook Audit",
    prefix: "cobol_copybook",
    entity: "copybook field",
    summary: "Audit copybook fields, PIC clauses, redefines and record length for a COBOL program.",
    categories: ["Fields", "PIC", "Redefines", "Length"],
    metric: ["field_count", "Field count", "fields", 40, "lower"],
    samples: [
      ["Customer record", 0, 12, 0, "good"],
      ["PIC clause", 1, 8, 0, "good"],
      ["Redefine block", 2, 2, 0, "good"],
      ["Record length", 3, 320, 0, "good"],
    ],
    budget: [
      ["Copybook scan", 0],
      ["Parser", 0],
      ["Test data", 20],
      ["Review", 0],
    ],
    keywords: ["ibm", "cobol", "copybook", "mainframe", "parser"],
  },
  {
    audit: "ibm-cics-transaction-check-mcp",
    title: "CICS Transaction Audit",
    prefix: "cics_transaction",
    entity: "CICS transaction",
    summary: "Audit CICS transaction names, programs, files and response targets.",
    categories: ["Names", "Programs", "Files", "Response"],
    metric: ["response_ms", "Response time", "ms", 500, "lower"],
    samples: [
      ["Inquiry transaction", 0, 1, 0, "good"],
      ["Program map", 1, 4, 0, "good"],
      ["File control", 2, 2, 0, "good"],
      ["Response target", 3, 250, 0, "good"],
    ],
    budget: [
      ["CICS region", 100],
      ["Monitoring", 50],
      ["Test cycle", 0],
      ["Documentation", 0],
    ],
    keywords: ["ibm", "cics", "transaction", "mainframe", "response"],
  },
  {
    audit: "ibm-db2-plan-check-mcp",
    title: "Db2 Plan Audit",
    prefix: "db2_plan",
    entity: "Db2 plan",
    summary: "Audit Db2 plans, packages, bind options and access paths for a mainframe workload.",
    categories: ["Plans", "Packages", "Bind", "Access"],
    metric: ["plan_count", "Plan count", "plans", 10, "lower"],
    samples: [
      ["Online plan", 0, 2, 0, "good"],
      ["Batch package", 1, 5, 0, "good"],
      ["Bind options", 2, 3, 0, "good"],
      ["Access path", 3, 4, 0, "good"],
    ],
    budget: [
      ["Plan analysis", 0],
      ["Bind test", 0],
      ["DBA review", 200],
      ["Documentation", 0],
    ],
    keywords: ["ibm", "db2", "plan", "mainframe", "database"],
  },
  {
    audit: "ibm-zos-dataset-check-mcp",
    title: "z/OS Dataset Audit",
    prefix: "zos_dataset",
    entity: "z/OS dataset",
    summary: "Audit dataset names, space, retention and backup status for z/OS data.",
    categories: ["Names", "Space", "Retention", "Backup"],
    metric: ["used_tracks", "Used tracks", "tracks", 1000, "lower"],
    samples: [
      ["Master dataset", 0, 600, 0, "good"],
      ["Temp dataset", 1, 200, 0, "good"],
      ["Retention rule", 2, 1, 0, "good"],
      ["Backup copy", 3, 1, 30, "good"],
    ],
    budget: [
      ["Storage", 30],
      ["Backup", 20],
      ["Cleanup", 0],
      ["Review", 0],
    ],
    keywords: ["ibm", "zos", "dataset", "mainframe", "storage"],
  },

  // Animals
  {
    audit: "animals-bird-strike-check-mcp",
    title: "Bird Strike Audit",
    prefix: "bird_strike",
    entity: "window",
    summary: "Audit window strike risk, decals, lighting and feeder placement for a building.",
    categories: ["Windows", "Decals", "Lighting", "Feeders"],
    metric: ["strike_risk", "Strike risk", "points", 2, "lower"],
    samples: [
      ["Large window", 0, 4, 120, "worn"],
      ["Decal coverage", 1, 60, 30, "fair"],
      ["Night lighting", 2, 2, 0, "fair"],
      ["Feeder distance", 3, 1, 20, "good"],
    ],
    budget: [
      ["Window decals", 30],
      ["Exterior film", 120],
      ["Motion lights", 40],
      ["Feeder move", 0],
    ],
    keywords: ["animals", "birds", "window-strike", "wildlife", "conservation"],
  },
  {
    audit: "animals-backyard-habitat-check-mcp",
    title: "Backyard Habitat Audit",
    prefix: "backyard_habitat",
    entity: "habitat feature",
    summary: "Audit native plants, water, shelter and pesticide use in a backyard habitat.",
    categories: ["Plants", "Water", "Shelter", "Pesticide"],
    metric: ["native_species", "Native species", "species", 5, "higher"],
    samples: [
      ["Native plants", 0, 6, 80, "good"],
      ["Water source", 1, 1, 40, "good"],
      ["Brush shelter", 2, 2, 0, "good"],
      ["Pesticide-free zone", 3, 1, 0, "good"],
    ],
    budget: [
      ["Native plants", 80],
      ["Bird bath", 40],
      ["Brush pile", 0],
      ["Pesticide test", 0],
    ],
    keywords: ["animals", "habitat", "backyard", "native-plants", "wildlife"],
  },
  {
    audit: "animals-track-id-check-mcp",
    title: "Wildlife Track ID Audit",
    prefix: "track_id",
    entity: "track",
    summary: "Audit track photos, gait pattern, substrate and reference guides for wildlife ID.",
    categories: ["Photos", "Gait", "Substrate", "Guides"],
    metric: ["track_count", "Track count", "tracks", 3, "higher"],
    samples: [
      ["Front track", 0, 4, 0, "good"],
      ["Gait pattern", 1, 1, 0, "good"],
      ["Mud substrate", 2, 3, 0, "good"],
      ["Field guide", 3, 1, 25, "new"],
    ],
    budget: [
      ["Track guide", 25],
      ["Measuring tape", 5],
      ["Trail camera", 120],
      ["Print kit", 15],
    ],
    keywords: ["animals", "wildlife", "tracks", "identification", "field-guide"],
  },
  {
    audit: "animals-amphibian-pond-check-mcp",
    title: "Amphibian Pond Audit",
    prefix: "amphibian_pond",
    entity: "pond feature",
    summary: "Audit pond water, cover, breeding habitat and predator control for amphibians.",
    categories: ["Water", "Cover", "Breeding", "Predators"],
    metric: ["pond_depth", "Pond depth", "in", 18, "higher"],
    samples: [
      ["Pond water", 0, 24, 0, "good"],
      ["Plant cover", 1, 60, 40, "good"],
      ["Breeding shelf", 2, 12, 30, "good"],
      ["Predator screen", 3, 1, 20, "good"],
    ],
    budget: [
      ["Liner", 80],
      ["Native plants", 40],
      ["Water test", 25],
      ["Predator screen", 20],
    ],
    keywords: ["animals", "amphibian", "pond", "habitat", "frogs"],
  },
  {
    audit: "animals-pollinator-corridor-check-mcp",
    title: "Pollinator Corridor Audit",
    prefix: "pollinator_corridor",
    entity: "corridor patch",
    summary: "Audit flower patches, bloom windows, nesting sites and pesticide gaps along a pollinator corridor.",
    categories: ["Patches", "Bloom", "Nesting", "Pesticide"],
    metric: ["bloom_weeks", "Bloom weeks", "weeks", 12, "higher"],
    samples: [
      ["Front patch", 0, 16, 60, "good"],
      ["Side strip", 1, 10, 40, "good"],
      ["Nesting block", 2, 1, 25, "good"],
      ["Pesticide-free buffer", 3, 1, 0, "good"],
    ],
    budget: [
      ["Seed mix", 60],
      ["Nesting block", 25],
      ["Water station", 20],
      ["Signage", 15],
    ],
    keywords: ["animals", "pollinators", "corridor", "bees", "habitat"],
  },
]

function slug(value) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")
}

function categoriesFor(labels) {
  return labels.map((label, index) => ({ id: slug(label), label, baseline: index === 0 ? 2 : 1 }))
}

function dependenciesFor(categories) {
  return categories.map((category) => ({ id: category.id, label: category.label, categories: [category.id] }))
}

function sampleFor(prefix, rows, categories) {
  return rows.map(([name, categoryIndex, quantity, cost, condition]) => ({
    id: `${prefix}-${slug(name)}`,
    name,
    category: categories[categoryIndex].id,
    tags: [categories[categoryIndex].id],
    cost,
    quantity,
    condition,
  }))
}

function budgetSampleFor(prefix, rows, categories) {
  return rows.map(([name, cost], index) => ({
    id: `${prefix}_budget-${slug(name)}`,
    name,
    category: categories[index].id,
    tags: ["budget"],
    cost,
    quantity: cost,
    condition: "new",
  }))
}

function budgetCap(rows) {
  const total = rows.reduce((sum, [, cost]) => sum + cost, 0)
  return Math.ceil((total * 1.2) / 50) * 50
}

const servers = []
for (const base of bases) {
  const categories = categoriesFor(base.categories)
  const dependencies = dependenciesFor(categories)
  const metric = {
    id: base.metric[0],
    label: base.metric[1],
    unit: base.metric[2],
    target: base.metric[3],
    direction: base.metric[4],
  }
  const cap = budgetCap(base.budget)
  const cleanTitle = base.title.replace(/\s+Audit$/, "")
  const description = `${base.summary} Real local JSON analysis, 25 MCP tools, no paywall.`

  servers.push({
    config: {
      name: base.audit,
      title: base.title,
      description,
      prefix: base.prefix,
      entity: base.entity,
      categories,
      metric,
      target: { maxItems: 20, budget: cap, coverage: 0.75, expiryDays: 0 },
      dependencies,
      sample: sampleFor(base.prefix, base.samples, categories),
    },
    keywords: base.keywords,
  })

  servers.push({
    config: {
      name: base.audit.replace(/-check-mcp$/, "-cost-mcp"),
      title: `${cleanTitle} Budget Audit`,
      description: `Audit ${cleanTitle.toLowerCase()} budget lines by category, cost and coverage. Real local JSON analysis, 25 MCP tools, no paywall.`,
      prefix: `${base.prefix}_budget`,
      entity: `${base.entity} budget line`,
      categories,
      metric: { id: "line_cost", label: "Line cost", unit: "USD", target: 500, direction: "lower" },
      target: { maxItems: 20, budget: cap, coverage: 0.75, expiryDays: 0 },
      dependencies,
      sample: budgetSampleFor(`${base.prefix}_budget`, base.budget, categories),
    },
    keywords: [...base.keywords, "budget", "cost"],
  })
}

if (servers.length !== 50) throw new Error(`expected 50 servers, got ${servers.length}`)
generateServers(servers)

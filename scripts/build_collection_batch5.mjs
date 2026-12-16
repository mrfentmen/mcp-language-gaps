import { generateServers } from "./build_collection_batch.mjs"

const bases = [
  // Snow and Winter
  {
    audit: "snow-roof-snow-load-check-mcp",
    title: "Roof Snow Load Audit",
    prefix: "roof_snow_load",
    entity: "roof check",
    summary: "Audit roof snow depth, ice dams, structural signs and safe access.",
    categories: ["Roof", "Drainage", "Structure", "Access"],
    metric: ["snow_depth", "Snow depth", "in", 12, "lower"],
    samples: [
      ["Roof snow depth", 0, 18, 0, "fair"],
      ["Ice dam", 1, 1, 0, "worn"],
      ["Rafter crack", 2, 1, 0, "worn"],
      ["Roof rake", 3, 1, 60, "good"],
    ],
    budget: [
      ["Roof inspection", 250],
      ["Snow rake", 80],
      ["Contractor clearing", 600],
      ["Structural repair reserve", 1200],
    ],
    keywords: ["snow", "roof", "load", "winter", "safety"],
  },
  {
    audit: "snow-driveway-clear-check-mcp",
    title: "Driveway Clearing Audit",
    prefix: "driveway_clear",
    entity: "driveway item",
    summary: "Audit driveway and walkway snow, clearing equipment and de-icing stock.",
    categories: ["Driveway", "Walkway", "Equipment", "Deicer"],
    metric: ["snow_depth", "Snow depth", "in", 2, "lower"],
    samples: [
      ["Driveway snow", 0, 8, 0, "fair"],
      ["Front walk snow", 1, 4, 0, "fair"],
      ["Snow blower", 2, 1, 900, "good"],
      ["Ice melt", 3, 20, 30, "new"],
    ],
    budget: [
      ["Driveway plow", 300],
      ["Walkway shovel", 40],
      ["Snow blower service", 120],
      ["Ice melt", 60],
    ],
    keywords: ["snow", "driveway", "clearing", "ice", "winter"],
  },
  {
    audit: "snow-winter-travel-check-mcp",
    title: "Winter Travel Audit",
    prefix: "winter_travel",
    entity: "winter travel item",
    summary: "Audit winter tires, emergency gear, route planning and cold-weather clothing.",
    categories: ["Vehicle", "Emergency", "Route", "Clothing"],
    metric: ["tread_depth", "Tire tread", "mm", 4, "higher"],
    samples: [
      ["Winter tires", 0, 6, 600, "good"],
      ["Emergency kit", 1, 1, 80, "new"],
      ["Mountain pass", 2, 1, 0, "fair"],
      ["Insulated coat", 3, 1, 150, "good"],
    ],
    budget: [
      ["Winter tires", 600],
      ["Emergency kit", 80],
      ["Route planning", 0],
      ["Cold-weather clothing", 150],
    ],
    keywords: ["snow", "winter", "travel", "tires", "safety"],
  },
  {
    audit: "snow-ski-wax-check-mcp",
    title: "Ski Wax Audit",
    prefix: "ski_wax",
    entity: "wax item",
    summary: "Audit ski wax stock, tuning tools, base care and temperature coverage.",
    categories: ["Wax", "Tool", "Base", "Temperature"],
    metric: ["wax_stock", "Wax stock", "units", 1, "higher"],
    samples: [
      ["All-temp wax", 0, 2, 20, "new"],
      ["Wax iron", 1, 1, 60, "good"],
      ["Base cleaner", 2, 1, 15, "new"],
      ["Cold wax", 3, 1, 25, "new"],
    ],
    budget: [
      ["All-temp wax", 20],
      ["Wax iron", 60],
      ["Base cleaner", 15],
      ["Cold wax", 25],
    ],
    keywords: ["snow", "ski", "wax", "tuning", "winter"],
  },
  {
    audit: "snow-freeze-pipes-check-mcp",
    title: "Freeze Pipes Audit",
    prefix: "freeze_pipes",
    entity: "pipe protection item",
    summary: "Audit pipe insulation, heat tape, shutoff valves and drain protection.",
    categories: ["Insulation", "Heat", "Shutoff", "Drain"],
    metric: ["insulated_length", "Insulated length", "ft", 20, "higher"],
    samples: [
      ["Pipe insulation", 0, 20, 30, "good"],
      ["Heat tape", 1, 12, 40, "good"],
      ["Shutoff valve", 2, 1, 25, "new"],
      ["Drain valve", 3, 1, 20, "new"],
    ],
    budget: [
      ["Pipe insulation", 30],
      ["Heat tape", 40],
      ["Shutoff valve", 25],
      ["Drain valve", 20],
    ],
    keywords: ["snow", "freeze", "pipes", "winter", "plumbing"],
  },

  // Summer and Heat
  {
    audit: "summer-heat-index-check-mcp",
    title: "Heat Index Audit",
    prefix: "heat_index",
    entity: "heat check",
    summary: "Audit indoor and outdoor heat, shade and water access during high heat.",
    categories: ["Indoor", "Outdoor", "Shade", "Water"],
    metric: ["heat_index", "Heat index", "°F", 90, "lower"],
    samples: [
      ["Living room", 0, 92, 0, "fair"],
      ["Patio", 1, 104, 0, "worn"],
      ["Shade sail", 2, 1, 80, "good"],
      ["Water station", 3, 1, 40, "good"],
    ],
    budget: [
      ["Indoor cooling", 150],
      ["Outdoor misting", 120],
      ["Shade sail", 80],
      ["Water station", 40],
    ],
    keywords: ["summer", "heat", "shade", "hydration", "safety"],
  },
  {
    audit: "summer-window-shade-check-mcp",
    title: "Window Shade Audit",
    prefix: "window_shade",
    entity: "window shade",
    summary: "Audit east, south, west and exterior window shading coverage.",
    categories: ["East", "South", "West", "Exterior"],
    metric: ["shaded_windows", "Shaded windows", "windows", 3, "higher"],
    samples: [
      ["East blinds", 0, 1, 60, "good"],
      ["South shade", 1, 1, 80, "good"],
      ["West awning", 2, 0, 300, "worn"],
      ["Exterior shade", 3, 1, 120, "good"],
    ],
    budget: [
      ["East blinds", 60],
      ["South shade", 80],
      ["West awning", 300],
      ["Exterior shade", 120],
    ],
    keywords: ["summer", "window", "shade", "cooling", "home"],
  },
  {
    audit: "summer-hydration-plan-check-mcp",
    title: "Hydration Plan Audit",
    prefix: "hydration_plan",
    entity: "hydration item",
    summary: "Audit water supply, electrolytes, bottles and refill scheduling.",
    categories: ["Water", "Electrolyte", "Bottle", "Schedule"],
    metric: ["water_ounces", "Water ounces", "oz", 64, "higher"],
    samples: [
      ["Water supply", 0, 64, 20, "good"],
      ["Electrolyte tabs", 1, 10, 15, "new"],
      ["Water bottle", 2, 32, 25, "good"],
      ["Refill schedule", 3, 1, 0, "good"],
    ],
    budget: [
      ["Water supply", 20],
      ["Electrolyte tabs", 15],
      ["Water bottle", 25],
      ["Refill schedule", 0],
    ],
    keywords: ["summer", "hydration", "water", "heat", "health"],
  },
  {
    audit: "summer-summer-wardrobe-check-mcp",
    title: "Summer Wardrobe Audit",
    prefix: "summer_wardrobe",
    entity: "summer item",
    summary: "Audit light tops, bottoms, hats and sun protection for hot weather.",
    categories: ["Top", "Bottom", "Hat", "Sun"],
    metric: ["light_layers", "Light layers", "items", 4, "higher"],
    samples: [
      ["Linen shirt", 0, 3, 60, "good"],
      ["Shorts", 1, 2, 40, "good"],
      ["Sun hat", 2, 1, 25, "new"],
      ["Sunglasses", 3, 1, 30, "good"],
    ],
    budget: [
      ["Linen shirts", 60],
      ["Shorts", 40],
      ["Sun hat", 25],
      ["Sunglasses", 30],
    ],
    keywords: ["summer", "wardrobe", "clothing", "heat", "sun"],
  },
  {
    audit: "summer-cooling-cost-check-mcp",
    title: "Cooling Cost Audit",
    prefix: "cooling_cost",
    entity: "cooling item",
    summary: "Audit air conditioning, fans, insulation and thermostat running costs.",
    categories: ["AC", "Fan", "Insulation", "Thermostat"],
    metric: ["monthly_cost", "Monthly cost", "USD", 150, "lower"],
    samples: [
      ["AC unit", 0, 120, 300, "good"],
      ["Ceiling fan", 1, 15, 120, "good"],
      ["Attic insulation", 2, 40, 800, "fair"],
      ["Smart thermostat", 3, 10, 150, "new"],
    ],
    budget: [
      ["AC service", 300],
      ["Ceiling fan", 120],
      ["Attic insulation", 800],
      ["Smart thermostat", 150],
    ],
    keywords: ["summer", "cooling", "cost", "energy", "home"],
  },

  // Rain and Precipitation
  {
    audit: "rain-roof-leak-check-mcp",
    title: "Roof Leak Audit",
    prefix: "roof_leak",
    entity: "roof leak item",
    summary: "Audit shingles, gutters, flashing and ceiling stains before the next storm.",
    categories: ["Roof", "Gutter", "Flashing", "Ceiling"],
    metric: ["leak_risk", "Leak risk", "score", 2, "lower"],
    samples: [
      ["Shingle patch", 0, 3, 80, "fair"],
      ["Gutter run", 1, 20, 120, "fair"],
      ["Flashing", 2, 1, 60, "worn"],
      ["Ceiling stain", 3, 1, 0, "worn"],
    ],
    budget: [
      ["Shingle repair", 80],
      ["Gutter cleaning", 120],
      ["Flashing repair", 60],
      ["Ceiling repair", 300],
    ],
    keywords: ["rain", "roof", "leak", "gutter", "home"],
  },
  {
    audit: "rain-rain-garden-check-mcp",
    title: "Rain Garden Audit",
    prefix: "rain_garden",
    entity: "rain garden item",
    summary: "Audit basin size, soil, native plants and overflow for a rain garden.",
    categories: ["Basin", "Soil", "Plants", "Overflow"],
    metric: ["drainage_area", "Drainage area", "sq ft", 80, "higher"],
    samples: [
      ["Rain garden basin", 0, 80, 300, "good"],
      ["Compost", 1, 2, 40, "new"],
      ["Native plants", 2, 12, 120, "good"],
      ["Overflow channel", 3, 1, 80, "fair"],
    ],
    budget: [
      ["Basin excavation", 300],
      ["Compost", 40],
      ["Native plants", 120],
      ["Overflow channel", 80],
    ],
    keywords: ["rain", "garden", "drainage", "native-plants", "water"],
  },
  {
    audit: "rain-commute-rain-check-mcp",
    title: "Commute Rain Audit",
    prefix: "commute_rain",
    entity: "rain commute item",
    summary: "Audit rain shells, waterproof shoes, dry bags and covered commute routes.",
    categories: ["Coat", "Shoes", "Bag", "Route"],
    metric: ["rain_readiness", "Rain readiness", "score", 3, "higher"],
    samples: [
      ["Rain shell", 0, 1, 80, "good"],
      ["Waterproof shoes", 1, 1, 100, "good"],
      ["Dry bag", 2, 1, 30, "new"],
      ["Covered route", 3, 1, 0, "good"],
    ],
    budget: [
      ["Rain shell", 80],
      ["Waterproof shoes", 100],
      ["Dry bag", 30],
      ["Route planning", 0],
    ],
    keywords: ["rain", "commute", "weather", "gear", "travel"],
  },
  {
    audit: "rain-basement-damp-check-mcp",
    title: "Basement Damp Audit",
    prefix: "basement_damp",
    entity: "damp item",
    summary: "Audit wall sealant, floor cracks, dehumidification and drainage.",
    categories: ["Wall", "Floor", "Dehumidifier", "Drainage"],
    metric: ["moisture", "Moisture", "% RH", 50, "lower"],
    samples: [
      ["Wall sealant", 0, 1, 100, "fair"],
      ["Floor crack", 1, 1, 80, "worn"],
      ["Dehumidifier", 2, 55, 250, "fair"],
      ["Sump pump", 3, 1, 300, "good"],
    ],
    budget: [
      ["Wall sealant", 100],
      ["Floor crack repair", 80],
      ["Dehumidifier", 250],
      ["Sump pump", 300],
    ],
    keywords: ["rain", "basement", "damp", "moisture", "home"],
  },
  {
    audit: "rain-cistern-sizing-check-mcp",
    title: "Cistern Sizing Audit",
    prefix: "cistern_sizing",
    entity: "cistern item",
    summary: "Audit roof catchment, tank size, filtration and overflow for a cistern.",
    categories: ["Roof", "Tank", "Filter", "Overflow"],
    metric: ["storage_gallons", "Storage gallons", "gal", 500, "higher"],
    samples: [
      ["Roof catchment", 0, 800, 0, "good"],
      ["Cistern", 1, 500, 900, "new"],
      ["Filter", 2, 1, 80, "new"],
      ["Overflow", 3, 1, 60, "good"],
    ],
    budget: [
      ["Catchment assessment", 0],
      ["Cistern", 900],
      ["Filter", 80],
      ["Overflow", 60],
    ],
    keywords: ["rain", "cistern", "water", "storage", "drainage"],
  },

  // Flood
  {
    audit: "flood-flood-route-check-mcp",
    title: "Flood Route Audit",
    prefix: "flood_route",
    entity: "flood route item",
    summary: "Audit primary and backup flood routes, high ground and communications.",
    categories: ["Primary", "Backup", "High ground", "Comms"],
    metric: ["route_options", "Route options", "routes", 2, "higher"],
    samples: [
      ["Primary route", 0, 1, 0, "good"],
      ["Backup route", 1, 1, 0, "fair"],
      ["High ground", 2, 1, 0, "good"],
      ["Radio", 3, 1, 40, "good"],
    ],
    budget: [
      ["Route survey", 0],
      ["Backup route map", 0],
      ["High-ground plan", 0],
      ["Radio", 40],
    ],
    keywords: ["flood", "evacuation", "route", "safety", "emergency"],
  },
  {
    audit: "flood-basement-flood-check-mcp",
    title: "Basement Flood Audit",
    prefix: "basement_flood",
    entity: "flood protection item",
    summary: "Audit sump, backflow, wall sealing and raised storage before flooding.",
    categories: ["Sump", "Backflow", "Sealant", "Storage"],
    metric: ["flood_protection", "Protection points", "points", 3, "higher"],
    samples: [
      ["Sump pump", 0, 1, 300, "good"],
      ["Backflow valve", 1, 1, 250, "new"],
      ["Wall sealant", 2, 1, 100, "fair"],
      ["Raised storage", 3, 1, 150, "good"],
    ],
    budget: [
      ["Sump pump", 300],
      ["Backflow valve", 250],
      ["Wall sealant", 100],
      ["Raised storage", 150],
    ],
    keywords: ["flood", "basement", "sump", "backflow", "home"],
  },
  {
    audit: "flood-flood-insurance-check-mcp",
    title: "Flood Insurance Audit",
    prefix: "flood_insurance",
    entity: "insurance item",
    summary: "Audit flood policy, coverage, contents inventory and proof documents.",
    categories: ["Policy", "Coverage", "Inventory", "Documents"],
    metric: ["coverage_usd", "Coverage", "USD", 250000, "higher"],
    samples: [
      ["Flood policy", 0, 250000, 800, "good"],
      ["Coverage limit", 1, 250000, 0, "good"],
      ["Contents inventory", 2, 1, 0, "fair"],
      ["Proof of ownership", 3, 1, 0, "fair"],
    ],
    budget: [
      ["Policy premium", 800],
      ["Coverage review", 0],
      ["Contents inventory", 0],
      ["Document scan", 0],
    ],
    keywords: ["flood", "insurance", "coverage", "documents", "property"],
  },
  {
    audit: "flood-sandbag-plan-check-mcp",
    title: "Sandbag Plan Audit",
    prefix: "sandbag_plan",
    entity: "sandbag item",
    summary: "Audit sandbag stock, sand, barrier layout and volunteers.",
    categories: ["Bags", "Sand", "Barrier", "Team"],
    metric: ["bag_count", "Sandbags", "bags", 50, "higher"],
    samples: [
      ["Sandbags", 0, 50, 60, "new"],
      ["Sand", 1, 1, 40, "new"],
      ["Barrier plan", 2, 1, 0, "good"],
      ["Volunteers", 3, 4, 0, "good"],
    ],
    budget: [
      ["Sandbags", 60],
      ["Sand", 40],
      ["Barrier plan", 0],
      ["Volunteer coordination", 0],
    ],
    keywords: ["flood", "sandbag", "barrier", "emergency", "water"],
  },
  {
    audit: "flood-flood-archive-check-mcp",
    title: "Flood Archive Audit",
    prefix: "flood_archive",
    entity: "archive record",
    summary: "Audit flood photos, permits, receipts and timeline records.",
    categories: ["Photos", "Permits", "Receipts", "Timeline"],
    metric: ["record_count", "Records", "records", 10, "higher"],
    samples: [
      ["Before photos", 0, 12, 0, "good"],
      ["Permits", 1, 1, 0, "good"],
      ["Receipts", 2, 8, 0, "fair"],
      ["Timeline", 3, 1, 0, "good"],
    ],
    budget: [
      ["Photo archive", 0],
      ["Permit copies", 0],
      ["Receipt scanner", 80],
      ["Timeline setup", 0],
    ],
    keywords: ["flood", "archive", "records", "insurance", "recovery"],
  },

  // Wildfire
  {
    audit: "wildfire-defensible-space-check-mcp",
    title: "Defensible Space Audit",
    prefix: "defensible_space",
    entity: "defensible space item",
    summary: "Audit zone clearance, grass, tree spacing and driveway access.",
    categories: ["Zone 0", "Zone 1", "Zone 2", "Access"],
    metric: ["defensible_space", "Defensible space", "ft", 100, "higher"],
    samples: [
      ["Ember-free zone", 0, 5, 0, "fair"],
      ["Grass cut", 1, 1, 0, "good"],
      ["Tree spacing", 2, 10, 0, "fair"],
      ["Driveway clearance", 3, 12, 0, "good"],
    ],
    budget: [
      ["Zone 0 cleanup", 200],
      ["Grass cutting", 100],
      ["Tree thinning", 600],
      ["Driveway clearance", 150],
    ],
    keywords: ["wildfire", "defensible-space", "home", "fire", "safety"],
  },
  {
    audit: "wildfire-ember-risk-check-mcp",
    title: "Ember Risk Audit",
    prefix: "ember_risk",
    entity: "ember risk item",
    summary: "Audit roof class, vents, deck boards and gutters for ember entry.",
    categories: ["Roof", "Vents", "Deck", "Gutters"],
    metric: ["ember_vulnerabilities", "Ember vulnerabilities", "count", 0, "lower"],
    samples: [
      ["Roof class", 0, 1, 0, "fair"],
      ["Vent screens", 1, 1, 50, "good"],
      ["Deck boards", 2, 1, 200, "worn"],
      ["Gutter guards", 3, 1, 100, "good"],
    ],
    budget: [
      ["Roof inspection", 0],
      ["Vent screens", 50],
      ["Deck board repair", 200],
      ["Gutter guards", 100],
    ],
    keywords: ["wildfire", "ember", "roof", "vents", "home"],
  },
  {
    audit: "wildfire-evac-route-check-mcp",
    title: "Evacuation Route Audit",
    prefix: "evac_route",
    entity: "evacuation item",
    summary: "Audit primary and backup evacuation routes, go bag and alert signup.",
    categories: ["Primary", "Backup", "Go bag", "Alerts"],
    metric: ["route_options", "Route options", "routes", 2, "higher"],
    samples: [
      ["Primary route", 0, 1, 0, "good"],
      ["Backup route", 1, 1, 0, "fair"],
      ["Go bag", 2, 1, 80, "good"],
      ["Alert signup", 3, 1, 0, "good"],
    ],
    budget: [
      ["Route survey", 0],
      ["Backup route map", 0],
      ["Go bag", 80],
      ["Alert setup", 0],
    ],
    keywords: ["wildfire", "evacuation", "route", "emergency", "safety"],
  },
  {
    audit: "wildfire-smoke-shelter-check-mcp",
    title: "Smoke Shelter Audit",
    prefix: "smoke_shelter",
    entity: "shelter item",
    summary: "Audit clean room, HEPA filtration, door sealing and air monitoring.",
    categories: ["Room", "Filter", "Seal", "Monitor"],
    metric: ["clean_air", "Clean-air points", "points", 3, "higher"],
    samples: [
      ["Clean room", 0, 1, 0, "good"],
      ["HEPA filter", 1, 1, 250, "new"],
      ["Door seal", 2, 1, 40, "fair"],
      ["Air monitor", 3, 1, 120, "good"],
    ],
    budget: [
      ["Clean room setup", 0],
      ["HEPA filter", 250],
      ["Door seal", 40],
      ["Air monitor", 120],
    ],
    keywords: ["wildfire", "smoke", "shelter", "air-quality", "health"],
  },
  {
    audit: "wildfire-burn-scar-check-mcp",
    title: "Burn Scar Audit",
    prefix: "burn_scar",
    entity: "burn scar item",
    summary: "Audit burned soil, native seed, mulch and drainage after a fire.",
    categories: ["Soil", "Seed", "Mulch", "Drainage"],
    metric: ["erosion_control", "Erosion control", "points", 3, "higher"],
    samples: [
      ["Burned slope", 0, 1, 0, "worn"],
      ["Native seed", 1, 5, 100, "new"],
      ["Straw mulch", 2, 2, 60, "new"],
      ["Water bar", 3, 3, 80, "good"],
    ],
    budget: [
      ["Soil assessment", 0],
      ["Native seed", 100],
      ["Straw mulch", 60],
      ["Water bar", 80],
    ],
    keywords: ["wildfire", "burn-scar", "erosion", "seed", "recovery"],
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
    id: `${prefix}-${slug(name)}`,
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

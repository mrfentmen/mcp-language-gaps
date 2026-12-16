import { generateServers } from "./build_collection_batch.mjs"

const bases = [
  // Air Quality
  {
    audit: "air-quality-indoor-voc-check-mcp",
    title: "Indoor VOC Audit",
    prefix: "indoor_voc",
    entity: "room reading",
    summary: "Audit indoor VOC readings, room coverage, ventilation and test equipment.",
    categories: ["Living", "Bedroom", "Kitchen", "Basement"],
    metric: ["voc_index", "VOC index", "index", 100, "lower"],
    samples: [
      ["Living room sensor", 0, 180, 120, "fair"],
      ["Bedroom sensor", 1, 90, 120, "good"],
      ["Kitchen hood", 2, 140, 400, "fair"],
      ["Basement monitor", 3, 220, 150, "worn"],
    ],
    budget: [
      ["Living room air test", 150],
      ["Bedroom purifier", 250],
      ["Kitchen hood service", 180],
      ["Basement ventilation", 400],
    ],
    keywords: ["air-quality", "voc", "indoor", "ventilation", "health"],
  },
  {
    audit: "air-quality-smoke-pm25-check-mcp",
    title: "Wildfire Smoke PM2.5 Audit",
    prefix: "smoke_pm25",
    entity: "smoke reading",
    summary: "Audit indoor and outdoor PM2.5, filter stock, sealing and clean-air coverage.",
    categories: ["Indoor", "Outdoor", "Filter", "Seal"],
    metric: ["pm25", "PM2.5", "µg/m³", 35, "lower"],
    samples: [
      ["Living room air", 0, 65, 0, "fair"],
      ["Backyard air", 1, 120, 0, "worn"],
      ["HEPA filter", 2, 1, 80, "new"],
      ["Door seal", 3, 1, 40, "fair"],
    ],
    budget: [
      ["Indoor air monitor", 150],
      ["Outdoor sensor", 120],
      ["HEPA filter", 80],
      ["Door seal", 40],
    ],
    keywords: ["air-quality", "smoke", "pm25", "wildfire", "filter"],
  },
  {
    audit: "air-quality-commute-exposure-check-mcp",
    title: "Commute Exposure Audit",
    prefix: "commute_exposure",
    entity: "commute leg",
    summary: "Audit commute routes, transport modes, masks and timing for pollution exposure.",
    categories: ["Route", "Mode", "Mask", "Timing"],
    metric: ["exposure_minutes", "Exposure minutes", "min", 30, "lower"],
    samples: [
      ["Busy road walk", 0, 45, 0, "worn"],
      ["Bike lane route", 1, 25, 80, "good"],
      ["N95 mask", 2, 1, 15, "new"],
      ["Early commute", 3, 20, 0, "good"],
    ],
    budget: [
      ["Route air test", 0],
      ["Bike route setup", 80],
      ["N95 masks", 15],
      ["Schedule shift", 0],
    ],
    keywords: ["air-quality", "commute", "exposure", "mask", "route"],
  },
  {
    audit: "air-quality-purifier-sizing-check-mcp",
    title: "Purifier Sizing Audit",
    prefix: "purifier_sizing",
    entity: "purifier setup",
    summary: "Audit room size, filter stock, clean-air delivery and power setup for purifiers.",
    categories: ["Room", "Filter", "Airflow", "Power"],
    metric: ["clean_air_rate", "Clean air rate", "CFM", 200, "higher"],
    samples: [
      ["Living room purifier", 0, 250, 300, "good"],
      ["HEPA filter", 1, 1, 80, "new"],
      ["Airflow meter", 2, 300, 50, "good"],
      ["Smart plug", 3, 45, 30, "new"],
    ],
    budget: [
      ["Purifier", 300],
      ["HEPA filter", 80],
      ["Airflow test", 50],
      ["Smart plug", 30],
    ],
    keywords: ["air-quality", "purifier", "sizing", "filter", "airflow"],
  },
  {
    audit: "air-quality-mold-spore-check-mcp",
    title: "Mold Spore Audit",
    prefix: "mold_spore",
    entity: "mold reading",
    summary: "Audit mold spore readings, damp rooms, filtration and moisture controls.",
    categories: ["Bath", "Kitchen", "Basement", "HVAC"],
    metric: ["spore_count", "Spore count", "spores/m³", 500, "lower"],
    samples: [
      ["Bathroom spores", 0, 800, 0, "worn"],
      ["Kitchen spores", 1, 300, 0, "fair"],
      ["Basement spores", 2, 1200, 0, "worn"],
      ["HVAC filter", 3, 1, 40, "fair"],
    ],
    budget: [
      ["Bath fan", 180],
      ["Kitchen seal", 90],
      ["Basement dehumidifier", 250],
      ["HVAC filter", 40],
    ],
    keywords: ["air-quality", "mold", "spores", "moisture", "hvac"],
  },

  // Earthquake
  {
    audit: "earthquake-home-retrofit-check-mcp",
    title: "Home Retrofit Audit",
    prefix: "home_retrofit",
    entity: "retrofit item",
    summary: "Audit foundation bolts, cripple walls, water heater straps and cabinet latches.",
    categories: ["Foundation", "Frame", "Water Heater", "Contents"],
    metric: ["retrofit_points", "Retrofit points", "points", 4, "higher"],
    samples: [
      ["Foundation bolts", 0, 4, 1200, "good"],
      ["Cripple wall bracing", 1, 2, 2500, "fair"],
      ["Water heater strap", 2, 1, 150, "new"],
      ["Cabinet latches", 3, 3, 60, "good"],
    ],
    budget: [
      ["Foundation bolting", 1200],
      ["Cripple wall bracing", 2500],
      ["Water heater strap", 150],
      ["Cabinet latches", 60],
    ],
    keywords: ["earthquake", "retrofit", "foundation", "home", "safety"],
  },
  {
    audit: "earthquake-fault-distance-check-mcp",
    title: "Fault Distance Audit",
    prefix: "fault_distance",
    entity: "distance check",
    summary: "Audit home, route, shelter and supply distances from a mapped fault zone.",
    categories: ["Home", "Route", "Shelter", "Supplies"],
    metric: ["distance_miles", "Distance", "mi", 5, "higher"],
    samples: [
      ["Home distance", 0, 2, 0, "worn"],
      ["Evacuation route", 1, 12, 40, "good"],
      ["Shelter distance", 2, 8, 120, "good"],
      ["Emergency radio", 3, 1, 60, "new"],
    ],
    budget: [
      ["Fault map", 0],
      ["Route fuel", 40],
      ["Shelter kit", 120],
      ["Emergency radio", 60],
    ],
    keywords: ["earthquake", "fault", "distance", "route", "preparedness"],
  },
  {
    audit: "earthquake-emergency-water-check-mcp",
    title: "Emergency Water Audit",
    prefix: "emergency_water",
    entity: "water item",
    summary: "Audit stored water, treatment, containers and a household water plan.",
    categories: ["Storage", "Treatment", "Container", "Plan"],
    metric: ["water_gallons", "Water gallons", "gal", 14, "higher"],
    samples: [
      ["Stored water", 0, 14, 30, "new"],
      ["Water filter", 1, 1, 80, "new"],
      ["Jerry cans", 2, 4, 60, "good"],
      ["Water plan", 3, 1, 0, "good"],
    ],
    budget: [
      ["Drinking water", 30],
      ["Water filter", 80],
      ["Jerry cans", 60],
      ["Water plan", 0],
    ],
    keywords: ["earthquake", "water", "emergency", "storage", "filter"],
  },
  {
    audit: "earthquake-soft-story-check-mcp",
    title: "Soft Story Audit",
    prefix: "soft_story",
    entity: "soft-story item",
    summary: "Audit garage openings, bracing, foundation condition and engineering review.",
    categories: ["Garage", "Bracing", "Foundation", "Inspection"],
    metric: ["retrofit_points", "Retrofit points", "points", 3, "higher"],
    samples: [
      ["Garage wall", 0, 3, 0, "fair"],
      ["Steel bracing", 1, 2, 1800, "good"],
      ["Foundation bolts", 2, 1, 900, "fair"],
      ["Engineer inspection", 3, 1, 600, "good"],
    ],
    budget: [
      ["Structural engineer", 600],
      ["Steel bracing", 1800],
      ["Foundation repair", 900],
      ["Permit", 300],
    ],
    keywords: ["earthquake", "soft-story", "garage", "bracing", "retrofit"],
  },
  {
    audit: "earthquake-aftershock-plan-check-mcp",
    title: "Aftershock Plan Audit",
    prefix: "aftershock_plan",
    entity: "aftershock item",
    summary: "Audit aftershock routes, communications, supplies and meeting points.",
    categories: ["Route", "Comms", "Supplies", "Meeting"],
    metric: ["plan_points", "Plan points", "points", 4, "higher"],
    samples: [
      ["Aftershock route", 0, 1, 0, "good"],
      ["Hand radio", 1, 1, 60, "good"],
      ["Go bag", 2, 1, 80, "good"],
      ["Meeting point", 3, 1, 0, "good"],
    ],
    budget: [
      ["Route map", 0],
      ["Hand radio", 60],
      ["Go bag", 80],
      ["Meeting plan", 0],
    ],
    keywords: ["earthquake", "aftershock", "route", "radio", "plan"],
  },

  // Weather
  {
    audit: "weather-microclimate-check-mcp",
    title: "Microclimate Audit",
    prefix: "microclimate",
    entity: "microclimate reading",
    summary: "Audit north, south, east and west temperature differences around a property.",
    categories: ["North", "South", "East", "West"],
    metric: ["temp_delta", "Temperature delta", "°F", 5, "lower"],
    samples: [
      ["North wall sensor", 0, 8, 40, "fair"],
      ["South wall sensor", 1, 4, 40, "good"],
      ["East window sensor", 2, 6, 40, "fair"],
      ["West patio sensor", 3, 3, 40, "good"],
    ],
    budget: [
      ["North sensor", 40],
      ["South sensor", 40],
      ["East sensor", 40],
      ["West sensor", 40],
    ],
    keywords: ["weather", "microclimate", "temperature", "sensor", "home"],
  },
  {
    audit: "weather-storm-window-check-mcp",
    title: "Storm Window Audit",
    prefix: "storm_window",
    entity: "window item",
    summary: "Audit glass, frames, seals and drainage before storm season.",
    categories: ["Glass", "Frame", "Seal", "Drain"],
    metric: ["storm_rating", "Storm rating", "points", 3, "higher"],
    samples: [
      ["Double pane glass", 0, 3, 400, "good"],
      ["Window frame", 1, 2, 250, "fair"],
      ["Weatherstrip", 2, 1, 30, "good"],
      ["Weep holes", 3, 1, 0, "good"],
    ],
    budget: [
      ["Window replacement", 400],
      ["Frame repair", 250],
      ["Weatherstrip", 30],
      ["Drain clearing", 80],
    ],
    keywords: ["weather", "storm", "window", "seal", "drainage"],
  },
  {
    audit: "weather-fog-visibility-check-mcp",
    title: "Fog Visibility Audit",
    prefix: "fog_visibility",
    entity: "visibility item",
    summary: "Audit route visibility, fog lights, reflectors and a low-visibility plan.",
    categories: ["Route", "Lights", "Reflectors", "Plan"],
    metric: ["visibility_ft", "Visibility", "ft", 300, "higher"],
    samples: [
      ["Route visibility", 0, 300, 0, "fair"],
      ["Fog lights", 1, 1, 120, "good"],
      ["Road reflectors", 2, 4, 20, "good"],
      ["Fog plan", 3, 1, 0, "good"],
    ],
    budget: [
      ["Route survey", 0],
      ["Fog lights", 120],
      ["Reflectors", 20],
      ["Visibility plan", 0],
    ],
    keywords: ["weather", "fog", "visibility", "lights", "safety"],
  },
  {
    audit: "weather-wind-corridor-check-mcp",
    title: "Wind Corridor Audit",
    prefix: "wind_corridor",
    entity: "wind item",
    summary: "Audit roof edges, fences, trees and anchors in a known wind corridor.",
    categories: ["Roof", "Fence", "Trees", "Anchors"],
    metric: ["wind_rating", "Wind rating", "points", 3, "higher"],
    samples: [
      ["Roof edge", 0, 2, 500, "fair"],
      ["Fence line", 1, 1, 300, "worn"],
      ["Tree trim", 2, 2, 400, "fair"],
      ["Guy anchors", 3, 3, 100, "good"],
    ],
    budget: [
      ["Roof inspection", 500],
      ["Fence repair", 300],
      ["Tree trimming", 400],
      ["Guy anchors", 100],
    ],
    keywords: ["weather", "wind", "roof", "fence", "trees"],
  },
  {
    audit: "weather-pollen-burst-check-mcp",
    title: "Pollen Burst Audit",
    prefix: "pollen_burst",
    entity: "pollen item",
    summary: "Audit indoor pollen, HVAC filters, laundry habits and timing windows.",
    categories: ["Indoor", "HVAC", "Laundry", "Timing"],
    metric: ["pollen_index", "Pollen index", "index", 50, "lower"],
    samples: [
      ["Indoor pollen", 0, 70, 0, "fair"],
      ["HVAC filter", 1, 1, 40, "good"],
      ["Laundry routine", 2, 1, 0, "good"],
      ["Ventilation window", 3, 30, 0, "good"],
    ],
    budget: [
      ["Indoor air test", 0],
      ["HVAC filter", 40],
      ["Laundry setup", 0],
      ["Timing plan", 0],
    ],
    keywords: ["weather", "pollen", "allergy", "hvac", "timing"],
  },

  // Earth
  {
    audit: "earth-rock-id-check-mcp",
    title: "Rock Identification Audit",
    prefix: "rock_id",
    entity: "rock sample",
    summary: "Audit igneous, sedimentary and metamorphic samples plus identification tools.",
    categories: ["Igneous", "Sedimentary", "Metamorphic", "Tool"],
    metric: ["sample_count", "Sample count", "samples", 2, "higher"],
    samples: [
      ["Granite sample", 0, 2, 0, "good"],
      ["Sandstone sample", 1, 2, 0, "good"],
      ["Schist sample", 2, 1, 0, "fair"],
      ["Hand lens", 3, 1, 20, "new"],
    ],
    budget: [
      ["Field guide", 0],
      ["Hardness test kit", 40],
      ["Hand lens", 20],
      ["Sample storage", 30],
    ],
    keywords: ["earth", "rocks", "identification", "geology", "samples"],
  },
  {
    audit: "earth-soil-profile-check-mcp",
    title: "Soil Profile Audit",
    prefix: "soil_profile",
    entity: "soil layer",
    summary: "Audit topsoil, subsoil, drainage and soil test coverage.",
    categories: ["Topsoil", "Subsoil", "Drainage", "Test"],
    metric: ["soil_depth", "Soil depth", "in", 12, "higher"],
    samples: [
      ["Topsoil layer", 0, 8, 0, "good"],
      ["Subsoil layer", 1, 14, 0, "good"],
      ["Drainage trench", 2, 6, 120, "fair"],
      ["Soil test", 3, 1, 40, "new"],
    ],
    budget: [
      ["Soil test", 40],
      ["Soil auger", 80],
      ["Compost", 60],
      ["Drainage trench", 120],
    ],
    keywords: ["earth", "soil", "profile", "drainage", "test"],
  },
  {
    audit: "earth-landslide-risk-check-mcp",
    title: "Landslide Risk Audit",
    prefix: "landslide_risk",
    entity: "slope item",
    summary: "Audit slope angle, water, vegetation and access for landslide risk.",
    categories: ["Slope", "Water", "Vegetation", "Access"],
    metric: ["risk_points", "Risk points", "points", 2, "lower"],
    samples: [
      ["Steep slope", 0, 4, 0, "worn"],
      ["Drainage ditch", 1, 3, 300, "fair"],
      ["Vegetation cover", 2, 2, 150, "fair"],
      ["Access road", 3, 1, 0, "good"],
    ],
    budget: [
      ["Slope survey", 600],
      ["Drainage repair", 300],
      ["Native planting", 150],
      ["Access plan", 0],
    ],
    keywords: ["earth", "landslide", "slope", "drainage", "risk"],
  },
  {
    audit: "earth-groundwater-check-mcp",
    title: "Groundwater Audit",
    prefix: "groundwater",
    entity: "groundwater reading",
    summary: "Audit well depth, water level, quality tests and household use.",
    categories: ["Well", "Level", "Quality", "Use"],
    metric: ["water_depth_ft", "Water depth", "ft", 50, "lower"],
    samples: [
      ["Well depth", 0, 35, 0, "good"],
      ["Water level logger", 1, 42, 200, "good"],
      ["Lab quality test", 2, 1, 80, "new"],
      ["Household use audit", 3, 30, 0, "good"],
    ],
    budget: [
      ["Well inspection", 150],
      ["Level logger", 200],
      ["Lab water test", 80],
      ["Use audit", 0],
    ],
    keywords: ["earth", "groundwater", "well", "water-level", "quality"],
  },
  {
    audit: "earth-fossil-site-check-mcp",
    title: "Fossil Site Audit",
    prefix: "fossil_site",
    entity: "fossil site item",
    summary: "Audit site access, rock layers, tools and fossil records.",
    categories: ["Access", "Layers", "Tools", "Records"],
    metric: ["site_points", "Site points", "points", 1, "higher"],
    samples: [
      ["Site access", 0, 1, 0, "good"],
      ["Exposed layers", 1, 2, 0, "good"],
      ["Field tools", 2, 1, 40, "good"],
      ["Site records", 3, 1, 0, "fair"],
    ],
    budget: [
      ["Site permit", 0],
      ["Geology guide", 30],
      ["Field tools", 40],
      ["Record archive", 0],
    ],
    keywords: ["earth", "fossil", "site", "geology", "records"],
  },

  // California
  {
    audit: "california-water-district-check-mcp",
    title: "Water District Audit",
    prefix: "water_district",
    entity: "water item",
    summary: "Audit supply, quality, conservation and billing for a California water district.",
    categories: ["Supply", "Quality", "Conservation", "Billing"],
    metric: ["gallons_per_day", "Gallons per day", "gal/day", 50, "lower"],
    samples: [
      ["Water supply", 0, 60, 0, "fair"],
      ["Quality test", 1, 1, 80, "new"],
      ["Conservation kit", 2, 2, 0, "good"],
      ["Water bill", 3, 55, 0, "fair"],
    ],
    budget: [
      ["Supply audit", 0],
      ["Water quality test", 80],
      ["Low-flow kit", 60],
      ["Billing review", 0],
    ],
    keywords: ["california", "water-district", "supply", "conservation", "billing"],
  },
  {
    audit: "california-fire-insurance-check-mcp",
    title: "Wildfire Insurance Audit",
    prefix: "fire_insurance",
    entity: "insurance item",
    summary: "Audit wildfire policy, coverage, defensible space and proof documents.",
    categories: ["Policy", "Coverage", "Defensible Space", "Docs"],
    metric: ["coverage_usd", "Coverage", "USD", 250000, "higher"],
    samples: [
      ["Wildfire policy", 0, 250000, 1800, "good"],
      ["Coverage limit", 1, 250000, 0, "good"],
      ["Defensible space", 2, 100, 500, "fair"],
      ["Proof documents", 3, 1, 0, "fair"],
    ],
    budget: [
      ["Policy premium", 1800],
      ["Coverage review", 0],
      ["Defensible space", 500],
      ["Document scan", 0],
    ],
    keywords: ["california", "wildfire", "insurance", "coverage", "documents"],
  },
  {
    audit: "california-coastal-erosion-check-mcp",
    title: "Coastal Erosion Audit",
    prefix: "coastal_erosion",
    entity: "coastal item",
    summary: "Audit bluff condition, drainage, vegetation and coastal access.",
    categories: ["Bluff", "Drainage", "Vegetation", "Access"],
    metric: ["erosion_ft", "Erosion", "ft", 2, "lower"],
    samples: [
      ["Bluff edge", 0, 3, 0, "worn"],
      ["Drainage outlet", 1, 1, 300, "fair"],
      ["Vegetation cover", 2, 2, 150, "fair"],
      ["Access path", 3, 1, 0, "good"],
    ],
    budget: [
      ["Bluff survey", 500],
      ["Drainage repair", 300],
      ["Native plants", 150],
      ["Access plan", 0],
    ],
    keywords: ["california", "coast", "erosion", "bluff", "drainage"],
  },
  {
    audit: "california-quake-kit-check-mcp",
    title: "Earthquake Kit Audit",
    prefix: "quake_kit",
    entity: "kit item",
    summary: "Audit water, food, tools and documents in a California earthquake kit.",
    categories: ["Water", "Food", "Tools", "Docs"],
    metric: ["kit_days", "Kit days", "days", 7, "higher"],
    samples: [
      ["Drinking water", 0, 7, 30, "new"],
      ["Emergency food", 1, 7, 60, "new"],
      ["Multi-tool", 2, 1, 80, "good"],
      ["Document copies", 3, 1, 0, "good"],
    ],
    budget: [
      ["Drinking water", 30],
      ["Emergency food", 60],
      ["Multi-tool", 80],
      ["Document copies", 0],
    ],
    keywords: ["california", "earthquake", "kit", "water", "emergency"],
  },
  {
    audit: "california-state-park-check-mcp",
    title: "State Park Audit",
    prefix: "state_park",
    entity: "park item",
    summary: "Audit park access, trail readiness, wildlife guidance and permits.",
    categories: ["Access", "Trail", "Wildlife", "Permit"],
    metric: ["park_points", "Park points", "points", 1, "higher"],
    samples: [
      ["Park access", 0, 1, 0, "good"],
      ["Trail map", 1, 2, 0, "good"],
      ["Wildlife guide", 2, 1, 15, "new"],
      ["Park permit", 3, 1, 10, "good"],
    ],
    budget: [
      ["Park pass", 10],
      ["Trail map", 0],
      ["Wildlife guide", 15],
      ["Park permit", 0],
    ],
    keywords: ["california", "state-park", "trail", "wildlife", "permit"],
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

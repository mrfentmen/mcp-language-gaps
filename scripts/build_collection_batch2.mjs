import { generateServers } from "./build_collection_batch.mjs"

const servers = [
  {
    config: {
      name: "home-diy-paint-estimate-check-mcp",
      title: "Paint Estimate Audit",
      description:
        "Audit a paint stock by room surface, litres, spend, coverage and job readiness. Real local JSON analysis, 25 MCP tools, no paywall.",
      prefix: "paint_estimate",
      entity: "paint item",
      categories: [
        { id: "wall", label: "Wall paint", baseline: 3 },
        { id: "trim", label: "Trim paint", baseline: 2 },
        { id: "ceiling", label: "Ceiling paint", baseline: 1 },
        { id: "primer", label: "Primer", baseline: 1 },
      ],
      metric: { id: "paint_liters", label: "Paint litres", unit: "L", target: 12, direction: "higher" },
      target: { maxItems: 15, budget: 300, coverage: 0.75, expiryDays: 365 },
      dependencies: [
        { id: "wall", label: "Wall coating", categories: ["wall"] },
        { id: "trim", label: "Trim coating", categories: ["trim"] },
        { id: "ceiling", label: "Ceiling coating", categories: ["ceiling"] },
        { id: "primer", label: "Primer", categories: ["primer"] },
      ],
      sample: [
        { id: "paint-wall", name: "Living room wall paint", category: "wall", tags: ["interior", "eggshell"], cost: 55, quantity: 10, acquired: "2026-04-01", expires: "2028-04-01", condition: "new" },
        { id: "paint-trim", name: "White trim paint", category: "trim", tags: ["interior", "satin"], cost: 30, quantity: 5, acquired: "2026-03-01", expires: "2028-03-01", condition: "new" },
        { id: "paint-ceiling", name: "Ceiling white", category: "ceiling", tags: ["interior", "matte"], cost: 35, quantity: 7, acquired: "2026-02-01", expires: "2028-02-01", condition: "new" },
        { id: "paint-primer", name: "Multi-surface primer", category: "primer", tags: ["primer"], cost: 25, quantity: 4, acquired: "2026-01-01", expires: "2027-06-01", condition: "good" },
        { id: "paint-exterior", name: "Exterior wall paint", category: "wall", tags: ["exterior", "weather"], cost: 65, quantity: 12, acquired: "2025-08-01", expires: "2027-08-01", condition: "good" },
      ],
    },
    keywords: ["home", "diy", "paint", "estimate", "renovation"],
  },
  {
    config: {
      name: "home-diy-outlet-safety-check-mcp",
      title: "Outlet Safety Audit",
      description:
        "Audit outlets, GFCIs, surge protection and cords for safety severity and coverage. Real local JSON analysis, 25 MCP tools, no paywall.",
      prefix: "outlet_safety",
      entity: "electrical item",
      categories: [
        { id: "outlet", label: "Outlets", baseline: 5 },
        { id: "gfci", label: "GFCI outlets", baseline: 3 },
        { id: "surge", label: "Surge protectors", baseline: 2 },
        { id: "cable", label: "Cords and cables", baseline: 4 },
      ],
      metric: { id: "dtc_severity", label: "Safety severity", unit: "score", target: 2, direction: "lower" },
      target: { maxItems: 25, budget: 400, coverage: 0.8, expiryDays: 0 },
      dependencies: [
        { id: "outlets", label: "Outlet coverage", categories: ["outlet", "gfci"] },
        { id: "protection", label: "Surge protection", categories: ["surge"] },
        { id: "cables", label: "Cable safety", categories: ["cable"] },
      ],
      sample: [
        { id: "outlet-kitchen", name: "Kitchen counter outlet", category: "outlet", tags: ["clean"], cost: 0, quantity: 1, condition: "good" },
        { id: "outlet-bath-gfci", name: "Bathroom GFCI", category: "gfci", tags: ["warning"], cost: 25, quantity: 1, condition: "fair" },
        { id: "outlet-surge", name: "Desk surge protector", category: "surge", tags: ["clean"], cost: 30, quantity: 1, condition: "good" },
        { id: "outlet-cable", name: "Frayed extension cord", category: "cable", tags: ["critical"], cost: 10, quantity: 1, condition: "worn" },
        { id: "outlet-hall", name: "Hallway outlet", category: "outlet", tags: ["info"], cost: 0, quantity: 1, condition: "good" },
      ],
    },
    keywords: ["home", "diy", "outlet", "safety", "electrical"],
  },
  {
    config: {
      name: "disaster-go-bag-check-mcp",
      title: "Go Bag Audit",
      description:
        "Audit a go bag for water, food, medical, light and tool coverage plus days of supply. Real local JSON analysis, 25 MCP tools, no paywall.",
      prefix: "go_bag",
      entity: "go-bag item",
      categories: [
        { id: "water", label: "Water", baseline: 1 },
        { id: "food", label: "Food", baseline: 2 },
        { id: "medical", label: "Medical", baseline: 2 },
        { id: "light", label: "Light", baseline: 1 },
        { id: "tools", label: "Tools", baseline: 2 },
      ],
      metric: { id: "service_gap", label: "Days of supply", unit: "days", target: 3, direction: "higher" },
      target: { maxItems: 20, budget: 250, coverage: 0.8, expiryDays: 365 },
      dependencies: [
        { id: "water", label: "Drinking water", categories: ["water"] },
        { id: "food", label: "Food supply", categories: ["food"] },
        { id: "medical", label: "Medical supply", categories: ["medical"] },
        { id: "light", label: "Light source", categories: ["light"] },
        { id: "tools", label: "Tools", categories: ["tools"] },
      ],
      sample: [
        { id: "bag-water", name: "Water pouches", category: "water", tags: ["sealed"], cost: 12, quantity: 3, acquired: "2026-01-01", expires: "2028-01-01", condition: "new" },
        { id: "bag-food", name: "Energy bars", category: "food", tags: ["calories"], cost: 15, quantity: 2, acquired: "2026-02-01", expires: "2027-02-01", condition: "good" },
        { id: "bag-first-aid", name: "First aid kit", category: "medical", tags: ["sealed"], cost: 35, quantity: 3, acquired: "2026-03-01", expires: "2028-03-01", condition: "new" },
        { id: "bag-flashlight", name: "Hand crank flashlight", category: "light", tags: ["crank"], cost: 20, quantity: 3, acquired: "2026-01-01", condition: "new" },
        { id: "bag-multi-tool", name: "Multi-tool", category: "tools", tags: ["steel"], cost: 30, quantity: 3, acquired: "2026-01-01", condition: "good" },
      ],
    },
    keywords: ["disaster", "emergency", "go-bag", "preparedness", "supplies"],
  },
  {
    config: {
      name: "disaster-disaster-supplies-check-mcp",
      title: "Disaster Supplies Audit",
      description:
        "Audit emergency supplies for expiry, water, food, medical, power and tool coverage. Real local JSON analysis, 25 MCP tools, no paywall.",
      prefix: "disaster_supplies",
      entity: "emergency supply",
      categories: [
        { id: "water", label: "Water", baseline: 2 },
        { id: "food", label: "Food", baseline: 3 },
        { id: "medical", label: "Medical", baseline: 2 },
        { id: "power", label: "Power", baseline: 2 },
        { id: "tools", label: "Tools", baseline: 2 },
      ],
      metric: { id: "days_to_expiry", label: "Days to expiry", unit: "days", target: 180, direction: "higher" },
      target: { maxItems: 30, budget: 300, coverage: 0.8, expiryDays: 180 },
      dependencies: [
        { id: "water", label: "Drinking water", categories: ["water"] },
        { id: "food", label: "Food supply", categories: ["food"] },
        { id: "medical", label: "Medical supply", categories: ["medical"] },
        { id: "power", label: "Power supply", categories: ["power"] },
      ],
      sample: [
        { id: "supply-water", name: "Case of water", category: "water", tags: ["sealed"], cost: 8, quantity: 1, acquired: "2026-06-01", expires: "2027-06-01", condition: "new" },
        { id: "supply-food", name: "Canned soup", category: "food", tags: ["canned"], cost: 3, quantity: 6, acquired: "2026-05-01", expires: "2028-05-01", condition: "new" },
        { id: "supply-medical", name: "Trauma kit", category: "medical", tags: ["sealed"], cost: 40, quantity: 1, acquired: "2026-04-01", expires: "2028-04-01", condition: "new" },
        { id: "supply-power", name: "Battery bank", category: "power", tags: ["lithium"], cost: 50, quantity: 1, acquired: "2026-03-01", expires: "2029-03-01", condition: "good" },
        { id: "supply-radio", name: "Hand crank radio", category: "tools", tags: ["radio"], cost: 35, quantity: 1, acquired: "2026-02-01", condition: "new" },
      ],
    },
    keywords: ["disaster", "emergency", "supplies", "expiry", "preparedness"],
  },
  {
    config: {
      name: "disaster-power-outage-check-mcp",
      title: "Power Outage Audit",
      description:
        "Audit lights, battery banks, communications and food for a power outage. Real local JSON analysis, 25 MCP tools, no paywall.",
      prefix: "power_outage",
      entity: "outage item",
      categories: [
        { id: "light", label: "Lighting", baseline: 2 },
        { id: "power", label: "Power banks", baseline: 3 },
        { id: "comms", label: "Communication", baseline: 2 },
        { id: "food", label: "Food", baseline: 2 },
      ],
      metric: { id: "battery_health", label: "Battery health", unit: "%", target: 80, direction: "higher" },
      target: { maxItems: 15, budget: 300, coverage: 0.75, expiryDays: 0 },
      dependencies: [
        { id: "light", label: "Lighting", categories: ["light"] },
        { id: "power", label: "Power", categories: ["power"] },
        { id: "comms", label: "Communication", categories: ["comms"] },
      ],
      sample: [
        { id: "outage-lamp", name: "Rechargeable lamp", category: "light", tags: ["led"], cost: 25, quantity: 100, acquired: "2026-01-01", condition: "new" },
        { id: "outage-headlamp", name: "Headlamp", category: "light", tags: ["led"], cost: 20, quantity: 85, acquired: "2026-02-01", condition: "good" },
        { id: "outage-bank", name: "Power bank", category: "power", tags: ["usb-c"], cost: 40, quantity: 60, acquired: "2025-06-01", condition: "fair" },
        { id: "outage-radio", name: "Battery radio", category: "comms", tags: ["am-fm"], cost: 30, quantity: 40, acquired: "2024-06-01", condition: "fair" },
        { id: "outage-camp-stove", name: "Camp stove", category: "food", tags: ["gas"], cost: 50, quantity: 90, acquired: "2025-08-01", condition: "good" },
      ],
    },
    keywords: ["disaster", "power-outage", "battery", "preparedness", "emergency"],
  },
  {
    config: {
      name: "food-cross-contamination-check-mcp",
      title: "Cross Contamination Audit",
      description:
        "Audit boards, knives, containers and fridge storage for raw, cooked and clean separation risk. Real local JSON analysis, 25 MCP tools, no paywall.",
      prefix: "cross_contamination",
      entity: "kitchen item",
      categories: [
        { id: "board", label: "Cutting boards", baseline: 2 },
        { id: "knife", label: "Knives", baseline: 3 },
        { id: "container", label: "Containers", baseline: 3 },
        { id: "fridge", label: "Fridge storage", baseline: 2 },
      ],
      metric: { id: "dtc_severity", label: "Contamination severity", unit: "score", target: 2, direction: "lower" },
      target: { maxItems: 20, budget: 150, coverage: 0.8, expiryDays: 30 },
      dependencies: [
        { id: "prep", label: "Preparation surface", categories: ["board", "knife"] },
        { id: "storage", label: "Storage", categories: ["container", "fridge"] },
      ],
      sample: [
        { id: "food-board-raw", name: "Raw meat board", category: "board", tags: ["raw", "critical"], cost: 15, quantity: 1, acquired: "2025-01-01", condition: "fair" },
        { id: "food-board-veg", name: "Vegetable board", category: "board", tags: ["clean"], cost: 12, quantity: 1, acquired: "2026-01-01", condition: "good" },
        { id: "food-knife-raw", name: "Raw prep knife", category: "knife", tags: ["raw", "warning"], cost: 20, quantity: 1, acquired: "2025-06-01", condition: "good" },
        { id: "food-container", name: "Sealed container", category: "container", tags: ["clean"], cost: 8, quantity: 4, acquired: "2026-02-01", condition: "new" },
        { id: "food-fridge", name: "Fridge shelf", category: "fridge", tags: ["clean"], cost: 0, quantity: 1, acquired: "2026-01-01", condition: "good" },
      ],
    },
    keywords: ["food", "kitchen", "contamination", "safety", "hygiene"],
  },
  {
    config: {
      name: "travel-passport-expiry-check-mcp",
      title: "Passport Expiry Audit",
      description:
        "Audit passports, visas, insurance and vaccination documents for expiry and travel readiness. Real local JSON analysis, 25 MCP tools, no paywall.",
      prefix: "passport_expiry",
      entity: "travel document",
      categories: [
        { id: "passport", label: "Passports", baseline: 1 },
        { id: "visa", label: "Visas", baseline: 2 },
        { id: "insurance", label: "Insurance", baseline: 2 },
        { id: "vaccine", label: "Vaccination records", baseline: 2 },
      ],
      metric: { id: "days_to_expiry", label: "Days to expiry", unit: "days", target: 180, direction: "higher" },
      target: { maxItems: 12, budget: 500, coverage: 0.75, expiryDays: 180 },
      dependencies: [
        { id: "identity", label: "Identity document", categories: ["passport"] },
        { id: "entry", label: "Entry permission", categories: ["visa"] },
        { id: "health", label: "Health document", categories: ["vaccine"] },
      ],
      sample: [
        { id: "travel-passport", name: "Passport", category: "passport", tags: ["identity"], cost: 160, quantity: 1, acquired: "2023-05-01", expires: "2028-05-01", condition: "good" },
        { id: "travel-visa", name: "Tourist visa", category: "visa", tags: ["entry"], cost: 80, quantity: 1, acquired: "2026-01-01", expires: "2027-02-01", condition: "good" },
        { id: "travel-insurance", name: "Travel insurance", category: "insurance", tags: ["medical"], cost: 60, quantity: 1, acquired: "2026-10-01", expires: "2026-12-15", condition: "good" },
        { id: "travel-vaccine", name: "Vaccination record", category: "vaccine", tags: ["health"], cost: 0, quantity: 1, acquired: "2020-01-01", expires: "2028-01-01", condition: "good" },
        { id: "travel-visa-2", name: "Business visa", category: "visa", tags: ["entry"], cost: 120, quantity: 1, acquired: "2025-06-01", expires: "2027-06-01", condition: "good" },
      ],
    },
    keywords: ["travel", "passport", "visa", "expiry", "documents"],
  },
  {
    config: {
      name: "fitness-hydration-check-mcp",
      title: "Hydration Audit",
      description:
        "Audit bottles, powders, electrolytes and mugs for hydration capacity and daily coverage. Real local JSON analysis, 25 MCP tools, no paywall.",
      prefix: "hydration",
      entity: "hydration item",
      categories: [
        { id: "bottle", label: "Bottles", baseline: 2 },
        { id: "powder", label: "Powders", baseline: 2 },
        { id: "electrolyte", label: "Electrolytes", baseline: 2 },
        { id: "mug", label: "Mugs", baseline: 1 },
      ],
      metric: { id: "service_gap", label: "Fluid capacity", unit: "fl oz", target: 64, direction: "higher" },
      target: { maxItems: 12, budget: 80, coverage: 0.75, expiryDays: 365 },
      dependencies: [
        { id: "bottle", label: "Reusable bottle", categories: ["bottle"] },
        { id: "mix", label: "Hydration mix", categories: ["powder", "electrolyte"] },
      ],
      sample: [
        { id: "hydration-bottle", name: "Insulated bottle", category: "bottle", tags: ["steel"], cost: 30, quantity: 32, acquired: "2026-01-01", condition: "good" },
        { id: "hydration-powder", name: "Electrolyte powder", category: "powder", tags: ["citrus"], cost: 20, quantity: 24, acquired: "2026-06-01", expires: "2027-06-01", condition: "new" },
        { id: "hydration-tablets", name: "Electrolyte tablets", category: "electrolyte", tags: ["portable"], cost: 8, quantity: 16, acquired: "2026-07-01", expires: "2027-07-01", condition: "new" },
        { id: "hydration-mug", name: "Travel mug", category: "mug", tags: ["insulated"], cost: 18, quantity: 8, acquired: "2025-09-01", condition: "good" },
        { id: "hydration-bottle-2", name: "Gym bottle", category: "bottle", tags: ["plastic"], cost: 12, quantity: 12, acquired: "2026-02-01", condition: "fair" },
      ],
    },
    keywords: ["fitness", "hydration", "water", "electrolytes", "health"],
  },
  {
    config: {
      name: "sports-tennis-string-check-mcp",
      title: "Tennis String Audit",
      description:
        "Audit racquets, strings, grips and balls for tension, condition and match readiness. Real local JSON analysis, 25 MCP tools, no paywall.",
      prefix: "tennis_string",
      entity: "tennis item",
      categories: [
        { id: "racquet", label: "Racquets", baseline: 2 },
        { id: "string", label: "Strings", baseline: 2 },
        { id: "grip", label: "Grips", baseline: 2 },
        { id: "ball", label: "Balls", baseline: 2 },
      ],
      metric: { id: "service_gap", label: "String tension", unit: "lb", target: 50, direction: "higher" },
      target: { maxItems: 15, budget: 300, coverage: 0.75, expiryDays: 0 },
      dependencies: [
        { id: "racquet", label: "Racquet", categories: ["racquet"] },
        { id: "string", label: "String bed", categories: ["string"] },
        { id: "grip", label: "Grip", categories: ["grip"] },
        { id: "ball", label: "Match balls", categories: ["ball"] },
      ],
      sample: [
        { id: "tennis-racquet", name: "Match racquet", category: "racquet", tags: ["100sq"], cost: 180, quantity: 52, acquired: "2025-01-01", condition: "good" },
        { id: "tennis-string", name: "Polyester string", category: "string", tags: ["poly"], cost: 20, quantity: 48, acquired: "2026-02-01", condition: "good" },
        { id: "tennis-grip", name: "Overgrip pack", category: "grip", tags: ["tacky"], cost: 8, quantity: 55, acquired: "2026-03-01", condition: "new" },
        { id: "tennis-ball", name: "Match balls", category: "ball", tags: ["pressurised"], cost: 10, quantity: 50, acquired: "2026-09-01", condition: "new" },
        { id: "tennis-backup", name: "Backup racquet", category: "racquet", tags: ["98sq"], cost: 150, quantity: 45, acquired: "2024-05-01", condition: "fair" },
      ],
    },
    keywords: ["sports", "tennis", "strings", "tension", "gear"],
  },
  {
    config: {
      name: "landscaping-native-planting-check-mcp",
      title: "Native Planting Audit",
      description:
        "Audit native shrubs, perennials, grasses and trees for native share, coverage and planting gaps. Real local JSON analysis, 25 MCP tools, no paywall.",
      prefix: "native_planting",
      entity: "planting",
      categories: [
        { id: "shrub", label: "Shrubs", baseline: 3 },
        { id: "perennial", label: "Perennials", baseline: 4 },
        { id: "grass", label: "Grasses", baseline: 2 },
        { id: "tree", label: "Trees", baseline: 2 },
      ],
      metric: { id: "germination_rate", label: "Native share", unit: "%", target: 60, direction: "higher" },
      target: { maxItems: 25, budget: 200, coverage: 0.75, expiryDays: 365 },
      dependencies: [
        { id: "shrub", label: "Shrub layer", categories: ["shrub"] },
        { id: "perennial", label: "Perennial layer", categories: ["perennial"] },
        { id: "grass", label: "Grass layer", categories: ["grass"] },
        { id: "tree", label: "Canopy layer", categories: ["tree"] },
      ],
      sample: [
        { id: "native-shrub", name: "Native shrub", category: "shrub", tags: ["evergreen"], cost: 25, quantity: 70, acquired: "2026-03-01", expires: "2027-03-01", condition: "good" },
        { id: "native-perennial", name: "Native perennial", category: "perennial", tags: ["pollinator"], cost: 12, quantity: 55, acquired: "2026-04-01", expires: "2027-04-01", condition: "good" },
        { id: "native-grass", name: "Native grass", category: "grass", tags: ["drought"], cost: 10, quantity: 80, acquired: "2026-05-01", expires: "2027-05-01", condition: "new" },
        { id: "native-tree", name: "Native tree sapling", category: "tree", tags: ["canopy"], cost: 40, quantity: 40, acquired: "2026-02-01", expires: "2027-02-01", condition: "fair" },
        { id: "native-perennial-2", name: "Native groundcover", category: "perennial", tags: ["groundcover"], cost: 8, quantity: 65, acquired: "2026-06-01", expires: "2027-06-01", condition: "good" },
      ],
    },
    keywords: ["landscaping", "native-plants", "garden", "biodiversity", "planting"],
  },
]

generateServers(servers)

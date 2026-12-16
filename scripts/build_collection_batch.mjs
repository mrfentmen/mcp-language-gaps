import { cpSync, mkdirSync, rmSync, writeFileSync } from "node:fs"
import { dirname, resolve } from "node:path"
import { fileURLToPath } from "node:url"

const here = dirname(fileURLToPath(import.meta.url))
const root = resolve(here, "..")
const template = resolve(here, "collection-audit-template")
const serverRoot = resolve(root, "vendor/awesome-servers/mcp/servers")
const owner = "mrfentmen"

export const servers = [
  {
    config: {
      name: "wardrobe-closet-inventory-check-mcp",
      title: "Closet Inventory Audit",
      description:
        "Audit a wardrobe by category, cost per wear, condition, expiry window and dependency gaps. Real local JSON analysis, 25 MCP tools, no paywall.",
      prefix: "closet_inventory",
      entity: "closet item",
      categories: [
        { id: "top", label: "Tops", baseline: 8 },
        { id: "bottom", label: "Bottoms", baseline: 5 },
        { id: "dress", label: "Dresses", baseline: 2 },
        { id: "outerwear", label: "Outerwear", baseline: 2 },
        { id: "shoes", label: "Shoes", baseline: 4 },
        { id: "accessory", label: "Accessories", baseline: 3 },
        { id: "underwear", label: "Underwear", baseline: 8 },
        { id: "activewear", label: "Activewear", baseline: 3 },
      ],
      metric: { id: "cost_per_use", label: "Cost per use", unit: "USD", target: 10, direction: "lower" },
      target: { maxItems: 40, budget: 1500, coverage: 0.8, expiryDays: 30 },
      dependencies: [
        { id: "top-bottom", label: "Top and bottom pairing", categories: ["top", "bottom"] },
        { id: "shoes", label: "Footwear", categories: ["shoes"] },
        { id: "outerwear", label: "Outer layer", categories: ["outerwear"] },
      ],
      sample: [
        { id: "closet-tee", name: "White tee", category: "top", tags: ["cotton", "basic"], cost: 20, quantity: 24, acquired: "2025-03-01", lastUsed: "2026-11-01", condition: "good" },
        { id: "closet-jeans", name: "Straight jeans", category: "bottom", tags: ["denim"], cost: 80, quantity: 4, acquired: "2024-09-01", lastUsed: "2026-11-03", condition: "good" },
        { id: "closet-sneakers", name: "White sneakers", category: "shoes", tags: ["leather"], cost: 100, quantity: 10, acquired: "2025-04-01", lastUsed: "2026-11-02", condition: "good" },
        { id: "closet-trench", name: "Trench coat", category: "outerwear", tags: ["rain"], cost: 200, quantity: 5, acquired: "2024-10-01", lastUsed: "2026-10-20", condition: "good" },
        { id: "closet-belt", name: "Leather belt", category: "accessory", tags: ["leather"], cost: 30, quantity: 15, acquired: "2023-01-01", lastUsed: "2026-10-28", condition: "fair" },
        { id: "closet-socks", name: "Cotton socks", category: "underwear", tags: ["cotton"], cost: 10, quantity: 30, acquired: "2026-01-01", lastUsed: "2026-11-01", condition: "good" },
        { id: "closet-leggings", name: "Training leggings", category: "activewear", tags: ["stretch"], cost: 40, quantity: 12, acquired: "2025-06-01", lastUsed: "2026-11-04", condition: "good" },
        { id: "closet-dress", name: "Black dress", category: "dress", tags: ["evening"], cost: 120, quantity: 2, acquired: "2023-12-01", lastUsed: "2026-09-01", condition: "fair" },
      ],
    },
    keywords: ["wardrobe", "closet", "capsule", "fashion", "cost-per-wear"],
  },
  {
    config: {
      name: "makeup-makeup-expiry-check-mcp",
      title: "Makeup Expiry Audit",
      description:
        "Track makeup expiry dates, days remaining, category coverage and replacement risk. Real local JSON analysis, 25 MCP tools, no paywall.",
      prefix: "makeup_expiry",
      entity: "makeup item",
      categories: [
        { id: "base", label: "Base products", baseline: 3 },
        { id: "eye", label: "Eye products", baseline: 4 },
        { id: "lip", label: "Lip products", baseline: 4 },
        { id: "cheek", label: "Cheek products", baseline: 3 },
        { id: "tool", label: "Tools", baseline: 5 },
      ],
      metric: { id: "days_to_expiry", label: "Days to expiry", unit: "days", target: 30, direction: "higher" },
      target: { maxItems: 30, budget: 400, coverage: 0.75, expiryDays: 30 },
      dependencies: [
        { id: "base", label: "Base makeup", categories: ["base"] },
        { id: "eye", label: "Eye makeup", categories: ["eye"] },
        { id: "lip", label: "Lip colour", categories: ["lip"] },
        { id: "tool", label: "Application tools", categories: ["tool"] },
      ],
      sample: [
        { id: "makeup-foundation", name: "Liquid foundation", category: "base", tags: ["liquid"], cost: 45, quantity: 1, acquired: "2026-01-01", expires: "2027-06-01", condition: "good" },
        { id: "makeup-mascara", name: "Volumizing mascara", category: "eye", tags: ["black"], cost: 25, quantity: 1, acquired: "2026-02-01", expires: "2027-01-01", condition: "good" },
        { id: "makeup-lipstick", name: "Red lipstick", category: "lip", tags: ["red"], cost: 30, quantity: 1, acquired: "2025-10-01", expires: "2028-01-01", condition: "new" },
        { id: "makeup-blush", name: "Cream blush", category: "cheek", tags: ["peach"], cost: 35, quantity: 1, acquired: "2025-12-01", expires: "2026-12-10", condition: "good" },
        { id: "makeup-brush", name: "Foundation brush", category: "tool", tags: ["synthetic"], cost: 20, quantity: 1, acquired: "2024-05-01", expires: "2030-01-01", condition: "good" },
        { id: "makeup-concealer", name: "Liquid concealer", category: "base", tags: ["liquid"], cost: 28, quantity: 1, acquired: "2025-01-01", expires: "2025-10-01", condition: "fair" },
      ],
    },
    keywords: ["makeup", "expiry", "cosmetics", "beauty", "shelf-life"],
  },
  {
    config: {
      name: "skincare-ingredient-stack-check-mcp",
      title: "Skincare Ingredient Stack Audit",
      description:
        "Audit a skincare routine for active-ingredient overlap, missing steps, duplicate products and shelf-life risk. Real local JSON analysis, 25 MCP tools, no paywall.",
      prefix: "ingredient_stack",
      entity: "skincare product",
      categories: [
        { id: "cleanser", label: "Cleansers", baseline: 2 },
        { id: "treatment", label: "Treatments", baseline: 3 },
        { id: "moisturizer", label: "Moisturizers", baseline: 2 },
        { id: "spf", label: "SPF", baseline: 2 },
        { id: "tool", label: "Tools", baseline: 1 },
      ],
      metric: { id: "active_overlap", label: "Active overlap", unit: "duplicate tags", target: 0, direction: "lower" },
      target: { maxItems: 20, budget: 500, coverage: 0.8, expiryDays: 60 },
      dependencies: [
        { id: "cleanse", label: "Cleansing step", categories: ["cleanser"] },
        { id: "treat", label: "Treatment step", categories: ["treatment"] },
        { id: "moisturize", label: "Moisturizing step", categories: ["moisturizer"] },
        { id: "protect", label: "Sun protection", categories: ["spf"] },
      ],
      sample: [
        { id: "skin-cleanser", name: "Gentle gel cleanser", category: "cleanser", tags: ["gentle"], cost: 18, quantity: 1, acquired: "2026-05-01", expires: "2027-05-01", condition: "good" },
        { id: "skin-retinol", name: "Retinol serum", category: "treatment", tags: ["retinol"], cost: 40, quantity: 1, acquired: "2026-08-01", expires: "2027-02-01", condition: "good" },
        { id: "skin-vitc", name: "Vitamin C serum", category: "treatment", tags: ["vitamin-c"], cost: 35, quantity: 1, acquired: "2026-09-01", expires: "2027-03-01", condition: "good" },
        { id: "skin-niacinamide", name: "Niacinamide serum", category: "treatment", tags: ["niacinamide"], cost: 22, quantity: 1, acquired: "2026-07-01", expires: "2027-01-01", condition: "good" },
        { id: "skin-moisturizer", name: "Ceramide cream", category: "moisturizer", tags: ["ceramide"], cost: 28, quantity: 1, acquired: "2026-06-01", expires: "2027-06-01", condition: "good" },
        { id: "skin-spf", name: "Mineral SPF 50", category: "spf", tags: ["spf"], cost: 24, quantity: 1, acquired: "2026-05-01", expires: "2027-05-01", condition: "good" },
        { id: "skin-retinol-night", name: "Retinol night cream", category: "treatment", tags: ["retinol"], cost: 38, quantity: 1, acquired: "2026-04-01", expires: "2026-12-01", condition: "fair" },
      ],
    },
    keywords: ["skincare", "ingredients", "retinol", "routine", "overlap"],
  },
  {
    config: {
      name: "gardening-seed-starting-plan-mcp",
      title: "Seed Starting Plan Audit",
      description:
        "Plan seed starting from germination rates, category coverage, expiry windows and dependency gaps. Real local JSON analysis, 25 MCP tools, no paywall.",
      prefix: "seed_starting",
      entity: "seed packet",
      categories: [
        { id: "herb", label: "Herbs", baseline: 3 },
        { id: "vegetable", label: "Vegetables", baseline: 5 },
        { id: "flower", label: "Flowers", baseline: 3 },
        { id: "fruit", label: "Fruit", baseline: 2 },
      ],
      metric: { id: "germination_rate", label: "Germination rate", unit: "%", target: 80, direction: "higher" },
      target: { maxItems: 25, budget: 150, coverage: 0.75, expiryDays: 60 },
      dependencies: [
        { id: "leafy", label: "Leafy harvest", categories: ["herb", "vegetable"] },
        { id: "fruiting", label: "Fruiting crops", categories: ["vegetable", "fruit"] },
        { id: "flowers", label: "Flower colour", categories: ["flower"] },
      ],
      sample: [
        { id: "seed-basil", name: "Genovese basil", category: "herb", tags: ["annual"], cost: 4, quantity: 85, acquired: "2026-03-01", expires: "2027-03-01", condition: "good" },
        { id: "seed-tomato", name: "Cherry tomato", category: "vegetable", tags: ["indeterminate"], cost: 5, quantity: 92, acquired: "2026-02-01", expires: "2027-02-01", condition: "good" },
        { id: "seed-pepper", name: "Bell pepper", category: "vegetable", tags: ["warm-season"], cost: 4, quantity: 70, acquired: "2025-02-01", expires: "2026-12-15", condition: "fair" },
        { id: "seed-marigold", name: "French marigold", category: "flower", tags: ["companion"], cost: 3, quantity: 88, acquired: "2026-03-01", expires: "2027-04-01", condition: "good" },
        { id: "seed-sunflower", name: "Dwarf sunflower", category: "flower", tags: ["annual"], cost: 3, quantity: 60, acquired: "2025-03-01", expires: "2027-01-15", condition: "fair" },
        { id: "seed-strawberry", name: "Alpine strawberry", category: "fruit", tags: ["perennial"], cost: 6, quantity: 78, acquired: "2026-01-01", expires: "2027-05-01", condition: "good" },
      ],
    },
    keywords: ["gardening", "seeds", "germination", "planting", "garden"],
  },
  {
    config: {
      name: "petco-pet-food-shelf-life-check-mcp",
      title: "Pet Food Shelf Life Audit",
      description:
        "Audit pet food stock for expiry, category coverage, spend and dependency gaps. Real local JSON analysis, 25 MCP tools, no paywall.",
      prefix: "pet_food_shelf_life",
      entity: "pet food item",
      categories: [
        { id: "dog-food", label: "Dog food", baseline: 4 },
        { id: "cat-food", label: "Cat food", baseline: 4 },
        { id: "treats", label: "Treats", baseline: 3 },
        { id: "supplement", label: "Supplements", baseline: 2 },
      ],
      metric: { id: "days_to_expiry", label: "Days to expiry", unit: "days", target: 30, direction: "higher" },
      target: { maxItems: 30, budget: 300, coverage: 0.8, expiryDays: 30 },
      dependencies: [
        { id: "dog-meal", label: "Dog meals", categories: ["dog-food"] },
        { id: "cat-meal", label: "Cat meals", categories: ["cat-food"] },
        { id: "treats", label: "Treats", categories: ["treats"] },
      ],
      sample: [
        { id: "pet-dog-kibble", name: "Adult dog kibble", category: "dog-food", tags: ["chicken"], cost: 60, quantity: 1, acquired: "2026-09-01", expires: "2027-05-01", condition: "new" },
        { id: "pet-cat-wet", name: "Cat wet food pack", category: "cat-food", tags: ["fish"], cost: 30, quantity: 12, acquired: "2026-08-01", expires: "2027-03-01", condition: "new" },
        { id: "pet-dog-treats", name: "Dog dental treats", category: "treats", tags: ["dental"], cost: 15, quantity: 1, acquired: "2026-05-01", expires: "2026-12-01", condition: "good" },
        { id: "pet-cat-treats", name: "Cat salmon treats", category: "treats", tags: ["salmon"], cost: 12, quantity: 1, acquired: "2025-11-01", expires: "2025-12-01", condition: "fair" },
        { id: "pet-joint", name: "Joint supplement", category: "supplement", tags: ["joint"], cost: 25, quantity: 1, acquired: "2026-06-01", expires: "2027-01-01", condition: "good" },
        { id: "pet-cat-kibble", name: "Indoor cat kibble", category: "cat-food", tags: ["indoor"], cost: 50, quantity: 1, acquired: "2026-09-15", expires: "2027-06-01", condition: "new" },
      ],
    },
    keywords: ["pets", "pet-food", "shelf-life", "expiry", "inventory"],
  },
  {
    config: {
      name: "food-pantry-expiry-check-mcp",
      title: "Pantry Expiry Audit",
      description:
        "Audit pantry stock for expiry, category coverage, spend and missing meal dependencies. Real local JSON analysis, 25 MCP tools, no paywall.",
      prefix: "pantry_expiry",
      entity: "pantry item",
      categories: [
        { id: "grain", label: "Grains", baseline: 4 },
        { id: "can", label: "Canned goods", baseline: 4 },
        { id: "fridge", label: "Fridge items", baseline: 4 },
        { id: "freezer", label: "Freezer items", baseline: 3 },
        { id: "spice", label: "Spices", baseline: 4 },
      ],
      metric: { id: "days_to_expiry", label: "Days to expiry", unit: "days", target: 30, direction: "higher" },
      target: { maxItems: 40, budget: 250, coverage: 0.8, expiryDays: 30 },
      dependencies: [
        { id: "base", label: "Base staple", categories: ["grain"] },
        { id: "protein", label: "Protein", categories: ["can", "fridge", "freezer"] },
        { id: "produce", label: "Produce", categories: ["fridge", "freezer"] },
        { id: "seasoning", label: "Seasoning", categories: ["spice"] },
      ],
      sample: [
        { id: "pantry-rice", name: "Jasmine rice", category: "grain", tags: ["staple"], cost: 12, quantity: 1, acquired: "2026-01-01", expires: "2027-12-01", condition: "new" },
        { id: "pantry-beans", name: "Black beans", category: "can", tags: ["protein"], cost: 2, quantity: 4, acquired: "2026-02-01", expires: "2028-01-01", condition: "new" },
        { id: "pantry-yogurt", name: "Greek yogurt", category: "fridge", tags: ["dairy"], cost: 6, quantity: 2, acquired: "2026-11-01", expires: "2026-11-20", condition: "good" },
        { id: "pantry-peas", name: "Frozen peas", category: "freezer", tags: ["vegetable"], cost: 4, quantity: 1, acquired: "2026-08-01", expires: "2027-02-01", condition: "good" },
        { id: "pantry-paprika", name: "Smoked paprika", category: "spice", tags: ["smoky"], cost: 5, quantity: 1, acquired: "2024-01-01", expires: "2025-11-01", condition: "fair" },
        { id: "pantry-pasta", name: "Penne pasta", category: "grain", tags: ["staple"], cost: 3, quantity: 2, acquired: "2026-03-01", expires: "2027-08-01", condition: "new" },
      ],
    },
    keywords: ["pantry", "food", "expiry", "inventory", "kitchen"],
  },
  {
    config: {
      name: "electronics-phone-battery-check-mcp",
      title: "Phone Battery Health Audit",
      description:
        "Audit phone, tablet and laptop battery health, replacement risk and accessory coverage. Real local JSON analysis, 25 MCP tools, no paywall.",
      prefix: "phone_battery",
      entity: "device",
      categories: [
        { id: "phone", label: "Phones", baseline: 1 },
        { id: "tablet", label: "Tablets", baseline: 2 },
        { id: "laptop", label: "Laptops", baseline: 2 },
        { id: "accessory", label: "Accessories", baseline: 3 },
      ],
      metric: { id: "battery_health", label: "Battery health", unit: "%", target: 80, direction: "higher" },
      target: { maxItems: 12, budget: 2000, coverage: 0.75, expiryDays: 0 },
      dependencies: [
        { id: "device", label: "Computing device", categories: ["phone", "tablet", "laptop"] },
        { id: "power", label: "Charging accessory", categories: ["accessory"] },
      ],
      sample: [
        { id: "device-phone", name: "Main phone", category: "phone", tags: ["daily"], cost: 900, quantity: 92, acquired: "2024-09-01", condition: "good" },
        { id: "device-tablet", name: "Drawing tablet", category: "tablet", tags: ["creative"], cost: 500, quantity: 78, acquired: "2024-03-01", condition: "fair" },
        { id: "device-laptop", name: "Work laptop", category: "laptop", tags: ["work"], cost: 1200, quantity: 65, acquired: "2023-06-01", condition: "fair" },
        { id: "device-charger", name: "USB-C charger", category: "accessory", tags: ["power"], cost: 30, quantity: 100, acquired: "2025-01-01", condition: "good" },
        { id: "device-cable", name: "Braided cable", category: "accessory", tags: ["power"], cost: 15, quantity: 88, acquired: "2025-06-01", condition: "good" },
        { id: "device-powerbank", name: "Power bank", category: "accessory", tags: ["travel"], cost: 60, quantity: 70, acquired: "2024-11-01", condition: "fair" },
      ],
    },
    keywords: ["electronics", "battery", "phone", "device", "health"],
  },
  {
    config: {
      name: "music-sample-clearance-check-mcp",
      title: "Sample Clearance Audit",
      description:
        "Audit music samples for clearance status, denied sources, pending licenses and category coverage. Real local JSON analysis, 25 MCP tools, no paywall.",
      prefix: "sample_clearance",
      entity: "sample",
      categories: [
        { id: "sample", label: "Samples", baseline: 4 },
        { id: "loop", label: "Loops", baseline: 3 },
        { id: "vocal", label: "Vocals", baseline: 2 },
        { id: "fx", label: "Sound effects", baseline: 3 },
      ],
      metric: { id: "clearance_risk", label: "Clearance risk", unit: "score", target: 2, direction: "lower" },
      target: { maxItems: 20, budget: 500, coverage: 0.75, expiryDays: 0 },
      dependencies: [
        { id: "source", label: "Musical source", categories: ["sample", "loop", "vocal"] },
        { id: "fx", label: "Sound design", categories: ["fx"] },
      ],
      sample: [
        { id: "music-drum-break", name: "Vintage drum break", category: "sample", tags: ["cleared"], cost: 0, quantity: 1, acquired: "2026-01-01", condition: "good" },
        { id: "music-synth-loop", name: "Synth arpeggio loop", category: "loop", tags: ["pending"], cost: 25, quantity: 1, acquired: "2026-04-01", condition: "good" },
        { id: "music-vocal-chop", name: "Vocal chop", category: "vocal", tags: ["denied"], cost: 0, quantity: 1, acquired: "2026-02-01", condition: "fair" },
        { id: "music-riser", name: "Tension riser", category: "fx", tags: ["cleared"], cost: 10, quantity: 1, acquired: "2026-03-01", condition: "good" },
        { id: "music-bass-loop", name: "Bass loop", category: "loop", tags: ["cleared"], cost: 15, quantity: 1, acquired: "2026-05-01", condition: "good" },
        { id: "music-impact", name: "Impact hit", category: "fx", tags: ["pending"], cost: 8, quantity: 1, acquired: "2026-06-01", condition: "good" },
      ],
    },
    keywords: ["music", "samples", "clearance", "licensing", "audio"],
  },
  {
    config: {
      name: "accessibility-contrast-audit-check-mcp",
      title: "Contrast Audit",
      description:
        "Audit UI contrast ratios for text, icons, buttons and form controls against a 4.5:1 target. Real local JSON analysis, 25 MCP tools, no paywall.",
      prefix: "contrast_audit",
      entity: "UI element",
      categories: [
        { id: "text", label: "Text", baseline: 6 },
        { id: "icon", label: "Icons", baseline: 4 },
        { id: "button", label: "Buttons", baseline: 4 },
        { id: "form", label: "Form controls", baseline: 4 },
      ],
      metric: { id: "contrast_ratio", label: "Contrast ratio", unit: ":1", target: 4.5, direction: "higher" },
      target: { maxItems: 30, budget: null, coverage: 0.8, expiryDays: 0 },
      dependencies: [
        { id: "text", label: "Text contrast", categories: ["text"] },
        { id: "icon", label: "Icon contrast", categories: ["icon"] },
        { id: "button", label: "Button contrast", categories: ["button"] },
        { id: "form", label: "Form contrast", categories: ["form"] },
      ],
      sample: [
        { id: "contrast-body", name: "Body text", category: "text", tags: ["paragraph"], quantity: 7.2, condition: "good" },
        { id: "contrast-muted", name: "Muted text", category: "text", tags: ["secondary"], quantity: 4.6, condition: "good" },
        { id: "contrast-icon", name: "Toolbar icon", category: "icon", tags: ["outline"], quantity: 3.1, condition: "fair" },
        { id: "contrast-button", name: "Primary button", category: "button", tags: ["filled"], quantity: 5.0, condition: "good" },
        { id: "contrast-border", name: "Input border", category: "form", tags: ["border"], quantity: 2.8, condition: "worn" },
        { id: "contrast-placeholder", name: "Placeholder text", category: "form", tags: ["hint"], quantity: 3.4, condition: "fair" },
      ],
    },
    keywords: ["accessibility", "contrast", "wcag", "ui", "audit"],
  },
]

function toolNames(c) {
  return {
    inventory: `inventory_${c.prefix}`,
    score: `score_${c.prefix}_readiness`,
    coverage: `audit_${c.prefix}_coverage`,
    gaps: `flag_${c.prefix}_gaps`,
    risks: `rank_${c.prefix}_risks`,
    constraints: `check_${c.prefix}_constraints`,
    baseline: `compare_${c.prefix}_baseline`,
    metric: `estimate_${c.prefix}_${c.metric.id}`,
    quickWins: `find_${c.prefix}_quick_wins`,
    dependencies: `map_${c.prefix}_dependencies`,
    edgeCases: `test_${c.prefix}_edge_cases`,
    findings: `summarize_${c.prefix}_findings`,
    priorities: `prioritize_${c.prefix}_fixes`,
    validate: `validate_${c.prefix}_inputs`,
    duplicates: `detect_${c.prefix}_duplicates`,
    variance: `measure_${c.prefix}_variance`,
    benchmark: `benchmark_${c.prefix}_options`,
    tradeoffs: `explain_${c.prefix}_tradeoffs`,
    checklist: `draft_${c.prefix}_checklist`,
    export: `export_${c.prefix}_audit`,
    changes: `track_${c.prefix}_changes`,
    history: `review_${c.prefix}_history`,
    confidence: `score_${c.prefix}_confidence`,
    next: `recommend_${c.prefix}_next_steps`,
    questions: `open_${c.prefix}_questions`,
  }
}

const descriptions = {
  inventory: "Count items by category and show spend, quantity, freshness and the primary metric.",
  score: "Score readiness from 0 to 100 with coverage, condition, data and metric components.",
  coverage: "Show category coverage ratios and unknown categories.",
  gaps: "List missing categories, expired items, expiring items and dependency gaps.",
  risks: "Rank coverage, expiry, budget, duplicate, condition and data risks.",
  constraints: "Check item cap, budget, coverage, expiry and metric targets.",
  baseline: "Compare category counts with the configured baseline.",
  metric: "Calculate the primary metric for every item with mean and pass count.",
  quickWins: "Find low-effort fixes from small gaps, missing data, expiry and duplicates.",
  dependencies: "Map dependency groups and show which ones are missing.",
  edgeCases: "Test empty, single-item, duplicate-id, zero-cost, expiry and unknown-category cases.",
  findings: "Summarize counts, top gaps, top risks and data issues.",
  priorities: "Rank fixes by impact divided by effort.",
  validate: "Validate arbitrary JSON and report schema errors and warnings.",
  duplicates: "Group items with the same category and normalized name.",
  variance: "Measure metric spread, category variance and tag diversity.",
  benchmark: "Benchmark lean, balanced and full sizes against readiness and data targets.",
  tradeoffs: "Explain size, cost, freshness and data-quality tradeoffs.",
  checklist: "Draft a checklist from gaps, high risks, missing data and budget.",
  export: "Export the full audit with metrics, gaps, risks, constraints and next steps.",
  changes: "Compare two snapshots by item id and list added, removed and changed items.",
  history: "Review dated snapshots and show readiness, cost and metric trends.",
  confidence: "Score trust from data completeness, item count and field coverage.",
  next: "Recommend the next five actions with quick wins.",
  questions: "List open questions that block a better audit.",
}

function readme(c, names) {
  const rows = Object.entries(names)
    .map(([key, name]) => `| \`${name}\` | ${descriptions[key]} |`)
    .join("\n")
  return `# ${c.title}

${c.description}

## Install

\`\`\`bash
npm install -g @${owner}/${c.name}
\`\`\`

## Use with an MCP client

\`\`\`json
{
  "mcpServers": {
    "${c.name}": {
      "command": "npx",
      "args": ["-y", "@${owner}/${c.name}"]
    }
  }
}
\`\`\`

## Input

Pass an array, an object with an \`items\` array, or a JSON file path. Every item needs a name and category. Cost, quantity, dates, condition, tags and notes are optional.

\`\`\`json
${JSON.stringify({ items: c.sample.slice(0, 2) }, null, 2)}
\`\`\`

## Tools (25)

| Tool | What it does |
| --- | --- |
${rows}

## Rules

- Local computation only. No network calls, no telemetry, no paywall.
- Missing dates, costs and quantities are reported, not invented.
- Dates use \`YYYY-MM-DD\`.
- MIT licence.
`;
}

export function generateServers(list) {
  for (const entry of list) {
  const c = entry.config
  const destination = resolve(serverRoot, c.name)
  rmSync(destination, { recursive: true, force: true })
  mkdirSync(destination, { recursive: true })
  cpSync(template, destination, { recursive: true })

  writeFileSync(
    resolve(destination, "src/config.ts"),
    `import type { ServerConfig } from "./engine.js"\n\nexport const config: ServerConfig = ${JSON.stringify(c, null, 2)}\n`,
  )

  const names = toolNames(c)
  const packageJson = {
    name: `@${owner}/${c.name}`,
    version: "1.0.0",
    description: c.description,
    type: "module",
    mcpName: `io.github.${owner}/${c.name}`,
    repository: { type: "git", url: `git+https://github.com/${owner}/awesome-servers.git`, directory: `mcp/servers/${c.name}` },
    bin: { [c.name]: "./dist/index.js" },
    main: "./dist/index.js",
    files: ["dist", "server.json", "README.md"],
    scripts: {
      build: "tsc -p tsconfig.json",
      test: "npm run build && node --test tests/tools.test.mjs",
      prepack: "npm run build",
      start: "node dist/index.js",
    },
    keywords: ["mcp", "model-context-protocol", "audit", ...entry.keywords],
    author: owner,
    license: "MIT",
    engines: { node: ">=18" },
    dependencies: {
      "@modelcontextprotocol/sdk": "^1.0.4",
      zod: "^3.23.8",
    },
    devDependencies: {
      "@types/node": "^22.0.0",
      typescript: "^5.6.0",
    },
    publishConfig: { access: "public" },
  }
  writeFileSync(resolve(destination, "package.json"), JSON.stringify(packageJson, null, 2) + "\n")

  const serverJson = {
    $schema: "https://static.modelcontextprotocol.io/schemas/2025-12-11/server.schema.json",
    name: `io.github.${owner}/${c.name}`,
    title: c.title,
    description: c.description,
    version: "1.0.0",
    repository: { url: `https://github.com/${owner}/awesome-servers`, source: "github" },
    packages: [
      {
        registryType: "npm",
        identifier: `@${owner}/${c.name}`,
        version: "1.0.0",
        transport: { type: "stdio" },
      },
    ],
  }
  writeFileSync(resolve(destination, "server.json"), JSON.stringify(serverJson, null, 2) + "\n")
  writeFileSync(resolve(destination, "README.md"), readme(c, names))

    console.log(`generated ${c.name} (${Object.keys(names).length} tools)`)
  }
}

const isMain = process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)
if (isMain) generateServers(servers)

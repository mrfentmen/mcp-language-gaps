import { generateServers } from "./build_collection_batch.mjs"

const owner = "mrfentmen"

function mk({ name, title, description, prefix, entity, cats, keywords, metric }) {
  const categories = cats.map(([id, label], i) => ({ id, label, baseline: [4, 3, 3, 2][i % 4] }))
  const sample = cats.map(([id, label], i) => ({
    id: `${prefix}-sample-${i + 1}`,
    name: `Sample ${label.toLowerCase()} entry`,
    category: id,
    tags: [keywords[0] || "local"],
    cost: 20 + i * 10,
    quantity: 1 + (i % 3),
    acquired: "2026-01-15",
    lastUsed: "2026-10-15",
    expires: "2027-06-01",
    condition: ["good", "good", "fair", "new"][i % 4],
    notes: "Baseline entry; replace with your own data.",
  }))
  const metrics = {
    service_gap: { id: "service_gap", label: "Days since review", unit: "days", target: 14, direction: "lower" },
    days_to_expiry: { id: "days_to_expiry", label: "Days to deadline", unit: "days", target: 30, direction: "higher" },
    cost_per_use: { id: "cost_per_use", label: "Cost per use", unit: "USD", target: 25, direction: "lower" },
  }
  return {
    config: {
      name,
      title,
      description: `${description} Real local JSON analysis, 25 MCP tools, no paywall.`,
      prefix,
      entity,
      categories,
      metric: metrics[metric] || metrics.service_gap,
      target: { maxItems: 30, budget: 1000, coverage: 0.75, expiryDays: 45 },
      dependencies: [
        { id: "core", label: "Core records", categories: [categories[0].id] },
        { id: "backup", label: "Backup coverage", categories: [categories[3].id] },
      ],
      sample,
    },
    keywords,
  }
}

const rows = [
  ["veg-nutrition-plan-mcp", "Veg Nutrition Plan Audit", "plan weekly plant meals for calcium iron protein", "veg_nutrition", "meal plan", [["greens", "Greens"], ["beans", "Beans and lentils"], ["grains", "Grains"], ["nuts", "Nuts and seeds"]], ["vegan", "vegetarian", "nutrition", "meal-plan"], "service_gap"],
  ["veg-yield-budget-mcp", "Veg Yield Budget Audit", "turn yield and refuse figures into buy amounts and cost", "veg_yield", "buy lot", [["leafy", "Leafy veg"], ["root", "Roots"], ["fruitveg", "Fruit veg"], ["herbs", "Herbs"]], ["vegetable", "yield", "grocery", "budget"], "cost_per_use"],
  ["baby-food-check-mcp", "Baby Food Check Audit", "check baby food labels and stages, not medical advice", "baby_food", "product", [["puree", "Purees"], ["cereal", "Cereals"], ["snack", "Snacks"], ["formula", "Formula"]], ["baby", "food", "label", "safety"], "days_to_expiry"],
  ["school-lunch-compare-mcp", "School Lunch Compare Audit", "compare school lunch menus and prices across districts", "school_lunch", "menu", [["hot", "Hot lunch"], ["cold", "Cold lunch"], ["snack", "Snacks"], ["drink", "Drinks"]], ["school", "lunch", "menu", "kids"], "cost_per_use"],
  ["farmers-market-stock-mcp", "Farmers Market Stock Audit", "track market-day stock and vendors", "market_stock", "stall item", [["veg", "Vegetables"], ["fruit", "Fruit"], ["dairy", "Dairy and eggs"], ["baked", "Baked goods"]], ["farmers-market", "local", "vendors", "stock"], "service_gap"],
  ["small-bar-pour-cost-mcp", "Small Bar Pour Cost Audit", "cost out bottles pours waste and margins", "pour_cost", "bottle", [["spirits", "Spirits"], ["mixers", "Mixers"], ["garnish", "Garnish"], ["supplies", "Supplies"]], ["bar", "cocktail", "pour-cost", "inventory"], "cost_per_use"],
  ["independent-cafe-drink-estimate-mcp", "Indie Cafe Drink Estimate Audit", "estimate indie cafe drink builds and cost", "cafe_drink", "drink", [["espresso", "Espresso"], ["brew", "Brewed"], ["tea", "Tea"], ["special", "Specials"]], ["cafe", "coffee", "drinks", "estimate"], "cost_per_use"],
  ["boba-kombucha-check-mcp", "Boba Kombucha Check Audit", "compare boba and kombucha sugar caffeine and cost", "boba_tea", "drink", [["milk-tea", "Milk tea"], ["fruit-tea", "Fruit tea"], ["kombucha", "Kombucha"], ["topping", "Toppings"]], ["boba", "kombucha", "tea", "caffeine"], "service_gap"],
  ["allergen-menu-scan-mcp", "Allergen Menu Scan Audit", "flag allergens in pasted menu text", "allergen_scan", "menu item", [["mains", "Mains"], ["sides", "Sides"], ["dessert", "Desserts"], ["drinks", "Drinks"]], ["allergen", "menu", "food-safety", "scan"], "service_gap"],
  ["halal-kosher-food-check-mcp", "Halal Kosher Food Check Audit", "check packaged food cert claims with sources, no rulings", "cert_food", "product", [["meat", "Meat"], ["dairy", "Dairy"], ["snack", "Snacks"], ["ready", "Ready meals"]], ["halal", "kosher", "certification", "food"], "service_gap"],
  ["home-maintenance-schedule-mcp", "Home Maintenance Schedule Audit", "seasonal home tasks checklist and cost", "home_maint", "task", [["spring", "Spring"], ["summer", "Summer"], ["fall", "Fall"], ["winter", "Winter"]], ["home", "maintenance", "checklist", "schedule"], "service_gap"],
  ["appliance-warranty-recall-board-mcp", "Appliance Warranty Recall Board Audit", "track appliance warranty and recall checks", "appliance_wr", "appliance", [["kitchen", "Kitchen"], ["laundry", "Laundry"], ["hvac", "HVAC"], ["small", "Small appliances"]], ["appliance", "warranty", "recall", "home"], "days_to_expiry"],
  ["hoa-fee-rule-tracker-mcp", "HOA Fee Rule Tracker Audit", "track HOA fees rules and docs", "hoa_tracker", "record", [["fees", "Fees"], ["rules", "Rules"], ["docs", "Documents"], ["votes", "Votes"]], ["hoa", "fees", "rules", "housing"], "days_to_expiry"],
  ["emergency-kit-expiry-audit-mcp", "Emergency Kit Expiry Audit", "audit kit food water battery and med expiry", "emergency_kit", "kit item", [["food", "Food"], ["water", "Water"], ["power", "Power"], ["med", "Meds"]], ["emergency", "kit", "expiry", "preparedness"], "days_to_expiry"],
  ["pet-lifetime-cost-planner-mcp", "Pet Lifetime Cost Planner Audit", "plan lifetime pet cost by category", "pet_cost", "cost item", [["food", "Food"], ["vet", "Vet"], ["gear", "Gear"], ["care", "Care"]], ["pet", "cost", "planning", "budget"], "cost_per_use"],
  ["childcare-waitlist-compare-mcp", "Childcare Waitlist Compare Audit", "compare provider waitlists deposits and terms", "childcare_wl", "provider", [["center", "Centers"], ["home", "Home care"], ["nanny", "Nannies"], ["afterschool", "After school"]], ["childcare", "waitlist", "providers", "kids"], "service_gap"],
  ["small-event-vendor-payment-tracker-mcp", "Small Event Vendor Payment Tracker Audit", "track small event deposits and balances", "event_vendor", "vendor", [["venue", "Venue"], ["food", "Food"], ["music", "Music"], ["decor", "Decor"]], ["event", "vendor", "payments", "planning"], "days_to_expiry"],
  ["move-box-inventory-mcp", "Move Box Inventory Audit", "box by box move inventory", "move_box", "box", [["kitchen", "Kitchen"], ["bedroom", "Bedroom"], ["docs", "Documents"], ["fragile", "Fragile"]], ["moving", "inventory", "boxes", "relocation"], "service_gap"],
  ["first-home-buyer-doc-pack-mcp", "First Home Buyer Doc Pack Audit", "buyer document checklist, not legal advice", "buyer_docs", "document", [["id", "ID"], ["income", "Income"], ["loan", "Loan"], ["closing", "Closing"]], ["homebuyer", "documents", "checklist", "mortgage"], "days_to_expiry"],
  ["home-energy-waste-walkthrough-mcp", "Home Energy Waste Walkthrough Audit", "room by room energy waste checklist", "energy_walk", "room", [["living", "Living areas"], ["kitchen", "Kitchen"], ["bed", "Bedrooms"], ["utility", "Utility"]], ["energy", "home", "waste", "savings"], "service_gap"],
  ["local-restaurant-nutrition-estimate-mcp", "Local Restaurant Nutrition Estimate Audit", "estimate indie menu nutrition, marked estimate", "local_menu", "dish", [["starter", "Starters"], ["main", "Mains"], ["side", "Sides"], ["dessert", "Desserts"]], ["restaurant", "nutrition", "menu", "estimate"], "service_gap"],
  ["food-truck-finder-board-mcp", "Food Truck Finder Board Audit", "local food truck schedule board", "food_truck", "truck", [["tacos", "Tacos"], ["bbq", "BBQ"], ["dessert", "Dessert"], ["drinks", "Drinks"]], ["food-truck", "schedule", "local", "street-food"], "service_gap"],
  ["community-fridge-stock-board-mcp", "Community Fridge Stock Board Audit", "volunteer-entered fridge stock board", "fridge_stock", "stock item", [["fresh", "Fresh"], ["canned", "Canned"], ["bread", "Bread"], ["drinks", "Drinks"]], ["community", "fridge", "food", "mutual-aid"], "days_to_expiry"],
  ["homebrew-recipe-calc-mcp", "Homebrew Recipe Calc Audit", "homebrew batch math and logs", "homebrew", "batch", [["ale", "Ales"], ["lager", "Lagers"], ["cider", "Ciders"], ["supplies", "Supplies"]], ["homebrew", "beer", "recipe", "brewing"], "service_gap"],
  ["fermentation-log-mcp", "Fermentation Log Audit", "kimchi sourdough yogurt batch log", "ferment_log", "batch", [["kimchi", "Kimchi"], ["sourdough", "Sourdough"], ["yogurt", "Yogurt"], ["kombucha", "Kombucha"]], ["fermentation", "kimchi", "sourdough", "log"], "days_to_expiry"],
  ["pet-food-nutrition-compare-mcp", "Pet Food Nutrition Compare Audit", "compare pet food labels, not vet advice", "pet_food", "product", [["dry", "Dry"], ["wet", "Wet"], ["treat", "Treats"], ["special", "Special diet"]], ["pet", "food", "nutrition", "compare"], "service_gap"],
  ["protein-powder-compare-mcp", "Protein Powder Compare Audit", "compare powder labels and cost per serving", "protein_powder", "powder", [["whey", "Whey"], ["plant", "Plant"], ["blend", "Blends"], ["rtd", "Ready to drink"]], ["protein", "powder", "fitness", "compare"], "cost_per_use"],
  ["stadium-airport-food-finder-mcp", "Stadium Airport Food Finder Audit", "venue food map and prices", "venue_food", "stand", [["stadium", "Stadiums"], ["airport", "Airports"], ["arena", "Arenas"], ["fair", "Fairs"]], ["stadium", "airport", "food", "venue"], "service_gap"],
  ["storage-unit-inventory-cost-mcp", "Storage Unit Inventory Cost Audit", "unit inventory and monthly cost", "storage_unit", "box", [["furniture", "Furniture"], ["boxes", "Boxes"], ["tools", "Tools"], ["seasonal", "Seasonal"]], ["storage", "inventory", "cost", "unit"], "cost_per_use"],
  ["neighbor-issue-log-mcp", "Neighbor Issue Log Audit", "local noise and issue log", "neighbor_log", "incident", [["noise", "Noise"], ["parking", "Parking"], ["trash", "Trash"], ["pets", "Pets"]], ["neighbor", "log", "noise", "community"], "service_gap"],
  ["home-safety-check-mcp", "Home Safety Check Audit", "detector ladder and hazard checks", "home_safety", "check", [["fire", "Fire"], ["fall", "Falls"], ["poison", "Poisons"], ["entry", "Entry"]], ["home", "safety", "checklist", "audit"], "service_gap"],
  ["school-supply-cost-mcp", "School Supply Cost Audit", "supply list cost compare", "school_supply", "supply", [["paper", "Paper"], ["writing", "Writing"], ["art", "Art"], ["tech", "Tech"]], ["school", "supplies", "cost", "kids"], "cost_per_use"],
  ["lost-pet-flyer-search-mcp", "Lost Pet Flyer Search Audit", "flyer and search log", "lost_pet", "flyer", [["dogs", "Dogs"], ["cats", "Cats"], ["birds", "Birds"], ["other", "Other"]], ["lost-pet", "flyer", "search", "animals"], "service_gap"],
  ["parking-ticket-appeal-pack-mcp", "Parking Ticket Appeal Pack Audit", "appeal evidence pack builder", "ticket_appeal", "ticket", [["meter", "Meter"], ["street", "Street"], ["lot", "Lots"], ["camera", "Camera"]], ["parking", "ticket", "appeal", "fine"], "days_to_expiry"],
  ["teen-driver-practice-log-mcp", "Teen Driver Practice Log Audit", "practice hours and skills log", "teen_drive", "session", [["day", "Day"], ["night", "Night"], ["highway", "Highway"], ["parking", "Parking"]], ["teen", "driver", "practice", "log"], "service_gap"],
  ["side-job-pay-tracker-mcp", "Side Job Pay Tracker Audit", "odd job cash log and rates", "side_job", "job", [["yard", "Yard"], ["clean", "Cleaning"], ["fix", "Fixing"], ["delivery", "Delivery"]], ["side-job", "pay", "gig", "cash"], "service_gap"],
  ["first-aid-kit-expiry-mcp", "First Aid Kit Expiry Audit", "kit item expiry log", "fa_kit", "item", [["wound", "Wound"], ["meds", "Meds"], ["tools", "Tools"], ["guides", "Guides"]], ["first-aid", "kit", "expiry", "safety"], "days_to_expiry"],
  ["trade-school-cost-compare-mcp", "Trade School Cost Compare Audit", "compare CDL pilot and trade program cost", "trade_school", "program", [["cdl", "CDL"], ["pilot", "Pilot"], ["electric", "Electrical"], ["plumbing", "Plumbing"]], ["trade-school", "cdl", "pilot", "training"], "cost_per_use"],
  ["license-checklist-log-mcp", "License Checklist Log Audit", "fishing and hunting license rules log", "license_log", "license", [["fishing", "Fishing"], ["hunting", "Hunting"], ["boat", "Boating"], ["tags", "Tags"]], ["fishing", "hunting", "license", "outdoors"], "days_to_expiry"],
  ["burn-permit-check-mcp", "Burn Permit Check Audit", "multi-area burn permit checklist", "burn_permit", "permit", [["yard", "Yard waste"], ["bonfire", "Bonfires"], ["ag", "Ag burns"], ["rules", "Rules"]], ["burn", "permit", "fire", "safety"], "days_to_expiry"],
  ["yard-service-season-log-mcp", "Yard Service Season Log Audit", "snow leaf bulk and dump run log", "yard_service", "service", [["snow", "Snow"], ["leaf", "Leaves"], ["bulk", "Bulk"], ["dump", "Dump runs"]], ["yard", "snow", "leaf", "bulk-trash"], "service_gap"],
  ["hazardous-drop-off-log-mcp", "Hazardous Drop Off Log Audit", "paint med sharps ewaste tire site log", "hazard_drop", "drop item", [["paint", "Paint"], ["meds", "Meds"], ["ewaste", "E-waste"], ["tires", "Tires"]], ["hazardous", "disposal", "recycling", "dropoff"], "service_gap"],
  ["kids-party-vendor-compare-mcp", "Kids Party Vendor Compare Audit", "bounce magician and venue quote compare", "party_vendor", "vendor", [["bounce", "Bounce"], ["magic", "Magic"], ["venue", "Venues"], ["food", "Food"]], ["party", "kids", "vendors", "rental"], "cost_per_use"],
  ["swap-free-stuff-log-mcp", "Swap Free Stuff Log Audit", "tool seed toy book gear swap log", "swap_log", "listing", [["tools", "Tools"], ["seeds", "Seeds"], ["toys", "Toys"], ["books", "Books"]], ["swap", "free", "sharing", "community"], "service_gap"],
  ["block-party-plan-mcp", "Block Party Plan Audit", "block party and parade permit plan", "block_party", "task", [["permits", "Permits"], ["food", "Food"], ["music", "Music"], ["safety", "Safety"]], ["block-party", "parade", "permit", "neighbors"], "days_to_expiry"],
  ["swim-lesson-progress-log-mcp", "Swim Lesson Progress Log Audit", "community pool level progress log", "swim_lesson", "swimmer", [["tots", "Tots"], ["kids", "Kids"], ["teens", "Teens"], ["adults", "Adults"]], ["swim", "lessons", "progress", "pool"], "service_gap"],
  ["music-lesson-practice-log-mcp", "Music Lesson Practice Log Audit", "studio practice and fee log", "music_lesson", "student", [["piano", "Piano"], ["guitar", "Guitar"], ["voice", "Voice"], ["drums", "Drums"]], ["music", "lessons", "practice", "studio"], "service_gap"],
  ["memorial-service-plan-mcp", "Memorial Service Plan Audit", "readings music and guestbook plan", "memorial_plan", "element", [["readings", "Readings"], ["music", "Music"], ["photos", "Photos"], ["guestbook", "Guestbook"]], ["memorial", "funeral", "service", "planning"], "service_gap"],
]

const list = rows.map(([name, title, desc, prefix, entity, cats, keywords, metric]) =>
  mk({ name, title, description: `${title}: ${desc}.`, prefix, entity, cats, keywords, metric }),
)

const names = new Set()
for (const e of list) {
  if (names.has(e.config.name)) throw new Error(`dup ${e.config.name}`)
  names.add(e.config.name)
}
generateServers(list)
console.log(`generated ${list.length} gap servers`)

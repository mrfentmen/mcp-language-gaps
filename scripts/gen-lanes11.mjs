import fs from "fs";
const built = new Set(fs.readFileSync("/tmp/built-all.txt", "utf8").split("\n").map(s => s.trim()).filter(Boolean));
const blocked = ["ebook", "cheat", "-pot-", "sex", "drug"];
const L = [
  ["money", "Money & Books", ["bookkeeping", "payroll", "invoicing", "bank-reconcile", "expense-report", "sales-tax", "quarter-close", "cash-flow", "invoice-chase", "vendor-payment", "audit-trail", "budget-variance"]],
  ["mkt", "Marketing & Sales", ["seo-plan", "keyword-map", "ad-campaign", "email-drip", "landing-page", "lead-score", "crm-pipeline", "cold-outreach", "pricing-test", "social-calendar", "launch-plan", "referral-program"]],
  ["hr", "HR & Hiring", ["job-post", "resume-screen", "interview-loop", "offer-letter", "onboarding-plan", "benefits-enroll", "time-off", "performance-review", "handbook-policy", "exit-interview", "team-roster", "training-track"]],
  ["build", "Build & Factory", ["job-site", "permit-pull", "inspection-log", "blueprint-set", "material-takeoff", "subcontractor", "toolbox-talk", "punch-list", "change-order", "equipment-maint", "warehouse-bin", "freight-load"]],
  ["data", "Data & AI Ops", ["data-pipeline", "schema-drift", "dbt-model", "metric-catalog", "dashboard-spec", "model-eval", "prompt-version", "vector-index", "feature-store", "data-contract", "runbook-drill", "cost-guardrail"]],
  ["care", "Health & Care Work", ["patient-intake", "fhir-bundle", "hl7-message", "med-reconcile", "shift-handoff", "care-plan", "vitals-log", "referral-track", "prior-auth", "dental-chart", "vet-record", "therapy-note"]],
  ["legalops", "Legal & Compliance Ops", ["matter-intake", "court-filing", "deposition-prep", "contract-clause", "privilege-log", "discovery-set", "docket-track", "retainer-billing", "conflict-check", "policy-gap", "consent-form", "retention-schedule"]],
  ["prop", "Property & Insurance Ops", ["lease-renewal", "tenant-screen", "rent-roll", "maintenance-ticket", "unit-turn", "hoa-budget", "claim-intake", "adjuster-report", "underwriting-file", "appraisal-comp", "policy-renewal", "loss-run"]],
  ["imm", "Immigration & Documents", ["visa-track", "green-card", "citizenship-test", "i9-check", "apostille", "doc-translate", "passport-expiry", "embassy-appt", "sponsor-file", "travel-advisory", "notary-log", "records-request"]],
  ["faith", "Faith & Community Ops", ["service-plan", "prayer-list", "sermon-prep", "volunteer-roster", "donation-receipt", "member-care", "youth-group", "food-pantry", "cemetery-record", "wedding-officiant", "funeral-order", "temple-calendar"]],
  ["beauty", "Beauty & Body", ["salon-booking", "barber-chair", "spa-menu", "color-formula", "tattoo-consent", "nail-service", "skin-consult", "product-shelf", "client-card", "no-show-track", "supply-order", "sanitation-log"]],
  ["media", "Media & Publishing", ["newsroom-budget", "editorial-cal", "fact-check", "source-list", "podcast-feed", "manuscript-plan", "rights-clearance", "archive-index", "museum-label", "press-release", "media-list", "syndication-deal"]],
  ["coach", "Sports Coaching", ["practice-plan", "drill-library", "game-film", "lineup-card", "player-eval", "injury-log", "recruiting-board", "stat-sheet", "scouting-report", "season-plan", "scout-visit", "referee-log"]],
  ["net", "Telecom & Network Ops", ["circuit-inventory", "ip-address", "vlan-plan", "tower-site", "spectrum-license", "outage-ticket", "fiber-splice", "rack-elevation", "cable-label", "sla-credit", "noc-runbook", "peering-deal"]],
  ["util", "Water & Waste", ["treatment-plant", "chlorine-log", "well-permit", "backflow-test", "septic-pump", "grease-trap", "recycling-route", "landfill-scale", "storm-drain", "leak-survey", "meter-read", "watershed-plan"]],
  ["web3", "Web3 & Embedded", ["wallet-check", "smart-contract", "gas-plan", "nft-collection", "node-validator", "bridge-risk", "firmware-flash", "gpio-pin", "sensor-calib", "robot-arm", "iot-provision", "pcb-review"]],
  ["access", "Accessibility & Disability", ["ada-audit", "screen-reader", "alt-text", "caption-file", "iep-plan", "waiver-service", "service-animal", "adaptive-gear", "ramp-inspect", "braille-format", "sign-interpret", "support-plan"]],
];
const A = [["Tracker", "tracking status and progress"], ["Compare", "comparing options side by side"], ["Guide", "step-by-step guidance"], ["Checklist", "checklists for getting it right"], ["Audit", "auditing readiness and compliance"]];
const out = [];
for (const [laneId, lane, fams] of L) for (const fam of fams) for (const [angle, what] of A) {
  const name = `${fam}-${angle.toLowerCase()}-mcp`;
  if (built.has(name) || out.some(e => e.name === name)) { console.log("COLLISION:" + name); continue; }
  if (blocked.some(w => name.includes(w))) { console.log("BLOCKED:" + name); continue; }
  const concept = `${fam.replace(/-/g, " ")} ${angle.toLowerCase()}`;
  out.push({ name, lane, laneId, angle, concept, summary: `MCP server for ${what} around ${concept}`, source: "gap-lanes11", labels: [laneId, angle.toLowerCase(), fam, "mcp"] });
}
fs.writeFileSync("data/mcp-gap-lanes11-queue.json", JSON.stringify(out, null, 1));
const lanes = {};
for (const e of out) lanes[e.lane] = (lanes[e.lane] || 0) + 1;
console.log("lanes11 queue entries: " + out.length);
for (const k of Object.keys(lanes)) console.log(`  ${k}: ${lanes[k]}`);

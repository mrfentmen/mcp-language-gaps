import fs from "fs";
const built = new Set(fs.readFileSync("/tmp/built-all.txt", "utf8").split("\n").map(s => s.trim()).filter(Boolean));
const blocked = ["ebook", "cheat", "-pot-"];
const L = [
 ["work", "Work & Trades", ["job-search", "resume-review", "interview-prep", "shift-schedule", "paycheck-track", "freelance-gig", "apprenticeship", "welding-shop", "plumbing-job", "trucking-route", "warehouse-shift", "contractor-bid"]],
 ["law", "Law & Paperwork", ["lease-dispute", "traffic-ticket", "small-claims", "will-estate", "power-attorney", "immigration-form", "llc-setup", "permit-application", "insurance-claim", "tenant-rights", "contract-review", "court-date"]],
 ["food", "Food & Farm", ["meal-plan", "grocery-list", "restaurant-health", "food-truck", "catering-order", "rooftop-garden", "crop-plan", "livestock-care", "farmers-market", "soup-kitchen", "compost-program", "food-waste"]],
 ["planet", "Energy & Planet", ["solar-panel", "home-battery", "utility-bill", "ev-charger", "water-use", "trash-recycle", "air-quality", "storm-prep", "flood-risk", "wildfire-smoke", "home-weather", "carbon-footprint"]],
 ["aitest", "AI Test Tools", ["prompt-test", "agent-eval", "rag-check", "model-compare", "hallucination-check", "safety-redteam", "data-label", "dataset-audit", "inference-cost", "latency-bench", "tool-call", "human-feedback"]],
];
const A = [["Tracker", "tracking status and progress"], ["Compare", "comparing options side by side"], ["Guide", "step-by-step guidance"], ["Checklist", "checklists for getting it right"], ["Audit", "auditing readiness and compliance"]];
const out = [];
for (const [laneId, lane, fams] of L) for (const fam of fams) for (const [angle, what] of A) {
  const name = `${fam}-${angle.toLowerCase()}-mcp`;
  if (built.has(name) || out.some(e => e.name === name)) { console.log("COLLISION:" + name); continue; }
  if (blocked.some(w => name.includes(w))) { console.log("BLOCKED:" + name); continue; }
  const concept = `${fam.replace(/-/g, " ")} ${angle.toLowerCase()}`;
  out.push({ name, lane, laneId, angle, concept, summary: `MCP server for ${what} around ${concept}`, source: "gap-lanes9", labels: [laneId, angle.toLowerCase(), fam, "mcp"] });
}
fs.writeFileSync("data/mcp-gap-lanes9-queue.json", JSON.stringify(out, null, 1));
console.log("lanes9 queue entries: " + out.length);

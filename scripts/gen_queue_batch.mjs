import { existsSync, readFileSync } from "node:fs"
import { resolve } from "node:path"
import { generateServers } from "./build_collection_batch.mjs"

const root = resolve(".")
const queueFile = process.argv.find((a) => a.startsWith("--queue="))?.split("=")[1] ?? "data/mcp-1000-queue.json"
const queue = JSON.parse(readFileSync(resolve(root, queueFile), "utf8"))

const offset = Number(process.argv.find((a) => a.startsWith("--offset="))?.split("=")[1] ?? 0)
const limit = Number(process.argv.find((a) => a.startsWith("--limit="))?.split("=")[1] ?? 100)
const force = process.argv.includes("--force")
const batch = queue.slice(offset, offset + limit)
if (!batch.length) throw new Error("empty batch")

const slug = (v) => v.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")
const METRICS = {
  Audit: { id: "service_gap", label: "Days since review", unit: "days", target: 7, direction: "lower" },
  Planner: { id: "days_to_expiry", label: "Days to deadline", unit: "days", target: 30, direction: "higher" },
  Matcher: { id: "clearance_risk", label: "Claim risk", unit: "score", target: 0, direction: "lower" },
  Archive: { id: "service_gap", label: "Days since review", unit: "days", target: 14, direction: "lower" },
  Budget: { id: "service_gap", label: "Days since review", unit: "days", target: 30, direction: "lower" },
  Simulator: { id: "service_gap", label: "Days since review", unit: "days", target: 14, direction: "lower" },
  Compare: { id: "service_gap", label: "Days since review", unit: "days", target: 14, direction: "lower" },
  Tracker: { id: "service_gap", label: "Days since activity", unit: "days", target: 7, direction: "lower" },
  Guide: { id: "service_gap", label: "Days since review", unit: "days", target: 14, direction: "lower" },
  Checklist: { id: "service_gap", label: "Days since review", unit: "days", target: 14, direction: "lower" },
}

function makeEntry(idea) {
  const categories = idea.labels.map((label) => ({ id: slug(label), label, baseline: 2 }))
  const base = idea.name.replace(/-mcp$/, "")
  const prefix = `${slug(idea.laneId).replace(/-/g, "_")}_${base.replace(/-/g, "_")}`.slice(0, 60)
  const samples = []
  const total = categories.length * 2
  for (let i = 0; i < total; i += 1) {
    const category = categories[i % categories.length]
    samples.push({
      id: `${prefix}-${category.id}-${i + 1}`.slice(0, 80),
      name: `${category.label} ${i < categories.length ? "primary" : "backup"}`,
      category: category.id,
      tags: [slug(idea.lane), ...base.split("-").slice(0, 2)],
      cost: 20 + i * 15,
      quantity: 1 + (i % 4),
      acquired: "2026-01-15",
      lastUsed: "2026-10-15",
      expires: new Date(Date.UTC(2026, 11, 15 + i * 14)).toISOString().slice(0, 10),
      condition: ["good", "good", "fair", "new"][i % 4],
      notes: "Baseline entry; replace with your own data.",
    })
  }
  const budget = Math.ceil((samples.reduce((s, it) => s + it.cost, 0) * 1.2) / 50) * 50
  return {
    config: {
      name: idea.name,
      title: `${idea.concept} ${idea.angle}`,
      description: `Real local JSON analysis of ${idea.concept.toLowerCase()} in the ${idea.lane} lane. 25 MCP tools, no paywall.`,
      prefix,
      entity: `${idea.concept.toLowerCase()} item`,
      categories,
      metric: { ...METRICS[idea.angle] },
      target: { maxItems: 30, budget, coverage: 0.75, expiryDays: 45 },
      dependencies: [
        { id: "core", label: "Core records", categories: [categories[0].id] },
        { id: "backup", label: "Backup coverage", categories: [categories[3].id] },
      ],
      sample: samples,
    },
    keywords: [...new Set([...idea.concept.toLowerCase().split(" "), slug(idea.lane), "audit"])],
  }
}

const serverRoot = resolve(root, "vendor/awesome-servers/mcp/servers")
const entries = batch.map(makeEntry)
const names = new Set()
for (const e of entries) {
  if (names.has(e.config.name)) throw new Error(`duplicate: ${e.config.name}`)
  names.add(e.config.name)
  if (existsSync(resolve(serverRoot, e.config.name)) && !force) {
    throw new Error(`refusing to overwrite existing: ${e.config.name}`)
  }
}
generateServers(entries)
console.log(`generated batch offset=${offset} count=${entries.length}`)

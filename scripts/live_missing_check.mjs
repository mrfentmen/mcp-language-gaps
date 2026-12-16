import { readFileSync, writeFileSync } from "node:fs"
import { resolve } from "node:path"

const root = resolve(".")
const queue1000 = JSON.parse(readFileSync(resolve(root, "data/mcp-1000-queue.json"), "utf8"))
const extra2000 = JSON.parse(readFileSync(resolve(root, "data/mcp-2000-extra.json"), "utf8"))
const all = [
  ...queue1000.map((q) => ({ name: q.name, set: "build-1000" })),
  ...extra2000.map((q) => ({ name: q.name, set: "extra-2000" })),
]

async function status(name) {
  for (const scope of ["", "@mrfentmen/"]) {
    try {
      const r = await fetch(`https://registry.npmjs.org/${encodeURIComponent(scope + name)}`, { method: "GET" })
      if (r.status === 200) return scope ? "taken-scoped" : "taken-unscoped"
      if (r.status !== 404) return `unknown-${r.status}`
    } catch { return "error" }
  }
  return "available"
}

const CONC = 30
const out = []
for (let i = 0; i < all.length; i += CONC) {
  const chunk = all.slice(i, i + CONC)
  const res = await Promise.all(chunk.map(async (it) => ({ ...it, status: await status(it.name) })))
  out.push(...res)
  if ((i / CONC) % 10 === 0) console.log(`checked ${out.length}/${all.length}`)
}

const counts = {}
for (const r of out) counts[`${r.set}:${r.status}`] = (counts[`${r.set}:${r.status}`] ?? 0) + 1
writeFileSync(resolve(root, "data/mcp-3000-live-check.json"), JSON.stringify({ checkedAt: new Date().toISOString().slice(0, 10), counts, results: out }, null, 1))

const bad = out.filter((r) => r.status !== "available")
const lines = [
  "# Live npm missing-check — 3000 ideas",
  "",
  `Checked: ${new Date().toISOString().slice(0, 10)} (registry.npmjs.org, unscoped exact + @mrfentmen/ scoped)`,
  "",
  "Only `available` names may be built. Anything else is held out of the build.",
  "",
  "| Set | Status | Count |",
  "|---|---|---:|",
  ...Object.entries(counts).map(([k, v]) => { const [s, ...rest] = k.split(":"); return `| ${s} | ${rest.join(":")} | ${v} |` }),
  "",
  "## Held out (not available)",
  "",
  ...(bad.length ? bad.map((r) => `- \`${r.name}\` — ${r.status}`) : ["None. All 3000 names available."]),
  "",
]
writeFileSync(resolve(root, "reports/mcp-3000-live-check.md"), lines.join("\n"))
const ok1000 = out.filter((r) => r.set === "build-1000" && r.status === "available").length
console.log(`available-in-1000=${ok1000} held-out-total=${bad.length}`)

import { readFileSync, writeFileSync } from "node:fs"
import { resolve } from "node:path"

const root = resolve(".")
const extra = JSON.parse(readFileSync(resolve(root, "data/mcp-2000-extra.json"), "utf8"))
const live = JSON.parse(readFileSync(resolve(root, "data/mcp-3000-live-check.json"), "utf8"))
const liveByName = new Map(live.results.map((r) => [r.name, r.status]))

const picked = []
for (const it of extra) {
  if (liveByName.get(it.name) !== "available") continue
  picked.push(it)
  if (picked.length === 1000) break
}
if (picked.length !== 1000) throw new Error(`only ${picked.length} available, need 1000`)
writeFileSync(resolve(root, "data/mcp-1000-queue.json"), JSON.stringify(picked, null, 1))

const lines = [
  "# 1000-server build queue (verified missing, live-checked)",
  "",
  `Generated: ${new Date().toISOString().slice(0, 10)}`,
  "",
  "- Source: first 1000 of reports/mcp-2000-extra-catalog.md (50 new lanes).",
  "- The older 1200-catalog names were live-checked and found ALREADY published under @mrfentmen on 2026-11-14, so they are held out (see reports/mcp-3000-live-check.md).",
  "- Every name below returned 404 on registry.npmjs.org unscoped AND under @mrfentmen/ at check time.",
  "- Each server: 25 tools, real local JSON analysis, no paid API, MIT.",
  "",
  "| # | Server | Lane | Angle | Summary |",
  "|---|---|---|---|---|",
]
picked.forEach((it, i) => lines.push(`| ${i + 1} | \`${it.name}\` | ${it.lane} | ${it.angle} | ${it.summary} |`))
lines.push("")
writeFileSync(resolve(root, "reports/mcp-1000-build-queue.md"), lines.join("\n"))
console.log(`repointed queue at ${picked.length} verified-available names`)

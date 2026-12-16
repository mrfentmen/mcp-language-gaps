import { readdirSync, readFileSync, writeFileSync } from "node:fs"
import { resolve } from "node:path"

// Parse the 1200 catalog into a machine-readable 1000 build queue,
// deduped against everything already on disk or published in the gap batch.
const root = resolve(".")
const catalog = readFileSync(resolve(root, "reports/mcp-1200-catalog.md"), "utf8")
const serverRoot = resolve(root, "vendor/awesome-servers/mcp/servers")

const onDisk = new Set(readdirSync(serverRoot))
const gapNames = new Set(
  readFileSync("/tmp/gap-publish.sh", "utf8")
    .split("\n")
    .map((l) => l.match(/^===\s+(\S+)\s+===/)?.[1])
    .filter(Boolean),
)
gapNames.add("veg-nutrition-plan-mcp")

const laneRe = /^###\s+(T\d+)\s+—\s+(.+?)\s+\((\d+)\s+ideas\)/gm
const rowRe = /^\|\s*`([a-z0-9][a-z0-9-]*-mcp)`\s*\|\s*([^|]+?)\s*\|\s*25\s*\|\s*([^|]+?)\s*\|\s*([^|]+?)\s*\|/gm

const lanes = []
let m
while ((m = laneRe.exec(catalog))) lanes.push({ id: m[1], title: m[2].trim(), index: m.index })
const sources = [...catalog.matchAll(/^Source:\s*(.+)$/gm)].map((x) => x[1].trim())

const ideas = []
let li = 0
while ((m = rowRe.exec(catalog))) {
  while (li + 1 < lanes.length && lanes[li + 1].index < m.index) li += 1
  ideas.push({
    name: m[1],
    angle: m[2].trim(),
    status: m[3].trim(),
    summary: m[4].trim(),
    lane: lanes[li].title,
    laneId: lanes[li].id,
    source: sources[li] ?? "user-supplied or public/open data",
  })
}

const seen = new Set()
const queue = []
const skipped = []
for (const idea of ideas) {
  if (seen.has(idea.name)) { skipped.push([idea.name, "dup-in-catalog"]); continue }
  seen.add(idea.name)
  if (onDisk.has(idea.name)) { skipped.push([idea.name, "on-disk"]); continue }
  if (gapNames.has(idea.name)) { skipped.push([idea.name, "gap-batch"]); continue }
  queue.push(idea)
}

const picked = queue.slice(0, 1000)
writeFileSync(resolve(root, "data/mcp-1000-queue.json"), JSON.stringify(picked, null, 1))

const lines = [
  "# 1000-server build queue (from the 1200 catalog)",
  "",
  `Generated: ${new Date().toISOString().slice(0, 10)}`,
  "",
  `- Catalog ideas parsed: ${ideas.length}`,
  `- Skipped (on disk or already published): ${skipped.length}`,
  `- Queued to build: ${picked.length}`,
  "- Each server: 25 tools, real local JSON analysis, no paid API, MIT.",
  "- Desk check only: catalog was checked vs local catalogs on 2026-11-13; publish step bumps version on npm name conflict.",
  "",
  "| # | Server | Lane | Angle | Summary |",
  "|---|---|---|---|---|",
]
picked.forEach((idea, i) => {
  lines.push(`| ${i + 1} | \`${idea.name}\` | ${idea.lane} | ${idea.angle} | ${idea.summary} |`)
})
lines.push("", "## Skipped (not queued)", "")
for (const [name, reason] of skipped) lines.push(`- \`${name}\` — ${reason}`)
lines.push("")
writeFileSync(resolve(root, "reports/mcp-1000-build-queue.md"), lines.join("\n"))
console.log(`parsed=${ideas.length} skipped=${skipped.length} queued=${picked.length}`)

import { readFileSync, writeFileSync } from "node:fs"

const catalog = JSON.parse(readFileSync("data/mcp-1200-catalog.json", "utf8"))
const sleep = (ms) => new Promise((done) => setTimeout(done, ms))

async function checkName(name, tries = 3) {
  for (let attempt = 1; attempt <= tries; attempt++) {
    try {
      const response = await fetch(`https://registry.npmjs.org/${encodeURIComponent(name)}`, {
        method: "HEAD",
        headers: { "user-agent": "mcp-catalog-check" },
        signal: AbortSignal.timeout(15000),
      })
      if (response.status === 429 || response.status >= 500) {
        await sleep(800 * attempt)
        continue
      }
      if (response.status === 200) return "taken"
      if (response.status === 404) return "available"
      return `unknown_${response.status}`
    } catch (error) {
      if (attempt === tries) return `error_${String(error.message ?? error).slice(0, 40)}`
      await sleep(500 * attempt)
    }
  }
  return "rate_limited"
}

const results = []
let cursor = 0
async function worker() {
  while (cursor < catalog.records.length) {
    const row = catalog.records[cursor++]
    await sleep(60)
    const status = await checkName(row.id)
    results.push({ id: row.id, lane: row.lane, status })
  }
}
await Promise.all(Array.from({ length: 10 }, worker))

const counts = {}
for (const row of results) counts[row.status] = (counts[row.status] ?? 0) + 1
const taken = results.filter((row) => row.status === "taken")
const unknown = results.filter((row) => row.status !== "available" && row.status !== "taken")

writeFileSync(
  "reports/mcp-1200-npm-check.json",
  JSON.stringify({ checkedAt: "2026-11-13", total: results.length, counts, taken, unknown, results }, null, 2),
)

const lines = [
  "# npm name check — 1,200 MCP ideas",
  "",
  "Checked: 2026-11-13",
  "",
  "Exact package-name check against the public npm registry. This does not prove the MCP idea is unbuilt; it only checks whether the package name is already registered.",
  "",
  "| Result | Count |",
  "|---|---:|",
  ...Object.entries(counts).map(([status, count]) => `| ${status} | ${count} |`),
  "",
  "## Taken names",
  "",
  ...(taken.length ? taken.map((row) => `- \`${row.id}\` (${row.lane})`) : ["None."]),
  "",
  "## Unknown / errors",
  "",
  ...(unknown.length ? unknown.map((row) => `- \`${row.id}\` — ${row.status}`) : ["None."]),
  "",
]
writeFileSync("reports/mcp-1200-npm-check.md", lines.join("\n"))

console.log(JSON.stringify({ checkedAt: "2026-11-13", total: results.length, counts, taken: taken.length, unknown: unknown.length }, null, 2))

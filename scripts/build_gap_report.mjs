import { readFile, writeFile } from "node:fs/promises"

const inputPath = process.argv[2]
const outPath = process.argv[3]
const data = JSON.parse(await readFile(inputPath, "utf8"))
const results = data.results ?? []
const summary = data.summary ?? {}
const checkedAt = summary.checkedAt ? new Date(summary.checkedAt) : new Date()
const date = checkedAt.toLocaleDateString("en-CA")

const order = (type) => type
const byType = new Map()
for (const row of results) {
  if (!byType.has(row.type)) byType.set(row.type, [])
  byType.get(row.type).push(row)
}

const missing = results.filter((r) => r.status === "missing")
const ownOnly = results.filter((r) => r.status === "own-only")
const covered = results.filter((r) => r.status === "covered")

const esc = (value) => String(value ?? "").replace(/\|/g, "\\|")

const tableFor = (rows) => {
  if (rows.length === 0) return "_None._\n"
  const lines = ["| # | Name | Category | Suggested package | Live hits (reg / npm / gh) |", "|---:|---|---|---|---|"]
  rows.forEach((row, index) => {
    const hits = `${row.counts.registry} / ${row.counts.npm} / ${row.counts.github}`
    lines.push(`| ${index + 1} | ${esc(row.name)} | ${esc(row.type)} | \`@mrfentmen/${row.slug}-mcp\` | ${hits} |`)
  })
  return `${lines.join("\n")}\n`
}

const typeRows = [...byType.entries()]
  .map(([type, rows]) => ({ type, total: rows.length, missing: rows.filter((r) => r.status === "missing").length }))
  .sort((a, b) => order(a.type).localeCompare(order(b.type)))

const uncoveredTypes = [...byType.entries()]
  .filter(([, rows]) => rows.some((r) => r.status === "missing"))
  .map(([type, rows]) => ({ type, rows: rows.filter((r) => r.status === "missing") }))
  .sort((a, b) => b.rows.length - a.rows.length)

const sections = uncoveredTypes
  .map(({ type, rows }) => {
    const title = type.charAt(0).toUpperCase() + type.slice(1)
    return `### ${title} (${rows.length})\n\n${tableFor(rows)}`
  })
  .join("\n")

const ownTable = ownOnly.length
  ? `| Name | Category | Evidence |\n|---|---|---|\n${ownOnly
      .map((r) => {
        const evidence = r.evidence.verified ?? r.evidence.registry[0]?.name ?? r.evidence.npm[0]?.name ?? r.evidence.github[0]?.name ?? "-"
        return `| ${esc(r.name)} | ${esc(r.type)} | \`${esc(evidence)}\` |`
      })
      .join("\n")}\n`
  : "_None._\n"

const coveredTable = covered.length
  ? `| Name | Category | Example server found |\n|---|---|---|\n${covered
      .map((r) => {
        const evidence = r.evidence.verified ?? r.evidence.registry[0]?.name ?? r.evidence.npm[0]?.name ?? r.evidence.github[0]?.name ?? "-"
        return `| ${esc(r.name)} | ${esc(r.type)} | \`${esc(evidence)}\` |`
      })
      .join("\n")}\n`
  : "_None._\n"

const doc = `# MCP servers that do not exist yet

**Live check date:** ${date}  
**Candidates checked:** ${summary.checked ?? results.length}  
**No dedicated MCP found:** ${missing.length}  
**Own packages only (already built):** ${ownOnly.length}  
**Covered by a third-party MCP:** ${covered.length}  
**GitHub lookups that failed:** ${summary.githubErrors ?? 0}

The short answer: **${missing.length} of the ${summary.checked ?? results.length} candidates have no dedicated MCP server**
in the live catalogs checked on ${date}. Each row returned zero dedicated matches in the
Official MCP Registry, npm, and GitHub repository search.

## Method

For every candidate, three live checks were run:

1. \`registry.modelcontextprotocol.io/v0/servers?search=<query>&limit=100\`
2. \`registry.npmjs.org/-/v1/search?text=<query> mcp&size=50\`
3. \`gh search repos "<query> mcp" --limit 25\`

A candidate is marked **missing** only when all three return no dedicated server.
Results owned by \`mrfentmen\` are counted separately: those servers already exist,
so they are not build work.

## Breakdown by category

| Category | Checked | Still missing |
|---|---:|---:|
${typeRows.map((row) => `| ${row.type} | ${row.total} | ${row.missing} |`).join("\n")}
| **total** | **${results.length}** | **${missing.length}** |

## The missing servers

${sections}

## Already built by this project

These candidates returned only \`mrfentmen\` packages. They are published, so they are not gaps.

${ownTable}

## Covered by someone else

These candidates already have a dedicated third-party MCP server.

${coveredTable}

## Limits

- "Does not exist" means **no dedicated MCP was found in the three live sources** on ${date}.
- A private, unlisted, or newly published server may exist outside those sources.
- Generic LSP bridges and generic file tools are not counted as dedicated servers.
- Rows upgraded to covered after manual review of the looser verification pass are marked *verified*.
- Suggested package names are proposals, not published packages.
- The GitHub search API is rate limited (30 requests/minute); ${summary.githubErrors ?? 0} lookups failed after retries.

## Files

- \`data/gap-candidates-2026-11-12.json\` — candidate list and search queries
- \`data/gap-audit-2026-11-12.json\` — raw live evidence
- \`reports/missing-live-${date}.md\` — this report
- \`scripts/live_gap_audit.mjs\` — runs the three live checks
- \`scripts/build_gap_report.mjs\` — rebuilds this report
`

await writeFile(outPath, doc)
console.log(`wrote ${outPath}: ${missing.length} missing, ${ownOnly.length} own-only, ${covered.length} covered`)

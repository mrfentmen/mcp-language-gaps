import { execFile } from "node:child_process"
import { mkdir, readFile, writeFile } from "node:fs/promises"
import { resolve } from "node:path"
import { promisify } from "node:util"

const exec = promisify(execFile)
const ROOT = resolve("vendor/awesome-servers/mcp/servers")
const batches = []
for (let i = 1; i <= 26; i++) {
  const mod = await import(`./language-batch${i}.mjs`)
  const list = Object.values(mod).find(Array.isArray)
  if (!list) throw new Error(`batch ${i} has no config array`)
  batches.push(list)
}
const final = await import("./language-batches27-30.mjs")
for (const name of ["batch27", "batch28", "batch29", "batch30"]) batches.push(final[name])
const next = await import("./language-batches31-40.mjs")
for (const name of ["batch31", "batch32", "batch33", "batch34", "batch35", "batch36", "batch37", "batch38", "batch39", "batch40"]) batches.push(next[name])
const last = await import("./language-batches41-62.mjs")
for (const name of Object.keys(last)) batches.push(last[name])
const configs = batches.flat()
if (configs.length !== 615) throw new Error(`expected 615 configs, got ${configs.length}`)

const rows = []
let cursor = 0
async function worker() {
  while (cursor < configs.length) {
    const config = configs[cursor++]
    const dir = `${config.slug}-mcp`
    let raw
    try {
      raw = await readFile(resolve(ROOT, dir, "package.json"), "utf8")
    } catch {
      raw = (await exec("git", ["-C", "vendor/awesome-servers", "show", `HEAD:mcp/servers/${dir}/package.json`])).stdout
    }
    const pkg = JSON.parse(raw)
    let version = ""
    try {
      version = (await exec("npm", ["view", "--prefer-online", `${pkg.name}@1.0.0`, "version"], { timeout: 30000 })).stdout.trim()
    } catch {
      version = ""
    }
    rows.push({ dir, name: pkg.name, version })
  }
}
await Promise.all(Array.from({ length: 20 }, worker))
rows.sort((a, b) => a.name.localeCompare(b.name))

const names = new Set(rows.map((row) => row.name))
if (names.size !== rows.length) throw new Error(`duplicate package names: ${rows.length - names.size}`)
const published = rows.filter((row) => row.version === "1.0.0")
const missing = rows.filter((row) => row.version !== "1.0.0")
const lines = [
  "# npm Audit — 615 Servers",
  "",
  `- Total GitHub server folders: **${rows.length}**`,
  `- Published on npm at \`1.0.0\`: **${published.length}**`,
  `- Missing from npm: **${missing.length}**`,
  "",
  "| # | Package | Server folder | npm |",
  "|---:|---|---|---|",
  ...rows.map((row, index) => `| ${index + 1} | \`${row.name}\` | \`${row.dir}\` | ${row.version === "1.0.0" ? "`1.0.0`" : "**MISSING**"} |`),
  "",
]
if (missing.length) {
  lines.push("## Missing", "", ...missing.map((row) => `- \`${row.name}\` (\`${row.dir}\`)`), "")
}
await mkdir("reports", { recursive: true })
await writeFile("reports/npm-audit-615.md", lines.join("\n"))
console.log(`total=${rows.length} published=${published.length} missing=${missing.length}`)
for (const row of missing) console.log(`MISSING ${row.name} ${row.dir}`)
if (missing.length) process.exit(1)

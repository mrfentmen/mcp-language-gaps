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
const configs = batches.flat()
if (configs.length !== 300) throw new Error(`expected 300 configs, got ${configs.length}`)

const rows = []
let next = 0
async function worker() {
  while (next < configs.length) {
    const config = configs[next++]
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

const published = rows.filter((row) => row.version === "1.0.0")
const missing = rows.filter((row) => row.version !== "1.0.0")
const lines = [
  "# npm Audit — 300 Servers",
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
await writeFile("reports/npm-audit-300.md", lines.join("\n"))
console.log(`total=${rows.length} published=${published.length} missing=${missing.length}`)
for (const row of missing) console.log(`MISSING ${row.name} ${row.dir}`)
if (missing.length) process.exit(1)

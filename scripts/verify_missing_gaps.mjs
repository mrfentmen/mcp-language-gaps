import { execFile } from "node:child_process"
import { promisify } from "node:util"
import { readFile, writeFile } from "node:fs/promises"

const exec = promisify(execFile)
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms))
const norm = (value) => String(value ?? "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim()

async function getJson(url, tries = 3) {
  for (let attempt = 0; attempt < tries; attempt += 1) {
    try {
      const res = await fetch(url, { headers: { "user-agent": "mcp-gap-verify/1.0", "cache-control": "no-cache" } })
      if (res.status === 429 || res.status >= 500) { await sleep(1200 * (attempt + 1)); continue }
      if (!res.ok) return null
      return await res.json()
    } catch { await sleep(900 * (attempt + 1)) }
  }
  return null
}

async function ghSearch(query) {
  for (let attempt = 0; attempt < 5; attempt += 1) {
    try {
      const { stdout } = await exec("gh", ["search", "repos", query, "--limit", "20", "--json", "fullName,description"], { maxBuffer: 4 * 1024 * 1024 })
      return JSON.parse(stdout || "[]")
    } catch (error) {
      if (attempt === 4) return []
      await sleep(/rate limit|429|403/i.test(String(error)) ? 20000 * (attempt + 1) : 6000)
    }
  }
  return []
}

const inputPath = process.argv[2]
const outPath = process.argv[3]
const data = JSON.parse(await readFile(inputPath, "utf8"))
const missing = data.results.filter((row) => row.status === "missing")

const findings = []
let last = 0

for (const row of missing) {
  const core = norm(row.slug).split(" ")[0]
  const coreWords = new Set([core])
  const registry = await getJson(`https://registry.modelcontextprotocol.io/v0/servers?search=${encodeURIComponent(row.name)}&limit=100`)
  const npm = await getJson(`https://registry.npmjs.org/-/v1/search?text=${encodeURIComponent(`${core} mcp`)}&size=40`)

  const wait = 3200 - (Date.now() - last)
  if (wait > 0) await sleep(wait)
  last = Date.now()
  const github = await ghSearch(`${core} mcp`)

  const hits = []
  const consider = (source, name, description) => {
    const hay = norm(name)
    const words = new Set(hay.split(" "))
    const nameHit = hay.includes(core) || (core.length <= 2 && words.has(core))
    if (!nameHit) return
    if (source === "npm" && !norm(`${name} ${description}`).includes("mcp")) return
    hits.push({ source, name, description: String(description ?? "").slice(0, 100) })
  }

  for (const entry of registry?.servers ?? []) {
    const server = entry.server ?? entry
    consider("registry", server.name ?? "", server.description ?? "")
  }
  for (const entry of npm?.objects ?? []) consider("npm", entry.package?.name ?? "", entry.package?.description ?? "")
  for (const repo of github) consider("github", repo.fullName ?? "", repo.description ?? "")

  const seen = new Set()
  const unique = hits.filter((hit) => {
    const key = hit.name
    if (seen.has(key)) return false
    seen.add(key)
    return true
  })

  findings.push({ name: row.name, core, type: row.type, status: row.status, hits: unique.slice(0, 4) })
  console.log(`${unique.length ? "CHECK" : "clean"}  ${row.name}  [core=${coreWords.values().next().value}]`)
  for (const hit of unique.slice(0, 4)) console.log(`        ${hit.source} | ${hit.name} | ${hit.description}`)
}

await writeFile(outPath, JSON.stringify(findings, null, 2))
console.log(`\n${findings.filter((f) => f.hits.length > 0).length} of ${findings.length} missing rows have possible matches to review`)

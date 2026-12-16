import { execFile } from "node:child_process"
import { promisify } from "node:util"
import { readFile, writeFile } from "node:fs/promises"

const exec = promisify(execFile)
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

const norm = (value) => String(value ?? "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim()
const hasOwn = (text) => norm(text).includes("mrfentmen")

async function getJson(url, tries = 3) {
  for (let attempt = 0; attempt < tries; attempt += 1) {
    try {
      const res = await fetch(url, { headers: { "user-agent": "mcp-gap-audit/1.0", "cache-control": "no-cache" } })
      if (res.status === 429 || res.status >= 500) {
        await sleep(1200 * (attempt + 1))
        continue
      }
      if (!res.ok) return null
      return await res.json()
    } catch {
      await sleep(900 * (attempt + 1))
    }
  }
  return null
}

function tokensFor(candidate) {
  const raw = [candidate.slug, candidate.name, ...(candidate.aliases ?? [])]
  const out = new Set()
  for (const item of raw) {
    const token = norm(item)
    if (token) out.add(token)
  }
  return [...out]
}

function matches(text, tokens) {
  const hay = norm(text)
  if (!hay) return false
  const words = new Set(hay.split(" "))
  return tokens.some((token) => {
    if (!token) return false
    if (token.length <= 2) return words.has(token)
    return hay.includes(token)
  })
}

async function checkRegistry(candidate, tokens) {
  const data = await getJson(`https://registry.modelcontextprotocol.io/v0/servers?search=${encodeURIComponent(candidate.query)}&limit=100`)
  const servers = data?.servers ?? []
  const seen = new Set()
  const hits = []
  for (const entry of servers) {
    const server = entry.server ?? entry
    const blob = `${server.name ?? ""} ${server.description ?? ""}`
    if (!matches(blob, tokens)) continue
    const name = server.name ?? "?"
    if (seen.has(name)) continue
    seen.add(name)
    hits.push({ name, description: (server.description ?? "").slice(0, 160), own: hasOwn(blob) })
  }
  return hits
}

async function checkNpm(candidate, tokens) {
  const data = await getJson(`https://registry.npmjs.org/-/v1/search?text=${encodeURIComponent(`${candidate.query} mcp`)}&size=50`)
  const objects = data?.objects ?? []
  const seen = new Set()
  const hits = []
  for (const entry of objects) {
    const pkg = entry.package ?? {}
    const blob = `${pkg.name ?? ""} ${pkg.description ?? ""} ${(pkg.keywords ?? []).join(" ")}`
    if (!matches(blob, tokens)) continue
    if (!norm(blob).includes("mcp") && !norm(blob).includes("model context protocol")) continue
    const name = pkg.name ?? "?"
    if (seen.has(name)) continue
    seen.add(name)
    hits.push({ name, description: (pkg.description ?? "").slice(0, 160), own: hasOwn(blob) })
  }
  return hits
}

async function checkGithub(candidate, tokens) {
  let lastError = null
  for (let attempt = 0; attempt < 6; attempt += 1) {
    try {
      const { stdout } = await exec(
        "gh",
        ["search", "repos", `${candidate.query} mcp`, "--limit", "25", "--json", "fullName,description,url"],
        { maxBuffer: 4 * 1024 * 1024 },
      )
      const items = JSON.parse(stdout || "[]")
      const seen = new Set()
      const hits = []
      for (const repo of items) {
        const blob = `${repo.fullName ?? ""} ${repo.description ?? ""}`
        if (!matches(blob, tokens)) continue
        const name = repo.fullName ?? "?"
        if (seen.has(name)) continue
        seen.add(name)
        hits.push({ name, description: (repo.description ?? "").slice(0, 160), own: hasOwn(blob) })
      }
      return hits
    } catch (error) {
      lastError = error
      const message = String(error)
      const wait = /rate limit|secondary rate|429|403/i.test(message) ? 15000 * (attempt + 1) : 6000
      await sleep(wait)
    }
  }
  return [{ name: "gh-error", description: String(lastError).slice(0, 160), own: false, error: true }]
}

function summarise(candidate, registry, npm, github) {
  const real = (hits) => hits.filter((hit) => !hit.error)
  const own = real(registry).filter((h) => h.own).length + real(npm).filter((h) => h.own).length + real(github).filter((h) => h.own).length
  const third = real(registry).filter((h) => !h.own).length + real(npm).filter((h) => !h.own).length + real(github).filter((h) => !h.own).length
  let status = "missing"
  if (third > 0) status = "covered"
  else if (own > 0) status = "own-only"
  return {
    name: candidate.name,
    type: candidate.type,
    query: candidate.query,
    slug: candidate.slug,
    status,
    counts: { registry: real(registry).length, npm: real(npm).length, github: real(github).length, own, thirdParty: third },
    evidence: {
      registry: real(registry).slice(0, 5),
      npm: real(npm).slice(0, 5),
      github: real(github).slice(0, 5),
    },
    githubError: github.some((hit) => hit.error),
  }
}

async function audit(candidates, { skipGithub = false, label = "" } = {}) {
  const results = []
  let index = 0
  const githubQueue = []
  let lastGithub = 0

  async function runOne(candidate, position) {
    const tokens = tokensFor(candidate)
    const [registry, npm] = await Promise.all([checkRegistry(candidate, tokens), checkNpm(candidate, tokens)])
    let github = []
    if (!skipGithub) {
      githubQueue.push({ candidate, tokens, position })
    }
    return { candidate, position, registry, npm, github }
  }

  const pending = []
  const workers = Array.from({ length: 5 }, async () => {
    while (index < candidates.length) {
      const position = index
      const candidate = candidates[index]
      index += 1
      const partial = await runOne(candidate, position)
      pending[position] = partial
      if ((position + 1) % 20 === 0) console.log(`${label}${position + 1}/${candidates.length}`)
    }
  })
  await Promise.all(workers)

  // GitHub search is rate limited to 30 requests/minute, so run it serially.
  if (!skipGithub) {
    const queue = pending.map((entry) => entry).filter(Boolean)
    for (let i = 0; i < queue.length; i += 1) {
      const wait = 3200 - (Date.now() - lastGithub)
      if (wait > 0) await sleep(wait)
      lastGithub = Date.now()
      queue[i].github = await checkGithub(queue[i].candidate, queue[i].tokens)
      if ((i + 1) % 20 === 0) console.log(`${label}github ${i + 1}/${queue.length}`)
    }
  }

  for (const entry of pending.filter(Boolean).sort((a, b) => a.position - b.position)) {
    results.push(summarise(entry.candidate, entry.registry, entry.npm, entry.github))
  }
  return results
}

function summariseAll(results) {
  return {
    checked: results.length,
    missing: results.filter((r) => r.status === "missing").length,
    ownOnly: results.filter((r) => r.status === "own-only").length,
    covered: results.filter((r) => r.status === "covered").length,
    githubErrors: results.filter((r) => r.githubError && r.status !== "covered").length,
    checkedAt: new Date().toISOString(),
  }
}

const candidatePath = process.argv[2]
const outPath = process.argv[3]
const candidates = JSON.parse(await readFile(candidatePath, "utf8"))
const recheckFrom = process.env.RECHECK_FROM

if (process.env.GITHUB_ONLY_FROM) {
  const previous = JSON.parse(await readFile(process.env.GITHUB_ONLY_FROM, "utf8"))
  const rows = previous.results.filter((row) => row.status !== "covered" && row.githubError)
  console.log(`github-only repair for ${rows.length} rows`)
  let last = 0
  for (const row of rows) {
    const wait = 9000 - (Date.now() - last)
    if (wait > 0) await sleep(wait)
    last = Date.now()
    const hits = await checkGithub(row, tokensFor(row))
    const failure = hits.find((hit) => hit.error)
    if (failure) {
      console.log(`still failing: ${row.name} -> ${failure.description}`)
      continue
    }
    const own = hits.filter((hit) => hit.own).length
    const third = hits.filter((hit) => !hit.own).length
    row.counts.github = hits.length
    row.counts.own += own
    row.counts.thirdParty += third
    row.evidence.github = hits.slice(0, 5)
    row.githubError = false
    row.status = row.counts.thirdParty > 0 ? "covered" : row.counts.own > 0 ? "own-only" : "missing"
    console.log(`fixed: ${row.name} -> ${row.status} (gh ${hits.length})`)
  }
  const summary = summariseAll(previous.results)
  await writeFile(outPath, JSON.stringify({ summary, results: previous.results }, null, 2))
  console.log(JSON.stringify(summary))
} else if (recheckFrom) {
  const previous = JSON.parse(await readFile(recheckFrom, "utf8"))
  const bySlug = new Map(candidates.map((entry) => [entry.slug, entry]))
  const targets = previous.results.filter((row) => row.status !== "covered").map((row) => bySlug.get(row.slug)).filter(Boolean)
  console.log(`rechecking ${targets.length} non-covered candidates`)
  const fresh = await audit(targets, {})
  const freshBySlug = new Map(fresh.map((row) => [row.slug, row]))
  const results = previous.results.map((row) => freshBySlug.get(row.slug) ?? row)
  const summary = summariseAll(results)
  await writeFile(outPath, JSON.stringify({ summary, results }, null, 2))
  console.log(JSON.stringify(summary))
} else {
  const results = await audit(candidates, { skipGithub: process.env.SKIP_GITHUB === "1" })
  const summary = summariseAll(results)
  await writeFile(outPath, JSON.stringify({ summary, results }, null, 2))
  console.log(JSON.stringify(summary))
}

import { execFileSync } from "node:child_process"
import { readFileSync } from "node:fs"
import { dirname, resolve } from "node:path"
import { fileURLToPath } from "node:url"
import { generateServers } from "./build_collection_batch.mjs"

const here = dirname(fileURLToPath(import.meta.url))
const root = resolve(here, "..")
const repo = resolve(root, "vendor/awesome-servers")
const catalog = JSON.parse(readFileSync(resolve(root, "data/mcp-1200-catalog.json"), "utf8"))
const lanes = ["snow", "summer", "rain", "flood", "wildfire"]
const angles = ["index", "sim"]

function show(path) {
  return execFileSync("git", ["-C", repo, "show", `HEAD:${path}`], { encoding: "utf8" })
}

function variant(check, angle) {
  const configText = show(`mcp/servers/${check.id}/src/config.ts`)
  const config = JSON.parse(configText.slice(configText.indexOf("= ") + 2).trim())
  const pkg = JSON.parse(show(`mcp/servers/${check.id}/package.json`))
  const cleanTitle = config.title.replace(/\s+Audit$/, "")
  const prefix = `${config.prefix}_${angle}`
  const label = angle === "index" ? "Archive" : "Simulator"
  const verb = angle === "index" ? "Archive" : "Simulate"
  const noun = angle === "index" ? "archive" : "simulation"
  return {
    config: {
      ...config,
      name: check.id.replace(/-check-mcp$/, `-${angle}-mcp`),
      title: `${cleanTitle} ${label}`,
      description: `${verb} ${cleanTitle.toLowerCase()} by category, cost, coverage and dependency gaps. Real local JSON analysis, 25 MCP tools, no paywall.`,
      prefix,
      entity: `${config.entity} ${noun}`,
      sample: config.sample.map((item) => ({
        ...item,
        id: item.id.replace(config.prefix, prefix),
      })),
    },
    keywords: [
      ...pkg.keywords.filter((word) => !["mcp", "model-context-protocol", "audit"].includes(word)),
      noun,
    ],
  }
}

const checks = catalog.records.filter((record) => lanes.includes(record.lane) && record.id.endsWith("-check-mcp"))
const servers = []
for (const check of checks) {
  for (const angle of angles) servers.push(variant(check, angle))
}

if (servers.length !== 50) throw new Error(`expected 50 servers, got ${servers.length}`)
generateServers(servers)

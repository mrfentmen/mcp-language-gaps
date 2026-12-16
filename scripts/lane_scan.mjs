import { existsSync } from "node:fs"
import { mkdir, writeFile } from "node:fs/promises"
import { resolve } from "node:path"

const candidates = [
  { lane: "maritime", id: "nmea0183", q: "nmea 0183", tokens: ["nmea"], note: "GPS and marine instrument sentences" },
  { lane: "maritime", id: "nmea2000", q: "nmea 2000", tokens: ["nmea"], note: "CAN marine device network" },
  { lane: "maritime", id: "ais", q: "ais vessel tracking", tokens: ["ais"], note: "AIS vessel messages" },
  { lane: "maritime", id: "s57", q: "s-57 enc chart", tokens: ["s-57", "s57"], note: "electronic navigational charts" },
  { lane: "maritime", id: "s101", q: "s-101 enc", tokens: ["s-101", "s101"], note: "next-generation ENC" },
  { lane: "maritime", id: "gmdss", q: "gmdss", tokens: ["gmdss"], note: "distress and safety messages" },
  { lane: "maritime", id: "navtex", q: "navtex", tokens: ["navtex"], note: "navigational telex" },
  { lane: "maritime", id: "port-call", q: "port call", tokens: ["port call"], note: "berth and port call messages" },
  { lane: "maritime", id: "imo-fal", q: "imo fal", tokens: ["fal"], note: "ship clearance forms" },
  { lane: "maritime", id: "vessel-registry", q: "vessel registry", tokens: ["vessel"], note: "ship identity records" },
  { lane: "maritime", id: "equasis", q: "equasis", tokens: ["equasis"], note: "ship safety database" },
  { lane: "maritime", id: "port-state-control", q: "port state control", tokens: ["port state"], note: "PSC inspection records" },

  { lane: "telecom", id: "ss7", q: "ss7", tokens: ["ss7"], note: "signalling system 7" },
  { lane: "telecom", id: "isup", q: "isup", tokens: ["isup"], note: "ISDN user part" },
  { lane: "telecom", id: "diameter", q: "diameter protocol", tokens: ["diameter"], note: "diameter signalling" },
  { lane: "telecom", id: "sdp", q: "sdp session description", tokens: ["sdp"], note: "session description protocol" },
  { lane: "telecom", id: "rtp", q: "rtp realtime transport", tokens: ["rtp"], note: "realtime transport protocol" },
  { lane: "telecom", id: "gtp", q: "gtp gprs", tokens: ["gtp"], note: "GPRS tunnelling protocol" },
  { lane: "telecom", id: "ngap", q: "ngap 5g", tokens: ["ngap"], note: "5G NG application protocol" },
  { lane: "telecom", id: "tmforum", q: "tm forum open api", tokens: ["tmf", "tm forum"], note: "telecom management APIs" },
  { lane: "telecom", id: "mnp", q: "mobile number portability", tokens: ["portability"], note: "number portability" },
  { lane: "telecom", id: "cdr", q: "call detail record", tokens: ["cdr"], note: "call detail records" },

  { lane: "rail", id: "railml", q: "railml", tokens: ["railml"], note: "rail data exchange" },
  { lane: "rail", id: "gtfs", q: "gtfs", tokens: ["gtfs"], note: "transit feeds" },
  { lane: "rail", id: "gtfs-rt", q: "gtfs realtime", tokens: ["gtfs"], note: "realtime transit feeds" },
  { lane: "rail", id: "siri", q: "siri transit", tokens: ["siri"], note: "realtime transit messages" },
  { lane: "rail", id: "taf-tsi", q: "taf tsi", tokens: ["taf", "tsi"], note: "rail freight telematics" },
  { lane: "rail", id: "ertms", q: "ertms", tokens: ["ertms"], note: "European rail traffic management" },
  { lane: "rail", id: "etcs", q: "etcs", tokens: ["etcs"], note: "European train control" },
  { lane: "rail", id: "rail-freight", q: "rail freight", tokens: ["rail freight"], note: "freight operations" },
  { lane: "rail", id: "timetable", q: "rail timetable", tokens: ["timetable"], note: "passenger timetables" },
  { lane: "rail", id: "station-board", q: "station departure board", tokens: ["station board"], note: "live station boards" },

  { lane: "industrial", id: "modbus", q: "modbus", tokens: ["modbus"], note: "Modbus PLC protocol" },
  { lane: "industrial", id: "bacnet", q: "bacnet", tokens: ["bacnet"], note: "building automation" },
  { lane: "industrial", id: "knx", q: "knx", tokens: ["knx"], note: "building bus" },
  { lane: "industrial", id: "opcua", q: "opc ua", tokens: ["opc"], note: "OPC UA industrial data" },
  { lane: "industrial", id: "ethercat", q: "ethercat", tokens: ["ethercat"], note: "EtherCAT network" },
  { lane: "industrial", id: "canopen", q: "canopen", tokens: ["canopen"], note: "CANopen devices" },
  { lane: "industrial", id: "profinet", q: "profinet", tokens: ["profinet"], note: "PROFINET network" },
  { lane: "industrial", id: "hart", q: "hart protocol", tokens: ["hart"], note: "HART instruments" },
  { lane: "industrial", id: "fieldbus", q: "foundation fieldbus", tokens: ["fieldbus"], note: "Foundation Fieldbus" },
  { lane: "industrial", id: "devicenet", q: "devicenet", tokens: ["devicenet"], note: "DeviceNet network" },
]

const sleep = (ms) => new Promise((done) => setTimeout(done, ms))
const escape = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
const boundary = (tokens) => new RegExp(`(^|[^a-z0-9])(?:${tokens.map(escape).join("|")})([^a-z0-9]|$)`, "i")
const parserWord = /(pars|read|decod|encod|convert|load|validat|serializ|tokeniz|format)/i
const serversDir = resolve("vendor", "awesome-servers", "mcp", "servers")

async function getJson(url, tries = 4) {
  for (let attempt = 1; attempt <= tries; attempt++) {
    try {
      const response = await fetch(url, { headers: { "user-agent": "mcp-lane-scan" }, signal: AbortSignal.timeout(20000) })
      if (response.status === 429 || response.status === 503) {
        await sleep(1500 * attempt)
        continue
      }
      if (!response.ok) throw new Error(`HTTP ${response.status}`)
      return await response.json()
    } catch (error) {
      if (attempt === tries) return { error: String(error.message ?? error) }
      await sleep(900 * attempt)
    }
  }
  return { error: "rate limited" }
}

const results = []
let cursor = 0
async function worker() {
  while (cursor < candidates.length) {
    const candidate = candidates[cursor++]
    await sleep(120)
    const tokenMatch = boundary(candidate.tokens)

    const search = await getJson(`https://registry.npmjs.org/-/v1/search?text=${encodeURIComponent(candidate.q)}&size=40`)
    const packages = (search.objects ?? []).map((object) => object.package ?? {})
    const npmMatches = packages.filter((pkg) => tokenMatch.test(pkg.name ?? ""))
    const npmParsers = npmMatches.filter((pkg) => parserWord.test(`${pkg.name} ${pkg.description ?? ""}`))
    const npmMcp = packages.filter((pkg) => tokenMatch.test(`${pkg.name ?? ""} ${pkg.description ?? ""}`) && /\bmcp\b/i.test(`${pkg.name ?? ""} ${pkg.description ?? ""}`))

    const probes = []
    for (const name of [candidate.tokens[0], `${candidate.tokens[0]}-parser`, `parse-${candidate.tokens[0]}`]) {
      const response = await fetch(`https://registry.npmjs.org/${encodeURIComponent(name)}`, {
        method: "HEAD",
        signal: AbortSignal.timeout(10000),
      }).catch(() => null)
      if (response?.status === 200) probes.push(name)
      await sleep(40)
    }

    const registry = await getJson(`https://registry.modelcontextprotocol.io/v0/servers?search=${encodeURIComponent(candidate.q)}&limit=50`)
    const servers = (registry.servers ?? []).map((entry) => entry.server ?? entry)
    const mcpNames = [...new Set(servers.map((server) => server.name ?? "").filter((name) => tokenMatch.test(name)))]

    results.push({
      ...candidate,
      npmMatches: npmMatches.length,
      npmParsers: npmParsers.slice(0, 5).map((pkg) => pkg.name),
      npmMcp: [...new Set(npmMcp.slice(0, 5).map((pkg) => pkg.name))],
      npmTop: packages.slice(0, 3).map((pkg) => pkg.name),
      probes: [...new Set(probes)],
      mcpNames: mcpNames.slice(0, 5),
      ownRepo: existsSync(resolve(serversDir, `${candidate.id}-mcp`)),
      npmError: search.error ?? null,
      mcpError: registry.error ?? null,
    })
  }
}
await Promise.all(Array.from({ length: 4 }, worker))
results.sort((a, b) => a.lane.localeCompare(b.lane) || a.id.localeCompare(b.id))

const empty = results.filter((row) => row.mcpNames.length === 0 && row.npmMcp.length === 0 && !row.ownRepo)
const summary = {}
for (const row of results) {
  const item = summary[row.lane] ?? { candidates: 0, empty: 0, errors: 0 }
  item.candidates += 1
  if (empty.includes(row)) item.empty += 1
  if (row.npmError || row.mcpError) item.errors += 1
  summary[row.lane] = item
}

await mkdir("reports", { recursive: true })
await writeFile("reports/lane-scan-2026-11-13.json", JSON.stringify({ scannedAt: "2026-11-13", summary, results }, null, 2))

const lines = [
  "# Empty MCP lanes — maritime, telecom, rail, industrial",
  "",
  "Scanned: 2026-11-13",
  "Source: MCP Registry, npm search, exact npm probes, own repo tree.",
  "",
  "## Summary",
  "",
  "| Lane | Candidates | No MCP found | Errors |",
  "|---|---:|---:|---:|",
  ...Object.entries(summary).map(([lane, item]) => `| ${lane} | ${item.candidates} | ${item.empty} | ${item.errors} |`),
  "",
  "## Candidate results",
  "",
  "| Lane | Candidate | npm parsers | npm MCP | Registry MCP | Probes |",
  "|---|---|---:|---:|---:|---|",
  ...results.map((row) => `| ${row.lane} | ${row.id} | ${row.npmParsers.length} | ${row.npmMcp.length} | ${row.mcpNames.length} | ${row.probes.join(", ") || "none"} |`),
  "",
  "## Empty candidates",
  "",
  ...empty.map((row) => `- **${row.lane} / ${row.id}** — ${row.note} (${row.q})`),
  "",
]
await writeFile("reports/lane-scan-2026-11-13.md", lines.join("\n"))

console.log("lane".padEnd(12), "candidate".padEnd(20), "npmParsers".padStart(10), "npmMcp".padStart(7), "registry".padStart(9), "probes")
for (const row of results) {
  console.log(
    row.lane.padEnd(12),
    row.id.padEnd(20),
    String(row.npmParsers.length).padStart(10),
    String(row.npmMcp.length).padStart(7),
    String(row.mcpNames.length).padStart(9),
    row.probes.join(","),
  )
}
console.log("empty", empty.length, "of", results.length)
console.log(JSON.stringify(summary))

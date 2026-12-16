// Fifth gap scan: fresh text formats outside the 144 built servers.
// Adds own-scope collision checks and exact parser probes to the clean test.
// Writes reports/fifth-gaps-2026-11-13.json and .md

import { existsSync } from "node:fs"
import { mkdir, writeFile } from "node:fs/promises"
import { resolve } from "node:path"

const candidates = [
  { id: "svd", q: "cmsis svd", tokens: ["svd"], domain: "Embedded", ext: ".svd", note: "CMSIS device descriptions" },
  { id: "dts", q: "device tree source", tokens: ["dts", "devicetree"], domain: "Embedded", ext: ".dts", note: "device tree sources" },
  { id: "canopen-eds", q: "canopen eds", tokens: ["canopen"], domain: "Industrial", ext: ".eds", note: "CANopen object dictionaries" },
  { id: "openocd-config", q: "openocd config", tokens: ["openocd"], domain: "Embedded", ext: ".cfg", note: "debugger configs" },
  { id: "linker-script", q: "linker script ld", tokens: ["linker"], domain: "Embedded", ext: ".ld", note: "linker memory maps" },
  { id: "srec", q: "srec motorola", tokens: ["srec"], domain: "Embedded", ext: ".srec", note: "Motorola S-records" },
  { id: "arxml", q: "autosar arxml", tokens: ["arxml", "autosar"], domain: "Automotive", ext: ".arxml", note: "AUTOSAR models" },
  { id: "fibex", q: "fibex", tokens: ["fibex"], domain: "Automotive", ext: ".xml", note: "vehicle bus descriptions" },
  { id: "plcopen", q: "plcopen xml", tokens: ["plcopen"], domain: "Industrial", ext: ".xml", note: "PLC automation projects" },
  { id: "kconfig", q: "kconfig", tokens: ["kconfig"], domain: "Build", ext: "Kconfig", note: "kernel configuration" },
  { id: "bitbake", q: "bitbake recipe", tokens: ["bitbake"], domain: "Build", ext: ".bb", note: "Yocto recipes" },
  { id: "ebuild", q: "ebuild gentoo", tokens: ["ebuild"], domain: "Packaging", ext: ".ebuild", note: "Gentoo packages" },
  { id: "pkgbuild", q: "pkgbuild arch", tokens: ["pkgbuild"], domain: "Packaging", ext: "PKGBUILD", note: "Arch packages" },
  { id: "rpm-spec", q: "rpm spec", tokens: ["rpm"], domain: "Packaging", ext: ".spec", note: "RPM specs" },
  { id: "debian-control", q: "debian control", tokens: ["debian"], domain: "Packaging", ext: "control", note: "Debian package metadata" },
  { id: "apkbuild", q: "apkbuild alpine", tokens: ["apkbuild"], domain: "Packaging", ext: "APKBUILD", note: "Alpine packages" },
  { id: "nuspec", q: "nuspec", tokens: ["nuspec"], domain: "Packaging", ext: ".nuspec", note: "NuGet manifests" },
  { id: "podspec", q: "podspec", tokens: ["podspec"], domain: "Packaging", ext: ".podspec", note: "CocoaPods specs" },
  { id: "gemspec", q: "gemspec", tokens: ["gemspec"], domain: "Packaging", ext: ".gemspec", note: "Ruby gem specs" },
  { id: "manifest-mf", q: "jar manifest", tokens: ["manifest"], domain: "Packaging", ext: "MANIFEST.MF", note: "JAR manifests" },
  { id: "desktop-entry", q: "desktop entry", tokens: ["desktop"], domain: "Linux", ext: ".desktop", note: "freedesktop launchers" },
  { id: "systemd-unit", q: "systemd unit", tokens: ["systemd"], domain: "Linux", ext: ".service", note: "systemd units" },
  { id: "fstab", q: "fstab", tokens: ["fstab"], domain: "Linux", ext: "fstab", note: "mount tables" },
  { id: "crypttab", q: "crypttab", tokens: ["crypttab"], domain: "Linux", ext: "crypttab", note: "encrypted volumes" },
  { id: "exports", q: "nfs exports", tokens: ["exports"], domain: "Linux", ext: "exports", note: "NFS shares" },
  { id: "crontab", q: "crontab", tokens: ["crontab"], domain: "Linux", ext: "crontab", note: "scheduled jobs" },
  { id: "pam-config", q: "pam config", tokens: ["pam"], domain: "Linux", ext: ".pam", note: "PAM stacks" },
  { id: "sudoers", q: "sudoers", tokens: ["sudoers"], domain: "Linux", ext: "sudoers", note: "sudo policy" },
  { id: "sysctl-conf", q: "sysctl", tokens: ["sysctl"], domain: "Linux", ext: ".conf", note: "kernel tunables" },
  { id: "limits-conf", q: "limits.conf", tokens: ["limits"], domain: "Linux", ext: "limits.conf", note: "resource limits" },
  { id: "nginx-conf", q: "nginx config", tokens: ["nginx"], domain: "Server", ext: "nginx.conf", note: "nginx configs" },
  { id: "apache-conf", q: "apache config", tokens: ["apache"], domain: "Server", ext: ".conf", note: "Apache configs" },
  { id: "caddyfile", q: "caddyfile", tokens: ["caddy"], domain: "Server", ext: "Caddyfile", note: "Caddy configs" },
  { id: "haproxy-conf", q: "haproxy config", tokens: ["haproxy"], domain: "Server", ext: "haproxy.cfg", note: "HAProxy configs" },
  { id: "varnish-vcl", q: "varnish vcl", tokens: ["vcl", "varnish"], domain: "Server", ext: ".vcl", note: "Varnish policies" },
  { id: "sshd-config", q: "sshd config", tokens: ["sshd"], domain: "Server", ext: "sshd_config", note: "SSH daemon configs" },
  { id: "named-conf", q: "named.conf", tokens: ["named"], domain: "Network", ext: "named.conf", note: "BIND configs" },
  { id: "dns-zone", q: "dns zone file", tokens: ["zone"], domain: "Network", ext: ".zone", note: "DNS zones" },
  { id: "dhcpd-conf", q: "dhcpd.conf", tokens: ["dhcpd"], domain: "Network", ext: "dhcpd.conf", note: "DHCP configs" },
  { id: "radius-config", q: "freeradius config", tokens: ["radius"], domain: "Network", ext: ".conf", note: "RADIUS configs" },
  { id: "tacacs-config", q: "tacacs config", tokens: ["tacacs"], domain: "Network", ext: ".conf", note: "TACACS configs" },
  { id: "openvpn-config", q: "openvpn config", tokens: ["openvpn"], domain: "Network", ext: ".ovpn", note: "OpenVPN profiles" },
  { id: "wireguard-config", q: "wireguard config", tokens: ["wireguard"], domain: "Network", ext: ".conf", note: "WireGuard tunnels" },
  { id: "ipsec-conf", q: "ipsec config", tokens: ["ipsec"], domain: "Network", ext: "ipsec.conf", note: "IPsec tunnels" },
  { id: "suricata", q: "suricata rules", tokens: ["suricata"], domain: "Security", ext: ".rules", note: "Suricata rules" },
  { id: "sigma", q: "sigma rules", tokens: ["sigma"], domain: "Security", ext: ".yml", note: "Sigma detections" },
  { id: "falco", q: "falco rules", tokens: ["falco"], domain: "Security", ext: ".yaml", note: "Falco rules" },
  { id: "auditd", q: "auditd rules", tokens: ["auditd"], domain: "Security", ext: ".rules", note: "Linux audit rules" },
  { id: "ossec", q: "ossec rules", tokens: ["ossec"], domain: "Security", ext: ".xml", note: "OSSEC rules" },
  { id: "apparmor", q: "apparmor profile", tokens: ["apparmor"], domain: "Security", ext: ".profile", note: "AppArmor policies" },
  { id: "selinux", q: "selinux policy", tokens: ["selinux"], domain: "Security", ext: ".te", note: "SELinux policies" },
  { id: "seccomp", q: "seccomp profile", tokens: ["seccomp"], domain: "Security", ext: ".json", note: "seccomp profiles" },
  { id: "openscap", q: "openscap xml", tokens: ["openscap"], domain: "Security", ext: ".xml", note: "SCAP results" },
  { id: "wazuh", q: "wazuh rules", tokens: ["wazuh"], domain: "Security", ext: ".xml", note: "Wazuh rules" },
  { id: "nmap-xml", q: "nmap xml", tokens: ["nmap"], domain: "Security", ext: ".xml", note: "Nmap scans" },
  { id: "nessus", q: "nessus xml", tokens: ["nessus"], domain: "Security", ext: ".nessus", note: "Nessus scans" },
  { id: "openvas", q: "openvas xml", tokens: ["openvas"], domain: "Security", ext: ".xml", note: "OpenVAS reports" },
  { id: "sarif", q: "sarif", tokens: ["sarif"], domain: "Security", ext: ".sarif", note: "static analysis results" },
  { id: "cyclonedx", q: "cyclonedx", tokens: ["cyclonedx"], domain: "Security", ext: ".json", note: "SBOMs" },
  { id: "spdx", q: "spdx", tokens: ["spdx"], domain: "Security", ext: ".spdx", note: "license SBOMs" },
  { id: "swid", q: "swid", tokens: ["swid"], domain: "Security", ext: ".xml", note: "software identities" },
  { id: "csaf", q: "csaf", tokens: ["csaf"], domain: "Security", ext: ".json", note: "security advisories" },
  { id: "stix", q: "stix", tokens: ["stix"], domain: "Security", ext: ".json", note: "threat intelligence" },
  { id: "misp", q: "misp", tokens: ["misp"], domain: "Security", ext: ".json", note: "threat sharing" },
  { id: "openioc", q: "openioc", tokens: ["openioc"], domain: "Security", ext: ".ioc", note: "IOC bundles" },
  { id: "cvss-vector", q: "cvss vector", tokens: ["cvss"], domain: "Security", ext: ".txt", note: "severity vectors" },
  { id: "yang", q: "yang model", tokens: ["yang"], domain: "Network", ext: ".yang", note: "YANG models" },
  { id: "mib", q: "snmp mib", tokens: ["mib"], domain: "Network", ext: ".mib", note: "SNMP MIBs" },
  { id: "asn1", q: "asn1", tokens: ["asn1"], domain: "IDL", ext: ".asn1", note: "ASN.1 modules" },
  { id: "cddl", q: "cddl", tokens: ["cddl"], domain: "IDL", ext: ".cddl", note: "CBOR schemas" },
  { id: "graphql-sdl", q: "graphql schema", tokens: ["graphql"], domain: "API", ext: ".graphql", note: "GraphQL schemas" },
  { id: "cue", q: "cue language", tokens: ["cue"], domain: "Config", ext: ".cue", note: "CUE definitions" },
  { id: "dhall", q: "dhall", tokens: ["dhall"], domain: "Config", ext: ".dhall", note: "Dhall configs" },
  { id: "nickel", q: "nickel config", tokens: ["nickel"], domain: "Config", ext: ".ncl", note: "Nickel configs" },
  { id: "starlark", q: "starlark", tokens: ["starlark"], domain: "Build", ext: ".bzl", note: "Bazel rules" },
  { id: "justfile", q: "justfile", tokens: ["just"], domain: "Build", ext: "justfile", note: "just recipes" },
  { id: "taskfile", q: "taskfile", tokens: ["taskfile"], domain: "Build", ext: "Taskfile.yml", note: "task runners" },
  { id: "procfile", q: "procfile", tokens: ["procfile"], domain: "Deploy", ext: "Procfile", note: "process types" },
  { id: "ninja", q: "ninja build", tokens: ["ninja"], domain: "Build", ext: ".ninja", note: "Ninja builds" },
  { id: "syslog", q: "syslog", tokens: ["syslog"], domain: "Logs", ext: ".log", note: "syslog messages" },
  { id: "cef", q: "cef log", tokens: ["cef"], domain: "Logs", ext: ".cef", note: "ArcSight events" },
  { id: "leef", q: "leef log", tokens: ["leef"], domain: "Logs", ext: ".leef", note: "LEEF events" },
  { id: "gelf", q: "gelf", tokens: ["gelf"], domain: "Logs", ext: ".gelf", note: "Graylog messages" },
  { id: "wireshark-filter", q: "wireshark display filter", tokens: ["wireshark"], domain: "Network", ext: ".txt", note: "display filters" },
  { id: "promql", q: "promql", tokens: ["promql"], domain: "Monitoring", ext: ".promql", note: "Prometheus queries" },
  { id: "logql", q: "logql", tokens: ["logql"], domain: "Monitoring", ext: ".logql", note: "Loki queries" },
  { id: "traceql", q: "traceql", tokens: ["traceql"], domain: "Monitoring", ext: ".traceql", note: "Tempo queries" },
  { id: "rego", q: "rego policy", tokens: ["rego"], domain: "Policy", ext: ".rego", note: "OPA policies" },
  { id: "cedar", q: "cedar policy", tokens: ["cedar"], domain: "Policy", ext: ".cedar", note: "Cedar policies" },
  { id: "casbin", q: "casbin", tokens: ["casbin"], domain: "Policy", ext: ".conf", note: "Casbin models" },
  { id: "xacml", q: "xacml", tokens: ["xacml"], domain: "Policy", ext: ".xml", note: "access control" },
  { id: "saml-metadata", q: "saml metadata", tokens: ["saml"], domain: "Identity", ext: ".xml", note: "SAML metadata" },
  { id: "jwt", q: "jwt", tokens: ["jwt"], domain: "Identity", ext: ".jwt", note: "JSON web tokens" },
  { id: "mets", q: "mets", tokens: ["mets"], domain: "Library", ext: ".xml", note: "digital objects" },
  { id: "ead", q: "ead xml", tokens: ["ead"], domain: "Library", ext: ".xml", note: "archival descriptions" },
  { id: "ris", q: "ris citation", tokens: ["ris"], domain: "Publishing", ext: ".ris", note: "citation exports" },
  { id: "bai2", q: "bai2", tokens: ["bai2"], domain: "Finance", ext: ".bai", note: "bank reconciliation" },
  { id: "mt535", q: "mt535", tokens: ["mt535"], domain: "Finance", ext: ".535", note: "securities statements" },
  { id: "x12-835", q: "x12 835", tokens: ["x12"], domain: "Healthcare", ext: ".835", note: "insurance remittance" },
  { id: "nemsis", q: "nemsis", tokens: ["nemsis"], domain: "Healthcare", ext: ".xml", note: "EMS run reports" },
  { id: "astm-e1394", q: "astm e1394", tokens: ["astm"], domain: "Healthcare", ext: ".txt", note: "lab instrument link" },
  { id: "openadr", q: "openadr", tokens: ["openadr"], domain: "Energy", ext: ".xml", note: "demand response" },
  { id: "ieee2030-5", q: "ieee 2030.5", tokens: ["2030"], domain: "Energy", ext: ".xml", note: "smart energy profile" },
  { id: "jdf", q: "jdf print", tokens: ["jdf"], domain: "Print", ext: ".jdf", note: "print job tickets" },
  { id: "ppml", q: "ppml", tokens: ["ppml"], domain: "Print", ext: ".ppml", note: "personalized print" },
  { id: "sigmf", q: "sigmf", tokens: ["sigmf"], domain: "RF", ext: ".sigmf", note: "radio recordings" },
  { id: "cabrillo", q: "cabrillo", tokens: ["cabrillo"], domain: "RF", ext: ".cbr", note: "contest logs" },
  { id: "adif", q: "adif", tokens: ["adif"], domain: "RF", ext: ".adi", note: "amateur radio logs" },
  { id: "tradacoms", q: "tradacoms", tokens: ["tradacoms"], domain: "Supply chain", ext: ".txt", note: "UK retail EDI" },
  { id: "rosettanet", q: "rosettanet", tokens: ["rosettanet"], domain: "Supply chain", ext: ".xml", note: "high-tech EDI" },
  { id: "gs1-gdsn", q: "gdsn", tokens: ["gdsn"], domain: "Supply chain", ext: ".xml", note: "product data sync" },
  { id: "edifact", q: "edifact", tokens: ["edifact"], domain: "Supply chain", ext: ".edi", note: "UN/EDIFACT messages" },
]

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms))
const escape = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
const parserWord = /(pars|read|decod|encod|convert|load|validat|serializ|tokeniz|format)/i
const boundary = (tokens) => new RegExp(`(^|[^a-z0-9])(?:${tokens.map(escape).join("|")})([^a-z0-9]|$)`, "i")

async function getJson(url, tries = 4) {
  for (let attempt = 1; attempt <= tries; attempt++) {
    try {
      const response = await fetch(url, { headers: { "user-agent": "mcp-gap-scan" }, signal: AbortSignal.timeout(20000) })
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

const serversDir = resolve("..", "vendor", "awesome-servers", "mcp", "servers")
const results = []
let cursor = 0
async function worker() {
  while (cursor < candidates.length) {
    const candidate = candidates[cursor++]
    await sleep(120)
    const search = await getJson(`https://registry.npmjs.org/-/v1/search?text=${encodeURIComponent(candidate.q)}&size=30`)
    const packages = (search.objects ?? []).map((object) => object.package ?? {})
    const matcher = boundary(candidate.tokens)
    const nameMatches = packages.filter((pkg) => matcher.test(pkg.name ?? ""))
    const parsers = nameMatches.filter((pkg) => parserWord.test(`${pkg.name} ${pkg.description ?? ""}`))

    const probes = []
    for (const token of candidate.tokens.slice(0, 1)) {
      for (const name of [token, `${token}-parser`]) {
        const response = await fetch(`https://registry.npmjs.org/${encodeURIComponent(name)}`, {
          method: "HEAD",
          signal: AbortSignal.timeout(10000),
        }).catch(() => null)
        if (response?.status === 200) probes.push(name)
        await sleep(40)
      }
    }

    const registry = await getJson(`https://registry.modelcontextprotocol.io/v0/servers?search=${encodeURIComponent(candidate.q)}&limit=30`)
    const servers = (registry.servers ?? []).map((entry) => entry.server ?? entry)
    const mcpNames = servers.map((server) => server.name ?? "").filter((name) => matcher.test(name))

    const ownNpm = await fetch(`https://registry.npmjs.org/${encodeURIComponent(`@mrfentmen/${candidate.id}-mcp`)}`, {
      method: "HEAD",
      signal: AbortSignal.timeout(10000),
    }).catch(() => null)
    const ownRepo = existsSync(resolve(serversDir, `${candidate.id}-mcp`))

    results.push({
      ...candidate,
      npmMatches: nameMatches.length,
      npmParsers: parsers.slice(0, 6).map((pkg) => pkg.name),
      npmTop: packages.slice(0, 4).map((pkg) => pkg.name),
      probes: [...new Set(probes)],
      mcpNames: [...new Set(mcpNames)].slice(0, 4),
      ownNpm: ownNpm?.status === 200,
      ownRepo,
      npmError: search.error ?? null,
      mcpError: registry.error ?? null,
    })
  }
}
await Promise.all(Array.from({ length: 3 }, worker))
results.sort((a, b) => a.domain.localeCompare(b.domain) || a.id.localeCompare(b.id))

const clean = results.filter(
  (row) =>
    row.npmParsers.length === 0 &&
    row.mcpNames.length === 0 &&
    row.probes.length === 0 &&
    !row.ownNpm &&
    !row.ownRepo &&
    !row.npmError &&
    !row.mcpError,
)
const have = results.filter((row) => !clean.includes(row))

await mkdir("reports", { recursive: true })
await writeFile("reports/fifth-gaps-2026-11-13.json", JSON.stringify({ scannedAt: "2026-11-13", results }, null, 2))

const lines = [
  "# What else is missing — fifth scan",
  "",
  "Scanned: 2026-11-13",
  `Candidates: ${results.length}`,
  `Clean gaps: ${clean.length}`,
  "",
  "Clean means: no npm parser match, no exact parser probe, no MCP registry match,",
  "and no existing `@mrfentmen/<slug>-mcp` package or repo directory.",
  "",
  "## Clean gaps",
  "",
  "| Format | Domain | Ext | Why it matters |",
  "|---|---|---|---|",
  ...clean.map((row) => `| **${row.id}** | ${row.domain} | \`${row.ext}\` | ${row.note} |`),
  "",
  "## Already covered (dropped)",
  "",
  ...have.map(
    (row) =>
      `- **${row.id}** — ${[
        row.npmParsers.length ? `parsers: ${row.npmParsers.join(", ")}` : "",
        row.probes.length ? `probes: ${row.probes.join(", ")}` : "",
        row.mcpNames.length ? `MCP: ${row.mcpNames.join(", ")}` : "",
        row.ownNpm ? "own npm package" : "",
        row.ownRepo ? "own repo" : "",
        row.npmError ? `npm error: ${row.npmError}` : "",
        row.mcpError ? `MCP error: ${row.mcpError}` : "",
      ]
        .filter(Boolean)
        .join("; ")}`,
  ),
  "",
  "## Limits",
  "",
  "- npm search plus exact probes only; private packages may exist.",
  "- MCP registry search matches server names.",
  "- A clean row still needs a manual check that the format has a stable text layout.",
  "",
]
await writeFile("reports/fifth-gaps-2026-11-13.md", lines.join("\n"))

console.log(`candidates=${results.length} clean=${clean.length} have=${have.length}`)
for (const row of results) {
  console.log(
    `${clean.includes(row) ? "GAP " : "have"} ${row.id.padEnd(18)} npm=${String(row.npmMatches).padStart(2)} pars=${row.npmParsers.length} probe=${row.probes.length} mcp=${row.mcpNames.length} own=${row.ownNpm ? "npm" : ""}${row.ownRepo ? "repo" : ""} | ${row.npmParsers.join(", ").slice(0, 45)}`,
  )
}
console.log(`errors=${results.filter((row) => row.npmError || row.mcpError).length}`)

// Extra candidates: finance, healthcare, energy, supply chain, media, library, science.
// Writes reports/gap-scan-extra-2026-11-13.json.

const candidates = [
  { id: "bai2", q: "bai2", tokens: ["bai2"], domain: "Finance", ext: ".bai", note: "bank reconciliation report" },
  { id: "mt535", q: "mt535", tokens: ["mt535"], domain: "Finance", ext: ".535", note: "securities statement" },
  { id: "x12-835", q: "x12 835", tokens: ["x12"], domain: "Healthcare", ext: ".835", note: "insurance remittance" },
  { id: "nemsis", q: "nemsis", tokens: ["nemsis"], domain: "Healthcare", ext: ".xml", note: "EMS run reports" },
  { id: "astm-e1394", q: "astm e1394", tokens: ["astm"], domain: "Healthcare", ext: ".txt", note: "lab instrument link" },
  { id: "openadr", q: "openadr", tokens: ["openadr"], domain: "Energy", ext: ".xml", note: "demand response" },
  { id: "ieee2030-5", q: "ieee 2030.5", tokens: ["2030"], domain: "Energy", ext: ".xml", note: "smart energy profile" },
  { id: "jdf", q: "jdf print", tokens: ["jdf"], domain: "Print", ext: ".jdf", note: "print job ticket" },
  { id: "ppml", q: "ppml", tokens: ["ppml"], domain: "Print", ext: ".ppml", note: "personalized print" },
  { id: "afp", q: "afp print", tokens: ["afp"], domain: "Print", ext: ".afp", note: "advanced function presentation" },
  { id: "mets", q: "mets", tokens: ["mets"], domain: "Library", ext: ".xml", note: "digital object metadata" },
  { id: "mods", q: "mods", tokens: ["mods"], domain: "Library", ext: ".xml", note: "bibliographic metadata" },
  { id: "ead", q: "ead", tokens: ["ead"], domain: "Library", ext: ".xml", note: "archival description" },
  { id: "ris", q: "ris", tokens: ["ris"], domain: "Publishing", ext: ".ris", note: "citation export" },
  { id: "sigmf", q: "sigmf", tokens: ["sigmf"], domain: "RF", ext: ".sigmf", note: "radio recordings" },
  { id: "cabrillo", q: "cabrillo", tokens: ["cabrillo"], domain: "RF", ext: ".cbr", note: "contest log" },
  { id: "adif", q: "adif", tokens: ["adif"], domain: "RF", ext: ".adi", note: "amateur radio log" },
  { id: "lilypond", q: "lilypond", tokens: ["lilypond"], domain: "Music", ext: ".ly", note: "music notation source" },
  { id: "tradacoms", q: "tradacoms", tokens: ["tradacoms"], domain: "Supply chain", ext: ".txt", note: "UK retail EDI" },
  { id: "rosettanet", q: "rosettanet", tokens: ["rosettanet"], domain: "Supply chain", ext: ".xml", note: "high-tech supply EDI" },
  { id: "gs1-gdsn", q: "gdsn", tokens: ["gdsn"], domain: "Supply chain", ext: ".xml", note: "product data sync" },
  { id: "ipfix", q: "ipfix", tokens: ["ipfix"], domain: "Network", ext: ".ipfix", note: "flow export" },
];

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function getJson(url, tries = 5) {
  for (let attempt = 1; attempt <= tries; attempt++) {
    try {
      const response = await fetch(url, { headers: { "user-agent": "mcp-gap-scan" }, signal: AbortSignal.timeout(20000) });
      if (response.status === 429 || response.status === 503) {
        await sleep(1200 * attempt);
        continue;
      }
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      return await response.json();
    } catch (error) {
      if (attempt === tries) return { error: String(error.message ?? error) };
      await sleep(800 * attempt);
    }
  }
  return { error: "rate limited" };
}

const parserWord = /(pars|read|decod|encod|convert|load|validat|serializ|tokeniz|format)/i;
const escape = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const boundary = (tokens) => new RegExp(`(^|[^a-z0-9])(?:${tokens.map(escape).join("|")})([^a-z0-9]|$)`, "i");

const results = [];
let cursor = 0;
async function worker() {
  while (cursor < candidates.length) {
    const candidate = candidates[cursor++];
    await sleep(250);
    const search = await getJson(`https://registry.npmjs.org/-/v1/search?text=${encodeURIComponent(candidate.q)}&size=40`);
    const packages = (search.objects ?? []).map((object) => object.package ?? {});
    const nameMatches = packages.filter((pkg) => boundary(candidate.tokens).test(pkg.name ?? ""));
    const parsers = nameMatches.filter((pkg) => parserWord.test(`${pkg.name} ${pkg.description ?? ""}`));

    const probes = [];
    for (const token of candidate.tokens) {
      for (const name of [token, `${token}-parser`, `parse-${token}`]) {
        const response = await fetch(`https://registry.npmjs.org/${encodeURIComponent(name)}`, { method: "HEAD", signal: AbortSignal.timeout(10000) }).catch(() => null);
        if (response?.status === 200) probes.push(name);
        await sleep(60);
      }
    }

    const registry = await getJson(`https://registry.modelcontextprotocol.io/v0/servers?search=${encodeURIComponent(candidate.q)}&limit=30`);
    const servers = (registry.servers ?? []).map((entry) => entry.server ?? entry);
    const mcpNames = servers.map((server) => server.name ?? "").filter((name) => boundary(candidate.tokens).test(name));

    results.push({
      ...candidate,
      npmMatches: nameMatches.length,
      npmParsers: parsers.slice(0, 6).map((pkg) => pkg.name),
      npmTop: packages.slice(0, 6).map((pkg) => pkg.name),
      probes: [...new Set(probes)],
      mcpNames: [...new Set(mcpNames)].slice(0, 5),
      npmError: search.error ?? null,
      mcpError: registry.error ?? null,
    });
  }
}
await Promise.all(Array.from({ length: 2 }, worker));
results.sort((a, b) => a.domain.localeCompare(b.domain) || a.id.localeCompare(b.id));

const { mkdir, writeFile } = await import("node:fs/promises");
await mkdir("reports", { recursive: true });
await writeFile("reports/gap-scan-extra-2026-11-13.json", JSON.stringify({ scannedAt: "2026-11-13", results }, null, 2));

console.log("id".padEnd(13), "npm".padStart(4), "pars".padStart(5), "mcp".padStart(4), "probes", "| parsers");
for (const row of results) {
  console.log(
    row.id.padEnd(13),
    String(row.npmMatches).padStart(4),
    String(row.npmParsers.length).padStart(5),
    String(row.mcpNames.length).padStart(4),
    row.probes.join(",").slice(0, 30).padEnd(30),
    "|",
    row.npmParsers.join(", ").slice(0, 50),
  );
}
const errors = results.filter((row) => row.npmError || row.mcpError);
console.log(`\nerrors: ${errors.length}`, errors.slice(0, 4).map((row) => `${row.id}:${row.npmError || row.mcpError}`).join(" "));

// Throttled rescan: npm search + exact package probes + MCP registry, with 429 backoff.
// Writes reports/gap-scan-2026-11-13.json and prints evidence for ranking.

const candidates = [
  { id: "a2l", q: "a2l", tokens: ["a2l", "asap2"], domain: "Automotive", ext: ".a2l", note: "ECU calibration description" },
  { id: "fibex", q: "fibex", tokens: ["fibex"], domain: "Automotive", ext: ".fibex", note: "vehicle network description" },
  { id: "lin-ldf", q: "ldf lin description", tokens: ["ldf"], domain: "Automotive", ext: ".ldf", note: "LIN description file" },
  { id: "opcua-nodeset", q: "opcua nodeset", tokens: ["opcua", "nodeset"], domain: "Industrial", ext: ".xml", note: "OPC UA information model" },
  { id: "automationml", q: "automationml", tokens: ["automationml", "aml"], domain: "Industrial", ext: ".aml", note: "plant engineering exchange" },
  { id: "iec61850-scl", q: "iec61850", tokens: ["iec61850", "scl"], domain: "Power", ext: ".scd/.icd", note: "substation configuration" },
  { id: "iec61970-cim", q: "iec61970 cim", tokens: ["iec61970", "cim"], domain: "Power", ext: ".xml", note: "grid model exchange" },
  { id: "gsdml", q: "gsdml", tokens: ["gsdml"], domain: "Industrial", ext: ".xml", note: "PROFINET device description" },
  { id: "ethercat-esi", q: "ethercat esi", tokens: ["ethercat"], domain: "Industrial", ext: ".xml", note: "EtherCAT device description" },
  { id: "canopen-eds", q: "canopen eds", tokens: ["canopen"], domain: "Industrial", ext: ".eds", note: "CANopen object dictionary" },
  { id: "dnp3", q: "dnp3", tokens: ["dnp3"], domain: "Industrial", ext: "-", note: "utility SCADA protocol" },
  { id: "iso20022", q: "iso20022", tokens: ["iso20022", "camt", "pain"], domain: "Finance", ext: ".xml", note: "payments messages" },
  { id: "fix", q: "fix protocol", tokens: ["fixprotocol", "fix-parser"], domain: "Finance", ext: ".fix", note: "trading session protocol" },
  { id: "fpml", q: "fpml", tokens: ["fpml"], domain: "Finance", ext: ".xml", note: "derivatives contracts" },
  { id: "mt940", q: "mt940", tokens: ["mt940"], domain: "Finance", ext: ".940", note: "bank statement" },
  { id: "ledes", q: "ledes", tokens: ["ledes"], domain: "Legal", ext: ".txt", note: "legal e-billing" },
  { id: "ubl", q: "ubl invoice", tokens: ["ubl"], domain: "Supply chain", ext: ".xml", note: "universal business language" },
  { id: "epcis", q: "epcis", tokens: ["epcis"], domain: "Supply chain", ext: ".xml", note: "supply-chain events" },
  { id: "seg-y", q: "segy", tokens: ["segy", "seg-y"], domain: "Geoscience", ext: ".sgy", note: "seismic traces" },
  { id: "las-welllog", q: "las well log", tokens: ["las"], domain: "Geoscience", ext: ".las", note: "well logs" },
  { id: "grib2", q: "grib2", tokens: ["grib2", "grib"], domain: "Weather", ext: ".grib2", note: "weather grids" },
  { id: "bufr", q: "bufr", tokens: ["bufr"], domain: "Weather", ext: ".bufr", note: "weather observations" },
  { id: "mrc", q: "mrc cryo-em", tokens: ["mrc"], domain: "Bioimaging", ext: ".mrc", note: "cryo-EM volumes" },
  { id: "ome-tiff", q: "ome-tiff", tokens: ["ome-tiff"], domain: "Bioimaging", ext: ".ome.tif", note: "microscopy images" },
  { id: "sbml", q: "sbml", tokens: ["sbml"], domain: "Systems bio", ext: ".sbml", note: "biological models" },
  { id: "kgml", q: "kgml", tokens: ["kgml"], domain: "Systems bio", ext: ".xml", note: "KEGG pathways" },
  { id: "mol2", q: "mol2", tokens: ["mol2"], domain: "Chemistry", ext: ".mol2", note: "molecular structures" },
  { id: "cml", q: "chemical markup language", tokens: ["cml"], domain: "Chemistry", ext: ".cml", note: "chemical markup" },
  { id: "inchi", q: "inchi", tokens: ["inchi"], domain: "Chemistry", ext: ".inchi", note: "chemical identifiers" },
  { id: "onix", q: "onix xml", tokens: ["onix"], domain: "Publishing", ext: ".xml", note: "book trade metadata" },
  { id: "marc", q: "marc21", tokens: ["marc"], domain: "Library", ext: ".mrc/.xml", note: "library records" },
  { id: "jats", q: "jats xml", tokens: ["jats"], domain: "Publishing", ext: ".xml", note: "journal articles" },
  { id: "tei", q: "tei xml", tokens: ["tei"], domain: "Humanities", ext: ".xml", note: "text encoding" },
  { id: "mei", q: "mei music encoding", tokens: ["mei"], domain: "Music", ext: ".mei", note: "music encoding" },
  { id: "mxf", q: "mxf", tokens: ["mxf"], domain: "Media", ext: ".mxf", note: "broadcast container" },
  { id: "ebu-stl", q: "ebu stl subtitle", tokens: ["ebu-stl"], domain: "Media", ext: ".stl", note: "broadcast subtitles" },
  { id: "ttml", q: "ttml", tokens: ["ttml"], domain: "Media", ext: ".ttml", note: "timed text" },
  { id: "ssim", q: "ssim airline", tokens: ["ssim"], domain: "Travel", ext: ".ssim", note: "airline schedules" },
  { id: "iata-ndc", q: "iata ndc", tokens: ["ndc"], domain: "Travel", ext: ".xml", note: "airline offers" },
  { id: "aidx", q: "aidx", tokens: ["aidx"], domain: "Travel", ext: ".xml", note: "airline data exchange" },
  { id: "stix", q: "stix", tokens: ["stix"], domain: "Security", ext: ".json", note: "threat intel" },
  { id: "sigma", q: "sigma rules", tokens: ["sigma"], domain: "Security", ext: ".yml", note: "detection rules" },
  { id: "yara", q: "yara", tokens: ["yara"], domain: "Security", ext: ".yar", note: "pattern rules" },
  { id: "oval", q: "oval", tokens: ["oval"], domain: "Security", ext: ".xml", note: "vulnerability checks" },
  { id: "evtx", q: "evtx", tokens: ["evtx"], domain: "Security", ext: ".evtx", note: "Windows event logs" },
  { id: "lef", q: "lef", tokens: ["lef"], domain: "EDA", ext: ".lef", note: "cell abstracts" },
  { id: "def", q: "def", tokens: ["def"], domain: "EDA", ext: ".def", note: "placement data" },
  { id: "spef", q: "spef", tokens: ["spef"], domain: "EDA", ext: ".spef", note: "parasitics" },
  { id: "liberty", q: "liberty", tokens: ["liberty"], domain: "EDA", ext: ".lib", note: "cell timing" },
  { id: "saif", q: "saif", tokens: ["saif"], domain: "EDA", ext: ".saif", note: "switching activity" },
  { id: "stdf", q: "stdf", tokens: ["stdf"], domain: "Test", ext: ".stdf", note: "ATE results" },
  { id: "ipc2581", q: "ipc2581", tokens: ["ipc2581"], domain: "PCB", ext: ".xml", note: "PCB data" },
  { id: "odbpp", q: "odb++", tokens: ["odbpp", "odb"], domain: "PCB", ext: ".tgz", note: "PCB fabrication" },
  { id: "iges", q: "iges", tokens: ["iges"], domain: "CAD", ext: ".igs", note: "CAD exchange" },
  { id: "dgn", q: "dgn", tokens: ["dgn"], domain: "CAD", ext: ".dgn", note: "MicroStation" },
  { id: "jt", q: "jt", tokens: ["jt"], domain: "CAD", ext: ".jt", note: "Siemens JT" },
  { id: "amf", q: "amf 3d printing", tokens: ["amf"], domain: "3D print", ext: ".amf", note: "additive manufacturing" },
  { id: "citygml", q: "citygml", tokens: ["citygml"], domain: "Geospatial", ext: ".gml", note: "3D city models" },
  { id: "indoorgml", q: "indoorgml", tokens: ["indoorgml"], domain: "Geospatial", ext: ".gml", note: "indoor maps" },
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
const matcher = (tokens) => new RegExp(tokens.map(escape).join("|"), "i");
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
      for (const name of [token, `${token}-parser`, `parse-${token}`, `${token}js`, `node-${token}`]) {
        const response = await fetch(`https://registry.npmjs.org/${encodeURIComponent(name)}`, {
          method: "HEAD",
          signal: AbortSignal.timeout(10000),
        }).catch(() => null);
        if (response?.status === 200) probes.push(name);
        await sleep(60);
      }
    }

    const registry = await getJson(`https://registry.modelcontextprotocol.io/v0/servers?search=${encodeURIComponent(candidate.q)}&limit=30`);
    const servers = (registry.servers ?? []).map((entry) => entry.server ?? entry);
    const mcpNames = servers
      .map((server) => server.name ?? "")
      .filter((name) => matcher(candidate.tokens).test(name));

    results.push({
      ...candidate,
      npmMatches: nameMatches.length,
      npmParsers: parsers.slice(0, 6).map((pkg) => pkg.name),
      npmTop: packages.slice(0, 6).map((pkg) => pkg.name),
      probes: [...new Set(probes)],
      mcpNames: [...new Set(mcpNames)].slice(0, 6),
      npmError: search.error ?? null,
      mcpError: registry.error ?? null,
    });
  }
}
await Promise.all(Array.from({ length: 2 }, worker));
results.sort((a, b) => a.domain.localeCompare(b.domain) || a.id.localeCompare(b.id));

const { mkdir, writeFile } = await import("node:fs/promises");
await mkdir("reports", { recursive: true });
await writeFile("reports/gap-scan-2026-11-13.json", JSON.stringify({ scannedAt: "2026-11-13", results }, null, 2));

console.log("id".padEnd(15), "npm".padStart(4), "pars".padStart(5), "mcp".padStart(4), "probes", "| parsers");
for (const row of results) {
  console.log(
    row.id.padEnd(15),
    String(row.npmMatches).padStart(4),
    String(row.npmParsers.length).padStart(5),
    String(row.mcpNames.length).padStart(4),
    row.probes.join(",").slice(0, 34).padEnd(34),
    "|",
    row.npmParsers.join(", ").slice(0, 55),
  );
}
const errors = results.filter((row) => row.npmError || row.mcpError);
console.log(`\nerrors: ${errors.length}`, errors.slice(0, 5).map((row) => `${row.id}:${row.npmError || row.mcpError}`).join(" "));
const clean = results.filter((row) => row.npmParsers.length === 0 && row.probes.length === 0 && row.mcpNames.length === 0 && !row.npmError);
console.log(`clean: ${clean.length}/${results.length} -> ${clean.map((row) => row.id).join(" ")}`);

// Third gap scan: formats not covered by the 108 servers and not in earlier scans.
// Writes reports/more-gaps-2026-11-13.json and .md

const candidates = [
  { id: "mdf4", q: "mdf4", tokens: ["mdf4"], domain: "Automotive", ext: ".mf4", note: "measurement data format" },
  { id: "blf", q: "blf", tokens: ["blf"], domain: "Automotive", ext: ".blf", note: "Vector CAN log" },
  { id: "someip", q: "someip", tokens: ["someip"], domain: "Automotive", ext: ".idl", note: "SOME/IP interface description" },
  { id: "plcopen", q: "plcopen", tokens: ["plcopen"], domain: "Industrial", ext: ".xml", note: "PLCopen XML" },
  { id: "hart-dd", q: "hart dd", tokens: ["hart"], domain: "Industrial", ext: ".dd", note: "HART device description" },
  { id: "ff-dd", q: "fieldbus dd", tokens: ["fieldbus"], domain: "Industrial", ext: ".dd", note: "Foundation Fieldbus DD" },
  { id: "mzml", q: "mzml", tokens: ["mzml"], domain: "Proteomics", ext: ".mzml", note: "mass spec run" },
  { id: "mzidentml", q: "mzidentml", tokens: ["mzidentml"], domain: "Proteomics", ext: ".mzid", note: "peptide identifications" },
  { id: "pepxml", q: "pepxml", tokens: ["pepxml"], domain: "Proteomics", ext: ".pepxml", note: "peptide search results" },
  { id: "mzxml", q: "mzxml", tokens: ["mzxml"], domain: "Proteomics", ext: ".mzxml", note: "mass spec run" },
  { id: "sbgn", q: "sbgn", tokens: ["sbgn"], domain: "Systems bio", ext: ".sbgn", note: "pathway diagrams" },
  { id: "gpml", q: "gpml", tokens: ["gpml"], domain: "Systems bio", ext: ".gpml", note: "WikiPathways" },
  { id: "biopax", q: "biopax", tokens: ["biopax"], domain: "Systems bio", ext: ".owl", note: "biological pathways" },
  { id: "phylip", q: "phylip", tokens: ["phylip"], domain: "Phylogenetics", ext: ".phy", note: "sequence alignment" },
  { id: "stockholm", q: "stockholm alignment", tokens: ["stockholm"], domain: "Phylogenetics", ext: ".sto", note: "sequence alignment" },
  { id: "genbank", q: "genbank", tokens: ["genbank"], domain: "Bioinformatics", ext: ".gb", note: "sequence records" },
  { id: "plink", q: "plink", tokens: ["plink"], domain: "Genomics", ext: ".bed/.bim/.fam", note: "GWAS genotype files" },
  { id: "cram", q: "cram", tokens: ["cram"], domain: "Genomics", ext: ".cram", note: "compressed alignments" },
  { id: "bcf", q: "bcf", tokens: ["bcf"], domain: "Genomics", ext: ".bcf", note: "binary variants" },
  { id: "bigwig", q: "bigwig", tokens: ["bigwig"], domain: "Genomics", ext: ".bw", note: "coverage tracks" },
  { id: "e57", q: "e57", tokens: ["e57"], domain: "Point cloud", ext: ".e57", note: "3D scanning" },
  { id: "pcd", q: "pcd", tokens: ["pcd"], domain: "Point cloud", ext: ".pcd", note: "point cloud data" },
  { id: "ply", q: "ply", tokens: ["ply"], domain: "3D", ext: ".ply", note: "polygon meshes" },
  { id: "usd", q: "usd", tokens: ["usd", "usda"], domain: "3D", ext: ".usd/.usda", note: "Universal Scene Description" },
  { id: "fcpxml", q: "fcpxml", tokens: ["fcpxml"], domain: "Video", ext: ".fcpxml", note: "Final Cut Pro timeline" },
  { id: "otio", q: "opentimelineio", tokens: ["otio", "opentimelineio"], domain: "Video", ext: ".otio", note: "editorial timeline" },
  { id: "ale", q: "avid ale", tokens: ["ale"], domain: "Video", ext: ".ale", note: "Avid log exchange" },
  { id: "dcp", q: "dcp cinema", tokens: ["dcp"], domain: "Cinema", ext: ".xml", note: "digital cinema package" },
  { id: "imf", q: "imf smpte", tokens: ["imf"], domain: "Cinema", ext: ".xml", note: "interoperable master format" },
  { id: "dpx", q: "dpx", tokens: ["dpx"], domain: "Film", ext: ".dpx", note: "digital picture exchange" },
  { id: "exr", q: "exr", tokens: ["exr"], domain: "Film", ext: ".exr", note: "OpenEXR images" },
  { id: "sdc", q: "sdc timing", tokens: ["sdc"], domain: "EDA", ext: ".sdc", note: "timing constraints" },
  { id: "upf", q: "upf power", tokens: ["upf"], domain: "EDA", ext: ".upf", note: "power intent" },
  { id: "atml", q: "atml", tokens: ["atml"], domain: "Test", ext: ".xml", note: "test markup" },
  { id: "wgl", q: "wgl", tokens: ["wgl"], domain: "Test", ext: ".wgl", note: "wafer test vectors" },
  { id: "gdsii", q: "gdsii", tokens: ["gdsii", "gds2"], domain: "EDA", ext: ".gds", note: "chip layout" },
  { id: "cue-lang", q: "cue lang", tokens: ["cue"], domain: "Config", ext: ".cue", note: "CUE configuration" },
  { id: "dhall", q: "dhall", tokens: ["dhall"], domain: "Config", ext: ".dhall", note: "configuration language" },
  { id: "jsonnet", q: "jsonnet", tokens: ["jsonnet"], domain: "Config", ext: ".jsonnet", note: "configuration language" },
  { id: "starlark", q: "starlark", tokens: ["starlark"], domain: "Config", ext: ".bzl", note: "Bazel config" },
  { id: "pkl", q: "pkl language", tokens: ["pkl"], domain: "Config", ext: ".pkl", note: "Apple config language" },
  { id: "kconfig", q: "kconfig", tokens: ["kconfig"], domain: "Build", ext: "Kconfig", note: "kernel config" },
  { id: "org-mode", q: "org-mode", tokens: ["org-mode", "orgmode"], domain: "Prose", ext: ".org", note: "Org documents" },
  { id: "docbook", q: "docbook", tokens: ["docbook"], domain: "Markup", ext: ".xml", note: "technical docs" },
  { id: "dita", q: "dita", tokens: ["dita"], domain: "Markup", ext: ".dita", note: "topic-based docs" },
  { id: "xps", q: "xps document", tokens: ["xps"], domain: "Documents", ext: ".xps", note: "fixed-layout pages" },
  { id: "djvu", q: "djvu", tokens: ["djvu"], domain: "Documents", ext: ".djvu", note: "scanned documents" },
  { id: "cbz", q: "comic book archive", tokens: ["cbz"], domain: "Comics", ext: ".cbz", note: "comic archive" },
  { id: "geopackage", q: "geopackage", tokens: ["geopackage"], domain: "Geospatial", ext: ".gpkg", note: "SQLite geo container" },
  { id: "flatgeobuf", q: "flatgeobuf", tokens: ["flatgeobuf"], domain: "Geospatial", ext: ".fgb", note: "cloud geo vector" },
  { id: "pmtiles", q: "pmtiles", tokens: ["pmtiles"], domain: "Geospatial", ext: ".pmtiles", note: "cloud map tiles" },
  { id: "mbtiles", q: "mbtiles", tokens: ["mbtiles"], domain: "Geospatial", ext: ".mbtiles", note: "map tiles" },
  { id: "wkb", q: "wkb", tokens: ["wkb"], domain: "Geospatial", ext: ".wkb", note: "well-known binary" },
  { id: "mscz", q: "mscz", tokens: ["mscz"], domain: "Music", ext: ".mscz", note: "MuseScore score" },
  { id: "guitar-pro", q: "guitar pro", tokens: ["guitar pro", "guitar-pro"], domain: "Music", ext: ".gp", note: "Guitar Pro tab" },
  { id: "tiled-tmx", q: "tiled tmx", tokens: ["tmx"], domain: "Games", ext: ".tmx", note: "Tiled map" },
  { id: "unity-yaml", q: "unity yaml", tokens: ["unity"], domain: "Games", ext: ".prefab/.asset", note: "Unity assets" },
  { id: "uasset", q: "uasset", tokens: ["uasset"], domain: "Games", ext: ".uasset", note: "Unreal assets" },
  { id: "vdf", q: "valve vdf", tokens: ["vdf"], domain: "Games", ext: ".vdf", note: "Valve data format" },
  { id: "mt564", q: "mt564", tokens: ["mt564"], domain: "Finance", ext: ".564", note: "corporate actions" },
  { id: "fixml", q: "fixml", tokens: ["fixml"], domain: "Finance", ext: ".xml", note: "FIX in XML" },
  { id: "isda-cdm", q: "isda cdm", tokens: ["cdm"], domain: "Finance", ext: ".json", note: "ISDA common domain model" },
  { id: "al3", q: "al3 insurance", tokens: ["al3"], domain: "Insurance", ext: ".al3", note: "legacy ACORD AL3" },
  { id: "xbrl", q: "xbrl", tokens: ["xbrl"], domain: "Finance", ext: ".xbrl", note: "financial reporting" },
  { id: "sdmx", q: "sdmx", tokens: ["sdmx"], domain: "Statistics", ext: ".xml", note: "statistical data exchange" },
];

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const escape = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const parserWord = /(pars|read|decod|encod|convert|load|validat|serializ|tokeniz|format)/i;

async function getJson(url, tries = 4) {
  for (let attempt = 1; attempt <= tries; attempt++) {
    try {
      const response = await fetch(url, { headers: { "user-agent": "mcp-gap-scan" }, signal: AbortSignal.timeout(20000) });
      if (response.status === 429 || response.status === 503) {
        await sleep(1500 * attempt);
        continue;
      }
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      return await response.json();
    } catch (error) {
      if (attempt === tries) return { error: String(error.message ?? error) };
      await sleep(900 * attempt);
    }
  }
  return { error: "rate limited" };
}

const results = [];
let cursor = 0;
async function worker() {
  while (cursor < candidates.length) {
    const candidate = candidates[cursor++];
    await sleep(120);
    const search = await getJson(`https://registry.npmjs.org/-/v1/search?text=${encodeURIComponent(candidate.q)}&size=30`);
    const packages = (search.objects ?? []).map((object) => object.package ?? {});
    const matcher = new RegExp(`(^|[^a-z0-9])(?:${candidate.tokens.map(escape).join("|")})([^a-z0-9]|$)`, "i");
    const nameMatches = packages.filter((pkg) => matcher.test(pkg.name ?? ""));
    const parsers = nameMatches.filter((pkg) => parserWord.test(`${pkg.name} ${pkg.description ?? ""}`));

    const probes = [];
    for (const token of candidate.tokens.slice(0, 1)) {
      for (const name of [token, `${token}-parser`, `parse-${token}`]) {
        const response = await fetch(`https://registry.npmjs.org/${encodeURIComponent(name)}`, { method: "HEAD", signal: AbortSignal.timeout(10000) }).catch(() => null);
        if (response?.status === 200) probes.push(name);
        await sleep(60);
      }
    }

    const registry = await getJson(`https://registry.modelcontextprotocol.io/v0/servers?search=${encodeURIComponent(candidate.q)}&limit=30`);
    const servers = (registry.servers ?? []).map((entry) => entry.server ?? entry);
    const mcpNames = servers.map((server) => server.name ?? "").filter((name) => matcher.test(name));

    results.push({
      ...candidate,
      npmMatches: nameMatches.length,
      npmParsers: parsers.slice(0, 5).map((pkg) => pkg.name),
      npmTop: packages.slice(0, 4).map((pkg) => pkg.name),
      probes: [...new Set(probes)],
      mcpNames: [...new Set(mcpNames)].slice(0, 4),
      npmError: search.error ?? null,
      mcpError: registry.error ?? null,
    });
  }
}
await Promise.all(Array.from({ length: 3 }, worker));
results.sort((a, b) => a.domain.localeCompare(b.domain) || a.id.localeCompare(b.id));

const clean = results.filter((row) => row.npmParsers.length === 0 && row.mcpNames.length === 0 && !row.npmError);
const partial = results.filter((row) => !clean.includes(row) && (row.npmParsers.length > 0 || row.probes.length > 0));

const fs = await import("node:fs");
fs.writeFileSync("reports/more-gaps-2026-11-13.json", JSON.stringify({ scannedAt: "2026-11-13", results }, null, 2));

const lines = [
  "# What else is missing — third scan",
  "",
  "Scanned: 2026-11-13",
  `Candidates: ${results.length}`,
  "",
  "## No dedicated parser and no matching MCP",
  "",
  "| Format | Domain | Ext | Why it matters | npm | MCP |",
  "|---|---|---|---|---|---|",
  ...clean.map((row) => `| **${row.id}** | ${row.domain} | \`${row.ext}\` | ${row.note} | ${row.npmTop.length ? "unrelated: " + row.npmTop.join(", ") : "0 matches"} | none |`),
  "",
  "## Already covered (dropped)",
  "",
  ...partial.map((row) => `- **${row.id}** — parsers: ${row.npmParsers.join(", ") || "none"}${row.probes.length ? "; packages: " + row.probes.join(", ") : ""}${row.mcpNames.length ? "; MCP: " + row.mcpNames.join(", ") : ""}`),
  "",
  "## Limits",
  "",
  "- npm search plus exact probes only; private packages may exist.",
  "- MCP registry search matches server names.",
  "- No ranking here; candidates were chosen across domains.",
  "",
];
fs.writeFileSync("reports/more-gaps-2026-11-13.md", lines.join("\n"));

console.log(`candidates=${results.length} clean=${clean.length} partial=${partial.length}`);
for (const row of results) {
  console.log(
    `${clean.includes(row) ? "GAP " : "have"} ${row.id.padEnd(13)} npm=${String(row.npmMatches).padStart(2)} pars=${row.npmParsers.length} probe=${row.probes.length} mcp=${row.mcpNames.length} | ${row.npmParsers.join(", ").slice(0, 50)}`,
  );
}
const errors = results.filter((row) => row.npmError || row.mcpError);
console.log(`errors=${errors.length}`, errors.slice(0, 4).map((row) => `${row.id}:${row.npmError || row.mcpError}`).join(" "));

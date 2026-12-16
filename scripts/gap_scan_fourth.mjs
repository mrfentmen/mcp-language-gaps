// Fourth gap scan: fresh text formats outside the 126 built servers.
// Writes reports/fourth-gaps-2026-11-13.json and .md

const candidates = [
  { id: "gff3", q: "gff3", tokens: ["gff3"], domain: "Genomics", ext: ".gff3", note: "gene annotations" },
  { id: "gtf", q: "gtf gene", tokens: ["gtf"], domain: "Genomics", ext: ".gtf", note: "gene transfer format" },
  { id: "fasta", q: "fasta", tokens: ["fasta"], domain: "Bioinformatics", ext: ".fasta", note: "sequence records" },
  { id: "fastq", q: "fastq", tokens: ["fastq"], domain: "Bioinformatics", ext: ".fastq", note: "sequencing reads" },
  { id: "sbml", q: "sbml", tokens: ["sbml"], domain: "Systems bio", ext: ".sbml", note: "systems biology models" },
  { id: "pdb", q: "pdb protein", tokens: ["pdb"], domain: "Structural bio", ext: ".pdb", note: "protein structures" },
  { id: "votable", q: "votable", tokens: ["votable"], domain: "Astronomy", ext: ".vot", note: "astronomy tables" },
  { id: "gedcom", q: "gedcom", tokens: ["gedcom"], domain: "Genealogy", ext: ".ged", note: "family trees" },
  { id: "jats", q: "jats", tokens: ["jats"], domain: "Publishing", ext: ".xml", note: "journal articles" },
  { id: "tei", q: "tei xml", tokens: ["tei"], domain: "Humanities", ext: ".tei", note: "text encoding" },
  { id: "alto", q: "alto xml ocr", tokens: ["alto"], domain: "OCR", ext: ".xml", note: "OCR page layout" },
  { id: "marc21", q: "marc21", tokens: ["marc21", "marc"], domain: "Library", ext: ".mrc", note: "catalog records" },
  { id: "mods", q: "mods xml", tokens: ["mods"], domain: "Library", ext: ".xml", note: "bibliographic metadata" },
  { id: "onix", q: "onix xml book", tokens: ["onix"], domain: "Publishing", ext: ".xml", note: "book metadata" },
  { id: "iso20022", q: "iso20022", tokens: ["iso20022"], domain: "Finance", ext: ".xml", note: "payments messages" },
  { id: "camt", q: "camt.053", tokens: ["camt"], domain: "Finance", ext: ".xml", note: "bank statements" },
  { id: "nacha", q: "nacha ach", tokens: ["nacha"], domain: "Finance", ext: ".ach", note: "ACH batches" },
  { id: "qif", q: "qif finance", tokens: ["qif"], domain: "Finance", ext: ".qif", note: "Quicken interchange" },
  { id: "ofx", q: "ofx finance", tokens: ["ofx"], domain: "Finance", ext: ".ofx", note: "bank downloads" },
  { id: "beancount", q: "beancount", tokens: ["beancount"], domain: "Accounting", ext: ".beancount", note: "plain text books" },
  { id: "hcl", q: "hcl terraform", tokens: ["hcl"], domain: "Config", ext: ".hcl", note: "Terraform config" },
  { id: "nix", q: "nix language", tokens: ["nix"], domain: "Config", ext: ".nix", note: "Nix expressions" },
  { id: "cmake", q: "cmake", tokens: ["cmake"], domain: "Build", ext: "CMakeLists.txt", note: "CMake build files" },
  { id: "meson", q: "meson build", tokens: ["meson"], domain: "Build", ext: "meson.build", note: "Meson builds" },
  { id: "protobuf", q: "protobuf", tokens: ["protobuf", "proto"], domain: "IDL", ext: ".proto", note: "Protocol Buffers" },
  { id: "thrift", q: "thrift idl", tokens: ["thrift"], domain: "IDL", ext: ".thrift", note: "Thrift services" },
  { id: "smithy", q: "smithy idl", tokens: ["smithy"], domain: "IDL", ext: ".smithy", note: "Smithy services" },
  { id: "asyncapi", q: "asyncapi", tokens: ["asyncapi"], domain: "API", ext: ".yaml", note: "event APIs" },
  { id: "yara", q: "yara rules", tokens: ["yara"], domain: "Security", ext: ".yar", note: "detection rules" },
  { id: "zeek", q: "zeek logs", tokens: ["zeek"], domain: "Security", ext: ".log", note: "network logs" },
  { id: "snort", q: "snort rules", tokens: ["snort"], domain: "Security", ext: ".rules", note: "IDS rules" },
  { id: "ldif", q: "ldif", tokens: ["ldif"], domain: "Directory", ext: ".ldif", note: "LDAP entries" },
  { id: "vcard", q: "vcard", tokens: ["vcard"], domain: "Contacts", ext: ".vcf", note: "contact cards" },
  { id: "icalendar", q: "icalendar", tokens: ["icalendar", "ics"], domain: "Calendar", ext: ".ics", note: "calendar events" },
  { id: "eml", q: "eml email", tokens: ["eml"], domain: "Email", ext: ".eml", note: "email messages" },
  { id: "pgn", q: "pgn chess", tokens: ["pgn"], domain: "Chess", ext: ".pgn", note: "chess games" },
  { id: "fen", q: "fen chess", tokens: ["fen"], domain: "Chess", ext: ".fen", note: "board positions" },
  { id: "abc-notation", q: "abc notation music", tokens: ["abc notation"], domain: "Music", ext: ".abc", note: "folk tunes" },
  { id: "lilypond", q: "lilypond", tokens: ["lilypond"], domain: "Music", ext: ".ly", note: "engraved scores" },
  { id: "chordpro", q: "chordpro", tokens: ["chordpro"], domain: "Music", ext: ".cho", note: "chords and lyrics" },
  { id: "humdrum", q: "humdrum kern", tokens: ["humdrum", "kern"], domain: "Music", ext: ".krn", note: "humdrum scores" },
  { id: "sfd", q: "sfd fontforge", tokens: ["sfd"], domain: "Fonts", ext: ".sfd", note: "FontForge sources" },
  { id: "afm", q: "afm font metrics", tokens: ["afm"], domain: "Fonts", ext: ".afm", note: "font metrics" },
  { id: "fea", q: "opentype feature", tokens: ["fea"], domain: "Fonts", ext: ".fea", note: "OpenType features" },
  { id: "gcode", q: "gcode", tokens: ["gcode"], domain: "Fabrication", ext: ".gcode", note: "machine tool paths" },
  { id: "iges", q: "iges", tokens: ["iges"], domain: "CAD", ext: ".igs", note: "CAD exchange" },
  { id: "gerber", q: "gerber pcb", tokens: ["gerber"], domain: "PCB", ext: ".gbr", note: "PCB layers" },
  { id: "excellon", q: "excellon drill", tokens: ["excellon"], domain: "PCB", ext: ".drl", note: "drill files" },
  { id: "ipc2581", q: "ipc2581", tokens: ["ipc2581"], domain: "PCB", ext: ".xml", note: "PCB product data" },
  { id: "ifc", q: "ifc building", tokens: ["ifc"], domain: "AEC", ext: ".ifc", note: "BIM models" },
  { id: "scl", q: "iec 61850 scl", tokens: ["scl"], domain: "Power", ext: ".scd", note: "substation config" },
  { id: "nodeset", q: "opc ua nodeset", tokens: ["nodeset"], domain: "Industrial", ext: ".xml", note: "OPC UA address space" },
  { id: "ldf", q: "lin description", tokens: ["ldf"], domain: "Automotive", ext: ".ldf", note: "LIN networks" },
  { id: "arinc424", q: "arinc 424", tokens: ["arinc424", "arinc 424"], domain: "Aviation", ext: ".txt", note: "navigation data" },
  { id: "s1000d", q: "s1000d", tokens: ["s1000d"], domain: "Defense", ext: ".xml", note: "technical publications" },
  { id: "metar", q: "metar", tokens: ["metar"], domain: "Weather", ext: ".metar", note: "weather reports" },
  { id: "kml", q: "kml", tokens: ["kml"], domain: "Geospatial", ext: ".kml", note: "map overlays" },
  { id: "gpx", q: "gpx", tokens: ["gpx"], domain: "Geospatial", ext: ".gpx", note: "GPS tracks" },
  { id: "cityjson", q: "cityjson", tokens: ["cityjson"], domain: "Geospatial", ext: ".json", note: "3D city models" },
  { id: "wkt", q: "wkt geometry", tokens: ["wkt"], domain: "Geospatial", ext: ".wkt", note: "geometry text" },
  { id: "geojson", q: "geojson", tokens: ["geojson"], domain: "Geospatial", ext: ".geojson", note: "vector features" },
  { id: "fountain", q: "fountain screenplay", tokens: ["fountain"], domain: "Screenplay", ext: ".fountain", note: "plain text scripts" },
  { id: "fdx", q: "final draft fdx", tokens: ["fdx"], domain: "Screenplay", ext: ".fdx", note: "Final Draft scripts" },
  { id: "webvtt", q: "webvtt", tokens: ["webvtt"], domain: "Subtitles", ext: ".vtt", note: "web captions" },
  { id: "ttml", q: "ttml", tokens: ["ttml"], domain: "Subtitles", ext: ".ttml", note: "timed text" },
  { id: "srt", q: "srt subtitles", tokens: ["srt"], domain: "Subtitles", ext: ".srt", note: "subtitle tracks" },
  { id: "prometheus", q: "prometheus exposition", tokens: ["prometheus"], domain: "Monitoring", ext: ".txt", note: "metrics exposition" },
  { id: "osm", q: "openstreetmap xml", tokens: ["osm"], domain: "Geospatial", ext: ".osm", note: "OSM extracts" },
  { id: "xyz", q: "xyz molecule", tokens: ["xyz"], domain: "Chemistry", ext: ".xyz", note: "atom coordinates" },
  { id: "sdf", q: "sdf molecule", tokens: ["sdf"], domain: "Chemistry", ext: ".sdf", note: "structure records" },
  { id: "smiles", q: "smiles molecule", tokens: ["smiles"], domain: "Chemistry", ext: ".smi", note: "molecule strings" },
  { id: "rinex", q: "rinex", tokens: ["rinex"], domain: "GNSS", ext: ".rnx", note: "satellite observations" },
  { id: "beerxml", q: "beerxml", tokens: ["beerxml"], domain: "Craft", ext: ".xml", note: "recipes" },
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
    await sleep(100);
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
        await sleep(50);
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
const have = results.filter((row) => !clean.includes(row));

const fs = await import("node:fs");
fs.writeFileSync("reports/fourth-gaps-2026-11-13.json", JSON.stringify({ scannedAt: "2026-11-13", results }, null, 2));

const lines = [
  "# What else is missing — fourth scan",
  "",
  "Scanned: 2026-11-13",
  `Candidates: ${results.length}`,
  `Clean gaps: ${clean.length}`,
  "",
  "## Clean gaps (no dedicated parser, no matching MCP)",
  "",
  "| Format | Domain | Ext | Why it matters | npm result |",
  "|---|---|---|---|---|",
  ...clean.map(
    (row) =>
      `| **${row.id}** | ${row.domain} | \`${row.ext}\` | ${row.note} | ${row.npmTop.length ? "name collisions: " + row.npmTop.slice(0, 3).join(", ") : "0 matches"} |`,
  ),
  "",
  "## Already covered (dropped)",
  "",
  ...have.map(
    (row) =>
      `- **${row.id}** — parsers: ${row.npmParsers.join(", ") || "none"}${row.probes.length ? "; packages: " + row.probes.join(", ") : ""}${row.mcpNames.length ? "; MCP: " + row.mcpNames.join(", ") : ""}`,
  ),
  "",
  "## Limits",
  "",
  "- npm search plus exact probes only; private packages may exist.",
  "- MCP registry search matches server names.",
  "- A clean row still needs a manual check that the format has a stable text layout.",
  "",
];
fs.writeFileSync("reports/fourth-gaps-2026-11-13.md", lines.join("\n"));

console.log(`candidates=${results.length} clean=${clean.length} have=${have.length}`);
for (const row of results) {
  console.log(
    `${clean.includes(row) ? "GAP " : "have"} ${row.id.padEnd(13)} npm=${String(row.npmMatches).padStart(2)} pars=${row.npmParsers.length} probe=${row.probes.length} mcp=${row.mcpNames.length} | ${row.npmParsers.join(", ").slice(0, 40)}`,
  );
}
console.log(`errors=${results.filter((row) => row.npmError || row.mcpError).length}`);

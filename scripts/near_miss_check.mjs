// Deep check of near-miss formats: MEI, MOL2, OME-TIFF, CML, MRC, EBU STL, AIDX.
// Writes reports/near-miss-check-2026-11-13.json

const targets = [
  { id: "mei", queries: ["mei music", "mei encoding"], tokens: ["mei"], probes: ["mei", "mei-parser", "meijs", "verovio"] },
  { id: "mol2", queries: ["mol2", "mol2 parser"], tokens: ["mol2"], probes: ["mol2", "mol2-parser", "3dmol"] },
  { id: "ome-tiff", queries: ["ome-tiff", "ome tiff"], tokens: ["ome-tiff", "ometiff"], probes: ["ome-tiff", "ometiff", "geotiff"] },
  { id: "cml", queries: ["chemical markup language", "cml chemistry"], tokens: ["cml"], probes: ["cml", "cml-parser", "chemicalml"] },
  { id: "mrc", queries: ["mrc cryo-em", "mrcfile"], tokens: ["mrc", "mrcfile"], probes: ["mrc", "mrcfile", "mrc-parser"] },
  { id: "ebu-stl", queries: ["ebu stl", "stl subtitle"], tokens: ["ebu-stl", "ebustl"], probes: ["ebu-stl", "ebustl", "stl-parser"] },
  { id: "aidx", queries: ["aidx airline", "iata aidx"], tokens: ["aidx"], probes: ["aidx", "aidx-parser"] },
];

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const escape = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const parserWord = /(pars|read|decod|encod|convert|load|validat|serializ|tokeniz|render|format)/i;

async function getJson(url, tries = 4) {
  for (let attempt = 1; attempt <= tries; attempt++) {
    try {
      const response = await fetch(url, { headers: { "user-agent": "mcp-near-miss" }, signal: AbortSignal.timeout(20000) });
      if (response.status === 429 || response.status === 503) {
        await sleep(1200 * attempt);
        continue;
      }
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      return await response.json();
    } catch (error) {
      if (attempt === tries) return { error: String(error.message ?? error) };
      await sleep(700 * attempt);
    }
  }
  return { error: "rate limited" };
}

const results = [];
for (const target of targets) {
  const packages = new Map();
  for (const query of target.queries) {
    const search = await getJson(`https://registry.npmjs.org/-/v1/search?text=${encodeURIComponent(query)}&size=40`);
    for (const object of search.objects ?? []) {
      const pkg = object.package ?? {};
      if (!pkg.name) continue;
      const matcher = new RegExp(`(^|[^a-z0-9])(?:${target.tokens.map(escape).join("|")})([^a-z0-9]|$)`, "i");
      if (matcher.test(pkg.name)) packages.set(pkg.name, { name: pkg.name, description: pkg.description ?? "", version: pkg.version ?? "" });
    }
    await sleep(350);
  }
  const probes = [];
  for (const name of target.probes) {
    const response = await fetch(`https://registry.npmjs.org/${encodeURIComponent(name)}`, { method: "HEAD", signal: AbortSignal.timeout(10000) }).catch(() => null);
    if (response?.status === 200) {
      let description = "";
      const body = await fetch(`https://registry.npmjs.org/${encodeURIComponent(name)}/latest`, { signal: AbortSignal.timeout(10000) }).catch(() => null);
      if (body?.ok) {
        const latest = await body.json().catch(() => ({}));
        description = latest.description ?? "";
      }
      probes.push({ name, description });
    }
    await sleep(120);
  }
  const registry = await getJson(`https://registry.modelcontextprotocol.io/v0/servers?search=${encodeURIComponent(target.queries[0])}&limit=30`);
  const servers = (registry.servers ?? []).map((entry) => entry.server ?? entry);
  const mcpNames = servers.map((server) => server.name ?? "").filter((name) => new RegExp(target.tokens.map(escape).join("|"), "i").test(name));
  const list = [...packages.values()].map((pkg) => ({ ...pkg, parser: parserWord.test(`${pkg.name} ${pkg.description}`) }));
  results.push({ id: target.id, packages: list, parsers: list.filter((pkg) => pkg.parser).map((pkg) => pkg.name), probes, mcpNames: [...new Set(mcpNames)].slice(0, 5), mcpError: registry.error ?? null });
  console.log(`\n## ${target.id} — packages=${list.length} parsers=${list.filter((pkg) => pkg.parser).length} mcp=${mcpNames.length}`);
  for (const pkg of list.slice(0, 8)) console.log(`  ${pkg.parser ? "*" : " "} ${pkg.name} :: ${pkg.description.slice(0, 70)}`);
  for (const probe of probes) console.log(`  probe ${probe.name} :: ${probe.description.slice(0, 70)}`);
  if (mcpNames.length) console.log(`  mcp: ${mcpNames.slice(0, 5).join(", ")}`);
}

const fs = await import("node:fs");
fs.writeFileSync("reports/near-miss-check-2026-11-13.json", JSON.stringify({ checkedAt: "2026-11-13", results }, null, 2));

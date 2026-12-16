import fs from "node:fs";

const data = JSON.parse(fs.readFileSync("reports/more-gaps-2026-11-13.json", "utf8"));
const coveredByProbe = {
  mdf4: "@voltex-viewer/mdf-reader (MDF reader)",
  flatgeobuf: "flatgeobuf (official library)",
};

const clean = data.results.filter(
  (row) => row.npmParsers.length === 0 && row.mcpNames.length === 0 && !row.npmError && !coveredByProbe[row.id],
);
const have = data.results.filter((row) => !clean.includes(row));

const known = [
  ["CML", "Chemistry", ".cml", "no chemistry parser; npm cml is Component Markup Language"],
  ["AIDX", "Travel", ".xml", "npm aidx is an LLM CLI"],
  ["MRC", "Bioimaging", ".mrc", "npm mrc parses workout files"],
  ["EBU STL", "Media", ".stl", "npm stl-parser handles 3D meshes"],
];

const cleanRows = clean.map((row) => {
  const npm = row.npmTop.length > 0 ? `name collisions only: ${row.npmTop.slice(0, 3).join(", ")}` : "0 matches";
  return `| **${row.id}** | ${row.domain} | \`${row.ext}\` | ${row.note} | ${npm} |`;
});
const knownRows = known.map((item) => `| **${item[0]}** | ${item[1]} | \`${item[2]}\` | ${item[3]} |`);

const coveredRows = have.map((row) => {
  let detail = coveredByProbe[row.id];
  if (!detail) {
    detail = [row.npmParsers.join(", "), row.probes.join(", "), row.mcpNames.join(", ")].filter(Boolean).join("; ");
  }
  if (!detail) detail = "other tooling found";
  return `- **${row.id}** — ${detail}`;
});

const lines = [
  "# What else is missing — third scan",
  "",
  "Scanned: 2026-11-13",
  `Candidates: ${data.results.length}`,
  `Clean gaps in this scan: ${clean.length}`,
  `Total still missing (this scan + known near misses): ${clean.length + known.length}`,
  "",
  "## New gaps (no dedicated parser, no matching MCP)",
  "",
  "| Format | Domain | Ext | Why it matters | npm result |",
  "|---|---|---|---|---|",
  ...cleanRows,
  "",
  "## Known gaps from the near-miss check",
  "",
  "| Format | Domain | Ext | Why it is still open |",
  "|---|---|---|---|",
  ...knownRows,
  "",
  "## Partial (something adjacent exists)",
  "",
  "- MEI — plugin imports it, `verovio` renders it, no standalone parser.",
  "- MOL2 — `3dmol` reads it inside a viewer.",
  "- OME-TIFF — `@vitessce/ome-tiff` reads it, no general parser.",
  "- Genome BCF — npm `bcf` hits are BIM Collaboration Format, not genomic BCF.",
  "- Cinema DCP — npm `dcp` hits are editor plugins, not digital cinema packages.",
  "- PLINK — npm `plink` is peer-to-peer browser connections.",
  "- XPS, SDC, UPF, ATML, WGL, AL3 — package names collide with unrelated tools.",
  "",
  "## Checked and covered (dropped)",
  "",
  ...coveredRows,
  "",
  "## Limits",
  "",
  "- npm search plus exact probes only; private packages may exist.",
  "- Some format names collide with unrelated packages; those rows were checked by description.",
  "- MCP registry search matches server names.",
  "",
];

fs.writeFileSync("reports/more-gaps-2026-11-13.md", lines.join("\n"));
console.log(`scan_clean=${clean.length} known=${known.length} total=${clean.length + known.length}`);
console.log(`new: ${clean.map((row) => row.id).join(" ")}`);

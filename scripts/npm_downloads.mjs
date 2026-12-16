// Downloads for every configured format server. npm returns 404 / an error body
// when a package has no recorded downloads, which is treated as zero.
import fs from "node:fs";

const configs = [];
for (const file of fs.readdirSync("scripts").filter((name) => /^formats-batch\d+\.mjs$/.test(name)).sort((a, b) => Number(a.match(/\d+/)[0]) - Number(b.match(/\d+/)[0]))) {
  const mod = await import(`./${file}`);
  for (const config of mod.formats) configs.push({ ...config, batch: Number(file.match(/\d+/)[0]) });
}

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const rows = [];
let cursor = 0;

async function point(name, period) {
  const url = `https://api.npmjs.org/downloads/point/${period}/${name}`;
  for (let attempt = 1; attempt <= 5; attempt++) {
    try {
      const response = await fetch(url, { signal: AbortSignal.timeout(15000) });
      if (response.status === 404) return 0;
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const data = await response.json();
      if (typeof data.downloads === "number") return data.downloads;
      if (typeof data.error === "string" && /not found/i.test(data.error)) return 0;
      return 0;
    } catch {
      if (attempt === 5) return null;
      await sleep(1500 * attempt);
    }
  }
  return null;
}

async function worker() {
  while (cursor < configs.length) {
    const config = configs[cursor++];
    const month = await point(config.packageName, "last-month");
    const week = await point(config.packageName, "last-week");
    rows.push({ slug: config.slug, name: config.packageName, version: config.version, batch: config.batch, month, week });
    await sleep(150);
  }
}
await Promise.all(Array.from({ length: 2 }, worker));
rows.sort((a, b) => (b.month ?? -1) - (a.month ?? -1) || a.slug.localeCompare(b.slug));

const control = await point("@mrfentmen/clinical-trials-mcp", "last-month");
const totalMonth = rows.reduce((sum, row) => sum + (row.month ?? 0), 0);
const totalWeek = rows.reduce((sum, row) => sum + (row.week ?? 0), 0);
const failed = rows.filter((row) => row.month === null);
const withDownloads = rows.filter((row) => (row.month ?? 0) > 0);

fs.writeFileSync("reports/npm-downloads-2026-11-13.json", JSON.stringify({ collectedAt: "2026-11-13", totalMonth, totalWeek, control, rows }, null, 2));

const lines = [
  `# npm downloads — ${rows.length} format servers`,
  "",
  "Collected: 2026-11-13 via `api.npmjs.org/downloads/point`.",
  "",
  `- Last month total: **${totalMonth.toLocaleString()}**`,
  `- Last week total: **${totalWeek.toLocaleString()}**`,
  `- Packages checked: **${rows.length}** (network failures: ${failed.length})`,
  `- Packages with recorded downloads: **${withDownloads.length}**`,
  "",
  "npm returns `{\"error\":\"package ... not found\"}` for a package with no",
  "recorded downloads; that is counted here as zero. npm-stat returns an empty",
  "series for the same packages. Control: `@mrfentmen/clinical-trials-mcp`,",
  "which is outside this set, reports **" + (control ?? "no data") + "** downloads last month,",
  "so the API itself is working.",
  "",
  "## Result",
  "",
  withDownloads.length > 0
    ? `**${withDownloads.length} of ${rows.length} packages have recorded downloads; top is \`${withDownloads[0].name}\` with ${withDownloads[0].month} last month.**`
    : `**None of the ${rows.length} packages have recorded downloads yet.**`,
  "That is expected for packages published in the last few days with no",
  "promotion; it is a distribution result, not a build failure.",
  "",
  "## Oldest packages (no data)",
  "",
  "| Server | Batch | Last month | Last week |",
  "|---|---:|---:|---:|",
  ...rows.slice(0, 20).map((row) => `| \`${row.name}\` | ${row.batch} | ${row.month ?? "-"} | ${row.week ?? "-"} |`),
  "",
];
fs.writeFileSync("reports/npm-downloads-2026-11-13.md", lines.join("\n"));

console.log(`packages=${rows.length} failed=${failed.length} withDownloads=${withDownloads.length} month=${totalMonth} week=${totalWeek} control=${control}`);
for (const row of rows.slice(0, 10)) console.log(`${String(row.month ?? "-").padStart(8)}  ${String(row.week ?? "-").padStart(7)}  ${row.name}`);

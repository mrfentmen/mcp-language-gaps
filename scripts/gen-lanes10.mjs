import fs from "fs";
const built = new Set(fs.readFileSync("/tmp/built-all.txt", "utf8").split("\n").map(s => s.trim()).filter(Boolean));
const blocked = ["ebook", "cheat", "-pot-"];
const L = [
 ["dev", "Software & DevOps", ["git-workflow", "code-review", "bug-triage", "deploy-pipeline", "env-config", "api-test", "db-migrate", "log-monitor", "uptime-check", "feature-flag", "doc-site", "release-notes"]],
 ["sec", "Security & Privacy", ["password-manager", "two-factor", "breach-check", "vpn-setup", "backup-plan", "id-guard", "scam-call", "phishing-quiz", "permission-audit", "kids-online", "wifi-secure", "shred-dispose"]],
 ["sci", "Science & Lab", ["lab-journal", "experiment-plan", "microscope-slide", "field-sample", "citation-list", "dataset-clean", "survey-design", "peer-review", "science-fair", "rock-identify", "star-gaze", "weather-balloon"]],
 ["music", "Music & Audio", ["music-studio", "guitar-practice", "piano-lesson", "drum-loop", "vocal-warmup", "song-write", "mix-master", "sample-pack", "band-rehearse", "concert-setup", "vinyl-collect", "ear-train"]],
 ["video", "Video & Creator", ["youtube-plan", "podcast-edit", "livestream-setup", "shorts-idea", "thumbnail-test", "sponsor-deal", "content-calendar", "clip-caption", "audience-grow", "gear-kit", "studio-light", "voice-over"]],
];
const A = [["Tracker", "tracking status and progress"], ["Compare", "comparing options side by side"], ["Guide", "step-by-step guidance"], ["Checklist", "checklists for getting it right"], ["Audit", "auditing readiness and compliance"]];
const out = [];
for (const [laneId, lane, fams] of L) for (const fam of fams) for (const [angle, what] of A) {
  const name = `${fam}-${angle.toLowerCase()}-mcp`;
  if (built.has(name) || out.some(e => e.name === name)) { console.log("COLLISION:" + name); continue; }

  if (blocked.some(w => name.includes(w))) { console.log("BLOCKED:" + name); continue; }
  const concept = `${fam.replace(/-/g, " ")} ${angle.toLowerCase()}`;
  out.push({ name, lane, laneId, angle, concept, summary: `MCP server for ${what} around ${concept}`, source: "gap-lanes10", labels: [laneId, angle.toLowerCase(), fam, "mcp"] });
}
fs.writeFileSync("data/mcp-gap-lanes10-queue.json", JSON.stringify(out, null, 1));
console.log("lanes10 queue entries: " + out.length);

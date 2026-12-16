#!/usr/bin/env python3
"""Render README.md from data/languages.json."""

from __future__ import annotations

import json
import math
from collections import Counter
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DATA = ROOT / "data"


def md(value: str) -> str:
    return (value or "").replace("|", "\\|").replace("\n", " ").strip()


def ext_text(row: dict) -> str:
    values = row.get("extensions") or []
    return ", ".join(values[:4]) + (" …" if len(values) > 4 else "") if values else "—"


def main() -> None:
    rows = json.loads((DATA / "languages.json").read_text(encoding="utf-8"))
    rows.sort(key=lambda row: row["name"].lower())
    by_status = {status: [row for row in rows if row["status"] == status] for status in
                 ("covered", "partial", "candidate", "missing")}
    counts = Counter(row["status"] for row in rows)
    total = len(rows)
    not_covered = total - counts["covered"]
    lsp_only = sum(1 for row in rows if row["lsp"] and row["status"] == "partial")

    lines: list[str] = []
    add = lines.append

    add("# Programming languages without a dedicated MCP server")
    add("")
    add(f"**Desk-check date:** 2026-11-07  ")
    add(f"**Languages checked:** {total}  ")
    add(f"**Verified dedicated MCP:** {counts['covered']}  ")
    add(f"**Generic LSP only:** {counts['partial']}  ")
    add(f"**Possible match, needs review:** {counts['candidate']}  ")
    add(f"**No MCP found:** {counts['missing']}  ")
    add(f"**Not covered by a verified dedicated MCP:** **{not_covered}**")
    add("")
    add("The short answer: **hundreds of languages still have no dedicated MCP server.**")
    add("Most of them are small, old, niche, or domain-specific languages. That is the gap.")
    add("")
    add("## What this is")
    add("")
    add("This is a coverage register, not a claim that every language has been searched forever.")
    add("It checks one language list against five large MCP catalogs:")
    add("")
    add("- GitHub Linguist `languages.yml` — 569 programming languages")
    add("- Official MCP Registry — 9,298 current server names after version dedupe")
    add("- mcpHQ — 707 curated servers")
    add("- punkpeye awesome-mcp-servers — about 5,000 listed servers")
    add("- This project's published MCP index — 1,114 packages")
    add("")
    add("Total searchable documents: **15,747**.")
    add("")
    add("## Status meanings")
    add("")
    add("| Status | Meaning |")
    add("| --- | --- |")
    add("| **covered** | A real MCP server for that language was found and checked. |")
    add("| **partial** | A generic LSP bridge exists, but no dedicated language MCP was found. |")
    add("| **candidate** | A name match exists, but it is not confirmed as a language MCP. |")
    add("| **missing** | No dedicated MCP and no generic LSP found in the checked catalogs. |")
    add("")
    add("`partial` is still a gap. A generic LSP gives code intelligence. It usually does not")
    add("give build, test, package, format, lint, run, or project-scaffold tools.")
    add("")
    add("## Covered languages")
    add("")
    add("These are the languages with a dedicated MCP that was checked by hand.")
    add("")
    add("| Language | Evidence |")
    add("| --- | --- |")
    for row in by_status["covered"]:
        add(f"| **{md(row['name'])}** | {md(row['evidence'])} |")
    add("")
    add(f"That is only **{counts['covered']} of {total}** languages. The rest need work.")
    add("")
    add("## Missing languages")
    add("")
    add(f"These **{counts['missing']}** languages had no dedicated MCP and no generic LSP")
    add("in the checked catalogs. Search these first if you want new MCP projects.")
    add("")
    add("| Language | Extensions | LSP? | Closest name match |")
    add("| --- | --- | --- | --- |")
    for row in by_status["missing"]:
        top = row.get("top_match") or {}
        collision = row["evidence"].startswith("name collision")
        match = "—" if collision or not top else f"{md(top['name'])} ({md(top['source'])})"
        add(f"| {md(row['name'])} | {md(ext_text(row))} | {'yes' if row['lsp'] else 'no'} | {match} |")
    add("")
    add("## Generic LSP only")
    add("")
    add(f"These **{counts['partial']}** languages have some LSP support, but no dedicated")
    add("language MCP was found. A generic LSP bridge can read code, but it cannot build,")
    add("test, package, format, lint, or run the language on its own.")
    add("")
    add("| Language | Extensions | Notes |")
    add("| --- | --- | --- |")
    for row in by_status["partial"]:
        add(f"| {md(row['name'])} | {md(ext_text(row))} | {md(row['evidence'])} |")
    add("")
    add("## Candidates to review")
    add("")
    add(f"These **{counts['candidate']}** names look relevant, but they were not confirmed.")
    add("Do not count them as covered until a human opens the server and checks its tools.")
    add("")
    add("| Language | Possible server | Source | Score |")
    add("| --- | --- | --- | --- |")
    for row in by_status["candidate"]:
        top = row.get("top_match") or {}
        add(
            f"| {md(row['name'])} | {md(top.get('name', '—'))} | "
            f"{md(top.get('source', '—'))} | {top.get('score', '—')} |"
        )
    add("")
    add("## 20 verification tasks")
    add("")
    add("Each task is a batch you can finish in one sitting. For every language, search:")
    add("")
    add("1. Official registry: `https://registry.modelcontextprotocol.io/v0/servers?search=<language>&limit=100`")
    add("2. npm: `npm search \"<language> mcp\" --json`")
    add("3. GitHub: `gh search repos \"<language> mcp\" --limit 20`")
    add("4. The language's own org/repo for an official MCP or LSP bridge")
    add("")
    add("Record the server URL, its tools, and whether it is dedicated or generic. Change the")
    add("status only after opening the server. A name in a catalog is not proof.")
    add("")

    missing = by_status["missing"]
    batch_count = 18
    batch_size = max(1, math.ceil(len(missing) / batch_count))
    batches = [missing[i:i + batch_size] for i in range(0, len(missing), batch_size)]
    while len(batches) < batch_count:
        batches.append([])

    add("| Task | Scope | Count | Languages |")
    add("| --- | --- | ---: | --- |")
    for index, batch in enumerate(batches, start=1):
        names = ", ".join(row["name"] for row in batch) if batch else "—"
        add(f"| **T{index:02d}** | Missing batch {index} | {len(batch)} | {md(names)} |")
    candidate_names = ", ".join(row["name"] for row in by_status["candidate"]) or "—"
    add(f"| **T19** | Verify candidate matches | {counts['candidate']} | {md(candidate_names)} |")
    partial_names = ", ".join(row["name"] for row in by_status["partial"]) or "—"
    add(f"| **T20** | Check for dedicated MCP beyond generic LSP | {counts['partial']} | {md(partial_names)} |")
    add("")
    add("### Task output")
    add("")
    add("For each language, write one row:")
    add("")
    add("```text")
    add("language | status | server URL | dedicated? | tools | checked by | date")
    add("```")
    add("")
    add("Then update `data/gaps.csv` and rerun:")
    add("")
    add("```bash")
    add("python3 scripts/build_gap_data.py")
    add("python3 scripts/build_report.py")
    add("```")
    add("")
    add("## Limits")
    add("")
    add("- The official registry snapshot stopped at 25,000 entries. It is large, not complete.")
    add("- A GitHub-only server may be absent from every catalog. `missing` means **not found here**.")
    add("- The mcpHQ `language` field describes how a server is written, not what it supports.")
    add("- Short names (`C`, `R`, `D`, `V`, `J`, `K`, `Q`) need special handling to avoid false hits.")
    add("- Name collisions are common. Apex, Roc, Carbon, ZAP, and Lasso all had fake matches.")
    add("- A generic LSP is useful, but it is not a full language MCP. It stays `partial`.")
    add("- No claim is made that a language is impossible or useless. This is a build queue.")
    add("")
    add("## Files")
    add("")
    add("- `data/languages.yml` — canonical language list")
    add("- `data/gaps.csv` — one row per language, easy to sort/filter")
    add("- `data/languages.json` — full matches and evidence")
    add("- `data/matches.json` — top candidate matches per language")
    add("- `scripts/build_gap_data.py` — rebuilds the dataset")
    add("- `scripts/build_report.py` — rebuilds this README")
    add("")
    add("## Bottom line")
    add("")
    add(f"**{not_covered} of {total} languages do not have a verified dedicated MCP.**")
    add(f"Of those, **{counts['missing']}** have no MCP or LSP at all in the checked catalogs,")
    add(f"and **{lsp_only}** have only a generic LSP bridge.")
    add("")
    add("Start with T01. Finish all 20 tasks. Then the register is no longer a desk-check.")
    add("")

    (ROOT / "README.md").write_text("\n".join(lines), encoding="utf-8")
    print("wrote README.md")
    print("counts:", dict(counts), "not_covered:", not_covered, "lsp_only:", lsp_only)


if __name__ == "__main__":
    main()

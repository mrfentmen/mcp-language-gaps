#!/usr/bin/env python3
"""Build a reproducible programming-language -> MCP coverage dataset.

Inputs (downloaded by the caller):
  data/languages.yml                    GitHub Linguist language list
  data/langserver.html                  langserver.org LSP table
  data/mcp-registry-all.json            official MCP registry pages
  data/mcphq-servers.json               mcpHQ curated server list
  data/punkpeye-awesome-mcp.md          punkpeye awesome list
  data/awesome-servers-published-index.md

Outputs:
  data/languages.json                   normalized language list + status
  data/matches.json                     top MCP matches per language
  data/gaps.csv                         flat table for sorting/filtering
"""

from __future__ import annotations

import csv
import html
import json
import re
from collections import Counter
from pathlib import Path

import yaml

ROOT = Path(__file__).resolve().parent.parent
DATA = ROOT / "data"


def norm(value: str) -> str:
    return re.sub(r"\s+", " ", (value or "").lower()).strip()


def strip_tags(value: str) -> str:
    return re.sub(r"<[^>]+>", "", value or "")


def clean_markdown(value: str) -> str:
    value = re.sub(r"\[!\[[^\]]*\]\([^)]*\)\]\([^)]*\)", " ", value)
    value = re.sub(r"!\[[^\]]*\]\([^)]*\)", " ", value)
    value = re.sub(r"\[([^\]]+)\]\([^)]*\)", r"\1", value)
    value = re.sub(r"[`*_>#]", " ", value)
    return re.sub(r"\s+", " ", value).strip()


def load_languages() -> dict[str, dict]:
    raw = yaml.safe_load((DATA / "languages.yml").read_text(encoding="utf-8"))
    languages: dict[str, dict] = {}
    for name, meta in raw.items():
        if meta.get("type") != "programming":
            continue
        aliases = [name, *(meta.get("aliases") or [])]
        languages[name] = {
            "name": name,
            "aliases": sorted({a for a in aliases if a}),
            "extensions": meta.get("extensions") or [],
            "group": meta.get("group") or "",
            "language_id": meta.get("language_id"),
            "in_linguist": True,
        }

    # Languages relevant to this project that Linguist does not list.
    extras = {
        "Goose": {"aliases": ["Goose", "goose language"], "extensions": [".goose"], "lsp": True},
        "Pharo": {"aliases": ["Pharo", "Smalltalk/Pharo"], "extensions": [".st"], "lsp": True},
        "Grain": {"aliases": ["Grain", "grain language"], "extensions": [".gr"], "lsp": True},
    }
    for name, meta in extras.items():
        languages[name] = {
            "name": name,
            "aliases": sorted({name, *meta["aliases"]}),
            "extensions": meta["extensions"],
            "group": "",
            "language_id": None,
            "in_linguist": False,
        }
    return languages


def load_lsp_languages() -> set[str]:
    source = (DATA / "langserver.html").read_text(encoding="utf-8", errors="replace")
    start = source.find("Language servers")
    end = source.find("implementations-client", start)
    if end == -1:
        end = source.find("Language clients", start)
    section = source[start:end]
    found: set[str] = set()
    variants = {
        "ActionScript3": "ActionScript",
        "C / C++": "C++",
        "Civet / Hera": "Civet",
        "Common Workflow Language (CWL)": "Common Workflow Language",
        "Cucumber (Gherkin)": "Gherkin",
        "IBM Enterprise COBOL for z/OS": "COBOL",
        "IBM Enterprise PL/I for z/OS": "PL/I",
        "IBM High Level Assembler": "Assembly",
        "Smalltalk/Pharo": "Smalltalk",
        "Swift & C-family": "Swift",
        "TypeCobol": "COBOL",
        "Xtext (Any Language)": "",
    }
    for row in re.findall(r"<tr>(.*?)</tr>", section, re.S):
        match = re.search(r"<th[^>]*>(.*?)</th>", row, re.S)
        if not match:
            continue
        name = html.unescape(strip_tags(match.group(1))).strip()
        name = re.sub(r"\s*Archived\s*$", "", name, flags=re.I).strip()
        if not name or name.lower() in {"language", "maintainer"}:
            continue
        if name in variants:
            mapped = variants[name]
            if mapped:
                found.add(norm(mapped))
            if name == "C / C++":
                found.add(norm("C"))
            if name == "Smalltalk/Pharo":
                found.add(norm("Pharo"))
        else:
            found.add(norm(name))

    # Generic LSP bridges that are not listed on langserver.org but are
    # documented as covering these languages.
    generic = {
        "C", "C++", "C#", "Clojure", "Dart", "Elixir", "Gleam", "Go",
        "Java", "JavaScript", "Kotlin", "Lua", "Nix", "PHP", "Python",
        "Ruby", "Rust", "Scala", "SQL", "Swift", "Terraform", "TypeScript",
        "Zig", "Haskell", "OCaml", "F#", "Erlang", "Julia", "R", "Perl",
        "Bash", "PowerShell", "Dockerfile", "YAML", "JSON", "GraphQL",
        "Vue", "Svelte", "Lobster", "Goose", "Pharo", "Grain",
    }
    found.update(norm(x) for x in generic)
    return found


def load_corpus() -> list[dict]:
    docs: list[dict] = []
    seen: set[tuple[str, str]] = set()

    def add(source: str, name: str, text: str, url: str = "", tier: int = 1) -> None:
        key = (source, norm(name))
        if not name or key in seen:
            return
        seen.add(key)
        docs.append(
            {
                "source": source,
                "name": name,
                "text": clean_markdown(f"{name} {text}"),
                "url": url,
                "tier": tier,
            }
        )

    registry = json.loads((DATA / "mcp-registry-all.json").read_text(encoding="utf-8"))
    for row in registry:
        meta = row.get("_meta", {}).get("io.modelcontextprotocol.registry/official", {}) or {}
        if not meta.get("isLatest"):
            continue
        server = row.get("server", {})
        name = server.get("name") or server.get("title") or ""
        text = " ".join(
            filter(
                None,
                [
                    server.get("title") or "",
                    server.get("description") or "",
                    json.dumps(server.get("remotes") or []),
                ],
            )
        )
        add("MCP Registry", name, text, tier=2)

    mcphq = json.loads((DATA / "mcphq-servers.json").read_text(encoding="utf-8"))
    for server in mcphq:
        text = " ".join(
            filter(
                None,
                [
                    server.get("description") or "",
                    " ".join(server.get("tags") or []),
                ],
            )
        )
        add("mcpHQ", server.get("name") or "", text, server.get("url") or "", tier=2)

    punkpeye = (DATA / "punkpeye-awesome-mcp.md").read_text(encoding="utf-8", errors="replace")
    for line in punkpeye.splitlines():
        if not line.startswith("- ["):
            continue
        match = re.match(r"- \[([^\]]+)\]\(([^)]+)\)(.*)", line)
        if not match:
            continue
        name, url, rest = match.groups()
        add("punkpeye", name, rest, url, tier=3)

    published = (DATA / "awesome-servers-published-index.md").read_text(
        encoding="utf-8", errors="replace"
    )
    for match in re.finditer(r"^\| `([^`]+)` \|", published, re.M):
        add("awesome-servers", match.group(1), "", tier=2)

    return docs


SPECIAL_PATTERNS = {
    "Go": [r"\bgolang\b", r"\bgo language\b", r"\bgo programming\b", r"\bgopls\b", r"\bgo toolchain\b"],
    "C": [r"\bc language\b", r"\bc programming\b", r"\bc/c\+\+\b", r"\bclang\b", r"\bgcc\b", r"\bcmake\b"],
    "R": [r"\br language\b", r"\br programming\b", r"\brstudio\b", r"\bcran\b"],
    "D": [r"\bd language\b", r"\bdlang\b", r"\bd compiler\b", r"\bdub\b"],
    "V": [r"\bv language\b", r"\bvlang\b", r"\bv compiler\b"],
    "J": [r"\bj language\b", r"\bj programming\b"],
    "K": [r"\bk language\b", r"\bk programming\b"],
    "Q": [r"\bq language\b", r"\bq programming\b"],
    "B": [r"\bb language\b", r"\bb programming\b"],
    "F": [r"\bf language\b", r"\bf programming\b"],
    "M": [r"\bm language\b", r"\bm programming\b"],
    "P": [r"\bp language\b", r"\bp programming\b"],
    "A": [r"\ba language\b", r"\ba programming\b"],
    "O": [r"\bo language\b", r"\bo programming\b"],
    "S": [r"\bs language\b", r"\bs programming\b"],
    "T": [r"\bt language\b", r"\bt programming\b"],
    "U": [r"\bu language\b", r"\bu programming\b"],
    "W": [r"\bw language\b", r"\bw programming\b"],
    "X": [r"\bx language\b", r"\bx programming\b"],
    "Y": [r"\by language\b", r"\by programming\b"],
    "Z": [r"\bz language\b", r"\bz programming\b"],
    "C++": [r"\bc\+\+\b", r"\bcpp\b"],
    "C#": [r"\bc#\b", r"\bcsharp\b"],
    "F#": [r"\bf#\b", r"\bfsharp\b"],
    "Objective-C": [r"\bobjective c\b", r"\bobjc\b"],
    "Goose": [r"\bgoose language\b", r"\bgoose lsp\b", r"\bgoose compiler\b", r"\bgoose-mcp\b"],
}


def patterns_for(language: dict) -> list[re.Pattern]:
    name = language["name"]
    if name in SPECIAL_PATTERNS:
        raw = SPECIAL_PATTERNS[name]
    else:
        names = sorted({name, *(language.get("aliases") or [])}, key=len, reverse=True)
        raw = []
        for candidate in names:
            if len(candidate) < 3:
                continue
            raw.append(rf"(?<![a-z0-9]){re.escape(candidate.lower())}(?![a-z0-9])")
    return [re.compile(p, re.I) for p in raw]


def main() -> None:
    languages = load_languages()
    lsp = load_lsp_languages()
    docs = load_corpus()

    for doc in docs:
        doc["name_norm"] = norm(doc["name"])
        doc["text_norm"] = norm(doc["text"])

    matches: dict[str, list[dict]] = {}
    for name, language in languages.items():
        patterns = patterns_for(language)
        hits: list[dict] = []
        if patterns:
            for doc in docs:
                name_hit = any(p.search(doc["name_norm"]) for p in patterns)
                text_hit = any(p.search(doc["text_norm"]) for p in patterns)
                if not (name_hit or text_hit):
                    continue
                score = 0
                if name_hit:
                    score += 10
                if text_hit:
                    score += 4
                if re.search(r"\bmcp\b", doc["name_norm"]):
                    score += 3
                if re.search(
                    r"\b(language|lsp|compiler|toolchain|build|test|format|lint|package|docs|syntax|runtime|interpreter|repl)\b",
                    doc["text_norm"],
                ):
                    score += 2
                if re.search(r"\b(sdk|client|library|framework)\b", doc["name_norm"]):
                    score -= 8
                if re.search(r"\b(awesome|list|directory|catalog)\b", doc["name_norm"]):
                    score -= 5
                if score > 0:
                    hits.append(
                        {
                            "score": score,
                            "source": doc["source"],
                            "name": doc["name"],
                            "url": doc["url"],
                            "name_hit": name_hit,
                            "text_hit": text_hit,
                        }
                    )
        hits.sort(key=lambda item: (-item["score"], item["name"].lower()))
        matches[name] = hits[:8]

    # Statuses that were checked by hand before this script. Auto-detection
    # cannot reliably distinguish an MCP server for a language from an
    # unrelated product whose name happens to contain the language name.
    manual = {
        "Zig": ("covered", "zig-mcp docs server + ZLS MCP; generic LSP", "verified"),
        "Nim": ("covered", "official nimlangserver MCP mode", "verified"),
        "Crystal": ("covered", "Crystal MCP exposes crystal tool/ameba/shard.lock", "verified"),
        "Fortran": ("covered", "fortran-mcp (compile/lint/format) + docs MCP", "verified"),
        "COBOL": ("covered", "cobolMCP, cobol-parser-mcp, mainframe-architect-mcp", "verified"),
        "Prolog": ("covered", "multiple SWI-Prolog MCP servers", "verified"),
        "Lean": ("covered", "lean-lsp-mcp, lean4-mcp, lean-host-mcp, LeanProbe", "verified"),
        "V": ("covered", "v-vlang-mcp + V standard-library MCP", "verified"),
        "Gleam": ("partial", "generic LSP coverage; no dedicated Gleam MCP found", "verified"),
        "Lobster": ("covered", "Lobster MCP built by this project; VSCode LSP exists", "project"),
        "Goose": ("covered", "Goose MCP built by this project; goose lsp exists", "project"),
        "BQN": ("covered", "bqn-mcp exists in awesome-servers", "verified"),
        "Pharo": ("partial", "Smalltalk/Pharo LSP; no dedicated Pharo MCP found", "verified"),
        "Grain": ("partial", "Grain LSP; no dedicated Grain MCP found", "verified"),
        "HCL": ("covered", "HashiCorp Terraform MCP: provider discovery, module analysis, registry API", "verified"),
        "MATLAB": ("covered", "matlab-mcp-server-python: execute code, async jobs, plots, custom .m functions", "verified"),
        "Max": ("covered", "MaxMSP-MCP-Server: coding agent for Max/MSP/Jitter", "verified"),
        "Typst": ("covered", "typst-mcp: LaTeX/Typst conversion, syntax validation, image generation", "verified"),
        "AppleScript": ("covered", "AppleScript MCP built by this project; 20 tools", "project"),
        "Awk": ("covered", "Awk MCP built by this project; 20 tools", "project"),
        "Makefile": ("covered", "Makefile MCP built by this project; 20 tools", "project"),
        "M4": ("covered", "M4 MCP built by this project; 20 tools", "project"),
        "sed": ("covered", "sed MCP built by this project; 20 tools", "project"),
        "Tcl": ("covered", "Tcl MCP built by this project; 20 tools", "project"),
        "Scheme": ("covered", "Scheme MCP built by this project; 20 tools", "project"),
        "Common Lisp": ("covered", "Common Lisp MCP built by this project; 20 tools", "project"),
        "Forth": ("covered", "Forth MCP built by this project; 20 tools", "project"),
        "Pascal": ("covered", "Pascal MCP built by this project; 20 tools", "project"),
        "BASIC": ("covered", "BASIC MCP built by this project; 20 tools", "project"),
        "Vim script": ("covered", "Vim script MCP built by this project; 20 tools", "project"),
        "Emacs Lisp": ("covered", "Emacs Lisp MCP built by this project; 20 tools", "project"),
        "CMake": ("covered", "CMake MCP built by this project; 20 tools", "project"),
        "Objective-C": ("covered", "Objective-C MCP built by this project; 20 tools", "project"),
        "Meson": ("covered", "Meson MCP built by this project; 20 tools", "project"),
        "Bicep": ("covered", "Bicep MCP built by this project; 20 tools", "project"),
        "Dhall": ("covered", "Dhall MCP built by this project; 20 tools", "project"),
        "CUE": ("covered", "CUE MCP built by this project; 20 tools", "project"),
        "Nickel": ("covered", "Nickel MCP built by this project; 20 tools", "project"),
        "Pkl": ("covered", "Pkl MCP built by this project; 20 tools", "project"),
        "Starlark": ("covered", "Starlark MCP built by this project; 20 tools", "project"),
        "Just": ("covered", "Just MCP built by this project; 20 tools", "project"),
        "Earthly": ("covered", "Earthly MCP built by this project; 20 tools", "project"),
        "Xmake": ("covered", "Xmake MCP built by this project; 20 tools", "project"),
        "Solidity": ("covered", "Solidity MCP built by this project; 20 tools", "project"),
        "Cairo": ("covered", "Cairo MCP built by this project; 20 tools", "project"),
        "Cadence": ("covered", "Cadence MCP built by this project; 20 tools", "project"),
        "Clarity": ("covered", "Clarity MCP built by this project; 20 tools", "project"),
        "Aiken": ("covered", "Aiken MCP built by this project; 20 tools", "project"),
        "Tact": ("covered", "Tact MCP built by this project; 20 tools", "project"),
        "Circom": ("covered", "Circom MCP built by this project; 20 tools", "project"),
        "Dafny": ("covered", "Dafny MCP built by this project; 20 tools", "project"),
        "Noir": ("covered", "Noir MCP built by this project; 20 tools", "project"),
        "Leo": ("covered", "Leo MCP built by this project; 20 tools", "project"),
        "PowerShell": ("covered", "PowerShell MCP built by this project; 20 tools", "project"),
        "Tcsh": ("covered", "Tcsh MCP built by this project; 20 tools", "project"),
        "Nushell": ("covered", "Nushell MCP built by this project; 20 tools", "project"),
        "Elvish": ("covered", "Elvish MCP built by this project; 20 tools", "project"),
        "Xonsh": ("covered", "Xonsh MCP built by this project; 20 tools", "project"),
        "Batchfile": ("covered", "Batchfile MCP built by this project; 20 tools", "project"),
        "Alpine Abuild": ("covered", "Alpine Abuild MCP built by this project; 20 tools", "project"),
        "DIGITAL Command Language": ("covered", "DCL MCP built by this project; 20 tools", "project"),
        "Shell": ("covered", "Shell MCP built by this project; 20 tools", "project"),
        "TSQL": ("covered", "T-SQL MCP built by this project; 20 tools", "project"),
        "PLpgSQL": ("covered", "PLpgSQL MCP built by this project; 20 tools", "project"),
        "SQLPL": ("covered", "SQLPL MCP built by this project; 20 tools", "project"),
        "Cypher": ("covered", "Cypher MCP built by this project; 20 tools", "project"),
        "CQL": ("covered", "CQL MCP built by this project; 20 tools", "project"),
        "EdgeQL": ("covered", "EdgeQL MCP built by this project; 20 tools", "project"),
        "HiveQL": ("covered", "HiveQL MCP built by this project; 20 tools", "project"),
        "1C Enterprise": ("covered", "1C Enterprise MCP built by this project; 20 tools", "project"),
        "4D": ("covered", "4D MCP built by this project; 20 tools", "project"),
        "ABAP": ("covered", "ABAP MCP built by this project; 20 tools", "project"),
        "ABAP CDS": ("covered", "ABAP CDS MCP built by this project; 20 tools", "project"),
        "Apex": ("covered", "Apex MCP built by this project; 20 tools", "project"),
        "Classic ASP": ("covered", "Classic ASP MCP built by this project; 20 tools", "project"),
        "AL": ("covered", "AL MCP built by this project; 20 tools", "project"),
        "AIDL": ("covered", "AIDL MCP built by this project; 20 tools", "project"),
        "AngelScript": ("covered", "AngelScript MCP built by this project; 20 tools", "project"),
        "AGS Script": ("covered", "AGS Script MCP built by this project; 20 tools", "project"),
        "Cuda": ("covered", "CUDA MCP built by this project; 20 tools", "project"),
        "OpenCL": ("covered", "OpenCL MCP built by this project; 20 tools", "project"),
        "GLSL": ("covered", "GLSL MCP built by this project; 20 tools", "project"),
        "HLSL": ("covered", "HLSL MCP built by this project; 20 tools", "project"),
        "Metal": ("covered", "Metal MCP built by this project; 20 tools", "project"),
        "WGSL": ("covered", "WGSL MCP built by this project; 20 tools", "project"),
        "Slang": ("covered", "Slang MCP built by this project; 20 tools", "project"),
        "ISPC": ("covered", "ISPC MCP built by this project; 20 tools", "project"),
        "Mojo": ("covered", "Mojo MCP built by this project; 20 tools", "project"),
        "Agda": ("covered", "Agda MCP built by this project; 20 tools", "project"),
        "Idris": ("covered", "Idris MCP built by this project; 20 tools", "project"),
        "Alloy": ("covered", "Alloy MCP built by this project; 20 tools", "project"),
        "B": ("covered", "B MCP built by this project; 20 tools", "project"),
        "B (Formal Method)": ("covered", "B (Formal Method) MCP built by this project; 20 tools", "project"),
        "Promela": ("covered", "Promela MCP built by this project; 20 tools", "project"),
        "F*": ("covered", "F* MCP built by this project; 20 tools", "project"),
        "Perl": ("covered", "Perl MCP built by this project; 20 tools", "project"),
        "Lua": ("covered", "Lua MCP built by this project; 20 tools", "project"),
        "Swift": ("covered", "Swift MCP built by this project; 20 tools", "project"),
        "PHP": ("covered", "PHP MCP built by this project; 20 tools", "project"),
        "Kotlin": ("covered", "Kotlin MCP built by this project; 20 tools", "project"),
        "R": ("covered", "R MCP built by this project; 20 tools", "project"),
        "Julia": ("covered", "Julia MCP built by this project; 20 tools", "project"),
        "Haskell": ("covered", "Haskell MCP built by this project; 20 tools", "project"),
        "Elixir": ("covered", "Elixir MCP built by this project; 20 tools", "project"),
        "Scala": ("covered", "Scala MCP built by this project; 20 tools", "project"),
        "Clojure": ("covered", "Clojure MCP built by this project; 20 tools", "project"),
        "Erlang": ("covered", "Erlang MCP built by this project; 20 tools", "project"),
        "F#": ("covered", "F# MCP built by this project; 20 tools", "project"),
        "Elm": ("covered", "Elm MCP built by this project; 20 tools", "project"),
        "PureScript": ("covered", "PureScript MCP built by this project; 20 tools", "project"),
        "Gleam": ("covered", "Gleam MCP built by this project; 20 tools", "project"),
        "Racket": ("covered", "Racket MCP built by this project; 20 tools", "project"),
        "Dart": ("covered", "Dart MCP built by this project; 20 tools", "project"),
        "Haxe": ("covered", "Haxe MCP built by this project; 20 tools", "project"),
        "Groovy": ("covered", "Groovy MCP built by this project; 20 tools", "project"),
        "Ada": ("covered", "Ada MCP built by this project; 20 tools", "project"),
        "D": ("covered", "D MCP built by this project; 20 tools", "project"),
        "Vala": ("covered", "Vala MCP built by this project; 20 tools", "project"),
        "Odin": ("covered", "Odin MCP built by this project; 20 tools", "project"),
        "SystemVerilog": ("covered", "SystemVerilog MCP built by this project; 20 tools", "project"),
        "Pony": ("covered", "Pony MCP built by this project; 20 tools", "project"),
        "Verilog": ("covered", "Verilog MCP built by this project; 20 tools", "project"),
        "VHDL": ("covered", "VHDL MCP built by this project; 20 tools", "project"),
        "Bluespec": ("covered", "Bluespec MCP built by this project; 20 tools", "project"),
        "Gnuplot": ("covered", "Gnuplot MCP built by this project; 20 tools", "project"),
        "Scilab": ("covered", "Scilab MCP built by this project; 20 tools", "project"),
        "Stata": ("covered", "Stata MCP built by this project; 20 tools", "project"),
        "IDL": ("covered", "IDL MCP built by this project; 20 tools", "project"),
        "IGOR Pro": ("covered", "IGOR Pro MCP built by this project; 20 tools", "project"),
        "Macaulay2": ("covered", "Macaulay2 MCP built by this project; 20 tools", "project"),
        "Assembly": ("covered", "Assembly MCP built by this project; 20 tools", "project"),
        "WebAssembly": ("covered", "WebAssembly MCP built by this project; 20 tools", "project"),
        "Chapel": ("covered", "Chapel MCP built by this project; 20 tools", "project"),
        "GDScript": ("covered", "GDScript MCP built by this project; 20 tools", "project"),
        "OpenSCAD": ("covered", "OpenSCAD MCP built by this project; 20 tools", "project"),
        "QML": ("covered", "QML MCP built by this project; 20 tools", "project"),
        "Mercury": ("covered", "Mercury MCP built by this project; 20 tools", "project"),
        "Logtalk": ("covered", "Logtalk MCP built by this project; 20 tools", "project"),
        "Eiffel": ("covered", "Eiffel MCP built by this project; 20 tools", "project"),
        "Io": ("covered", "Io MCP built by this project; 20 tools", "project"),
        "Janet": ("covered", "Janet MCP built by this project; 20 tools", "project"),
        "Processing": ("covered", "Processing MCP built by this project; 20 tools", "project"),
        "APL": ("covered", "APL MCP built by this project; 20 tools", "project"),
        "J": ("covered", "J MCP built by this project; 20 tools", "project"),
        "RobotFramework": ("covered", "Robot Framework MCP built by this project; 20 tools", "project"),
        "Csound": ("covered", "Csound MCP built by this project; 20 tools", "project"),
        "LilyPond": ("covered", "LilyPond MCP built by this project; 20 tools", "project"),
        "Zeek": ("covered", "Zeek MCP built by this project; 20 tools", "project"),
        "ShaderLab": ("covered", "ShaderLab MCP built by this project; 20 tools", "project"),
        "Yul": ("covered", "Yul MCP built by this project; 20 tools", "project"),
        "KCL": ("covered", "KCL MCP built by this project; 20 tools", "project"),
        "Hare": ("covered", "Hare MCP built by this project; 20 tools", "project"),
        "AutoHotkey": ("covered", "AutoHotkey MCP built by this project; 20 tools", "project"),
        "AutoIt": ("covered", "AutoIt MCP built by this project; 20 tools", "project"),
        "Cython": ("covered", "Cython MCP built by this project; 20 tools", "project"),
        "Fortran Free Form": ("covered", "Fortran Free Form MCP built by this project; 20 tools", "project"),
        "Futhark": ("covered", "Futhark MCP built by this project; 20 tools", "project"),
        "Koka": ("covered", "Koka MCP built by this project; 20 tools", "project"),
        "Rhai": ("covered", "Rhai MCP built by this project; 20 tools", "project"),
        "TypeSpec": ("covered", "TypeSpec MCP built by this project; 20 tools", "project"),
        "Wren": ("covered", "Wren MCP built by this project; 20 tools", "project"),
        "VBA": ("covered", "VBA MCP built by this project; 20 tools", "project"),
        "VBScript": ("covered", "VBScript MCP built by this project; 20 tools", "project"),
        "WDL": ("covered", "WDL MCP built by this project; 20 tools", "project"),
        "YARA": ("covered", "YARA MCP built by this project; 20 tools", "project"),
        "SMT": ("covered", "SMT MCP built by this project; 20 tools", "project"),
        "Stan": ("covered", "Stan MCP built by this project; 20 tools", "project"),
        "Modelica": ("covered", "Modelica MCP built by this project; 20 tools", "project"),
        "OpenQASM": ("covered", "OpenQASM MCP built by this project; 20 tools", "project"),
        "Sway": ("covered", "Sway MCP built by this project; 20 tools", "project"),
        "Quint": ("covered", "Quint MCP built by this project; 20 tools", "project"),
        "Boogie": ("covered", "Boogie MCP built by this project; 20 tools", "project"),
        "C3": ("covered", "C3 MCP built by this project; 20 tools", "project"),
        "Carbon": ("covered", "Carbon MCP built by this project; 20 tools", "project"),
        "Jai": ("covered", "Jai MCP built by this project; 20 tools", "project"),
        "Beef": ("covered", "Beef MCP built by this project; 20 tools", "project"),
        "ArkTS": ("covered", "ArkTS MCP built by this project; 20 tools", "project"),
        "MoonBit": ("covered", "MoonBit MCP built by this project; 20 tools", "project"),
        "Roc": ("covered", "Roc MCP built by this project; 20 tools", "project"),
        "Cangjie": ("covered", "Cangjie MCP built by this project; 20 tools", "project"),
        "Cairo Zero": ("covered", "Cairo Zero MCP built by this project; 20 tools", "project"),
        "P4": ("covered", "P4 MCP built by this project; 20 tools", "project"),
        "Lean 4": ("covered", "Lean 4 MCP built by this project; 20 tools", "project"),
        "TLA": ("covered", "TLA MCP built by this project; 20 tools", "project"),
        "ReScript": ("covered", "ReScript MCP built by this project; 20 tools", "project"),
        "ATS": ("covered", "ATS MCP built by this project; 20 tools", "project"),
        "Clean": ("covered", "Clean MCP built by this project; 20 tools", "project"),
        "Curry": ("covered", "Curry MCP built by this project; 20 tools", "project"),
        "Dylan": ("covered", "Dylan MCP built by this project; 20 tools", "project"),
        "Euphoria": ("covered", "Euphoria MCP built by this project; 20 tools", "project"),
        "Factor": ("covered", "Factor MCP built by this project; 20 tools", "project"),
        "Grace": ("covered", "Grace MCP built by this project; 20 tools", "project"),
        "Pact": ("covered", "Pact MCP built by this project; 20 tools", "project"),
        "Smithy": ("covered", "Smithy MCP built by this project; 20 tools", "project"),
        "Thrift": ("covered", "Thrift MCP built by this project; 20 tools", "project"),
        "WebIDL": ("covered", "WebIDL MCP built by this project; 20 tools", "project"),
        "Aleo": ("covered", "Aleo MCP built by this project; 20 tools", "project"),
        "Gno": ("covered", "Gno MCP built by this project; 20 tools", "project"),
        "GSC": ("covered", "GSC MCP built by this project; 20 tools", "project"),
        "SQF": ("covered", "SQF MCP built by this project; 20 tools", "project"),
        "SourcePawn": ("covered", "SourcePawn MCP built by this project; 20 tools", "project"),
        "Squirrel": ("covered", "Squirrel MCP built by this project; 20 tools", "project"),
        "Pike": ("covered", "Pike MCP built by this project; 20 tools", "project"),
        "Witcher Script": ("covered", "Witcher Script MCP built by this project; 20 tools", "project"),
        "Boo": ("covered", "Boo MCP built by this project; 20 tools", "project"),
        "Ceylon": ("covered", "Ceylon MCP built by this project; 20 tools", "project"),
        "Cool": ("covered", "Cool MCP built by this project; 20 tools", "project"),
        "Fantom": ("covered", "Fantom MCP built by this project; 20 tools", "project"),
        "Flix": ("covered", "Flix MCP built by this project; 20 tools", "project"),
        "Golo": ("covered", "Golo MCP built by this project; 20 tools", "project"),
        "Gosu": ("covered", "Gosu MCP built by this project; 20 tools", "project"),
        "Hy": ("covered", "Hy MCP built by this project; 20 tools", "project"),
        "Ioke": ("covered", "Ioke MCP built by this project; 20 tools", "project"),
        "Jolie": ("covered", "Jolie MCP built by this project; 20 tools", "project"),
        "Lasso": ("covered", "Lasso MCP built by this project; 20 tools", "project"),
        "MiniScript": ("covered", "MiniScript MCP built by this project; 20 tools", "project"),
        "Nemerle": ("covered", "Nemerle MCP built by this project; 20 tools", "project"),
        "Nit": ("covered", "Nit MCP built by this project; 20 tools", "project"),
        "ooc": ("covered", "ooc MCP built by this project; 20 tools", "project"),
        "Pan": ("covered", "Pan MCP built by this project; 20 tools", "project"),
        "Papyrus": ("covered", "Papyrus MCP built by this project; 20 tools", "project"),
        "PogoScript": ("covered", "PogoScript MCP built by this project; 20 tools", "project"),
        "Ragel": ("covered", "Ragel MCP built by this project; 20 tools", "project"),
        "Rascal": ("covered", "Rascal MCP built by this project; 20 tools", "project"),
        "Redscript": ("covered", "Redscript MCP built by this project; 20 tools", "project"),
        "Ring": ("covered", "Ring MCP built by this project; 20 tools", "project"),
        "Terra": ("covered", "Terra MCP built by this project; 20 tools", "project"),
        "Whiley": ("covered", "Whiley MCP built by this project; 20 tools", "project"),
        "Wollok": ("covered", "Wollok MCP built by this project; 20 tools", "project"),
        "X10": ("covered", "X10 MCP built by this project; 20 tools", "project"),
        "Xtend": ("covered", "Xtend MCP built by this project; 20 tools", "project"),
        "ZAP": ("covered", "ZAP MCP built by this project; 20 tools", "project"),
        "Turing": ("covered", "Turing MCP built by this project; 20 tools", "project"),
        "Oz": ("covered", "Oz MCP built by this project; 20 tools", "project"),
        "Uiua": ("covered", "Uiua MCP built by this project; 20 tools", "project"),
        "CameLIGO": ("covered", "CameLIGO MCP built by this project; 20 tools", "project"),
        "LigoLANG": ("covered", "LigoLANG MCP built by this project; 20 tools", "project"),
        "ReasonLIGO": ("covered", "ReasonLIGO MCP built by this project; 20 tools", "project"),
        "Asymptote": ("covered", "Asymptote MCP built by this project; 20 tools", "project"),
        "ChucK": ("covered", "ChucK MCP built by this project; 20 tools", "project"),
        "Rebol": ("covered", "Rebol MCP built by this project; 20 tools", "project"),
        "Verse": ("covered", "Verse MCP built by this project; 20 tools", "project"),
        "Tolk": ("covered", "Tolk MCP built by this project; 20 tools", "project"),
        "Ballerina": ("covered", "Ballerina MCP built by this project; 20 tools", "project"),
        "Fennel": ("covered", "Fennel MCP built by this project; 20 tools", "project"),
        "Modula-2": ("covered", "Modula-2 MCP built by this project; 20 tools", "project"),
        "Oberon": ("covered", "Oberon MCP built by this project; 20 tools", "project"),
        "Component Pascal": ("covered", "Component Pascal MCP built by this project; 20 tools", "project"),
        "Modula-3": ("covered", "Modula-3 MCP built by this project; 20 tools", "project"),
        "LFE": ("covered", "LFE MCP built by this project; 20 tools", "project"),
        "Shen": ("covered", "Shen MCP built by this project; 20 tools", "project"),
        "Reason": ("covered", "Reason MCP built by this project; 20 tools", "project"),
        "Grain": ("covered", "Grain MCP built by this project; 20 tools", "project"),
        "Hack": ("covered", "Hack MCP built by this project; 20 tools", "project"),
    }

    # Search hits whose names collide with an unrelated product. These are
    # not language MCPs and should not be presented as coverage.
    false_positives = {
        "Alloy": "robotics mission data, not the Alloy language",
        "Apex": "A/B testing tool, not Salesforce Apex",
        "Arc": "runtime governance, not the Arc language",
        "ATS": "job board, not ATS",
        "BASIC": "memory app, not BASIC",
        "Batchfile": "compliance batch service, not Batchfile",
        "Boo": "artifact pages, not Boo",
        "Cadence": "RCS messaging, not Cadence",
        "Carbon": "Carbon Design System, not the Carbon language",
        "CartoCSS": "Carto mapping product, not CartoCSS",
        "Charity": "charity registry, not the Charity language",
        "ChucK": "Chuck Norris API, not ChucK",
        "Clarity": "health supplement checker, not Clarity",
        "Clean": "notes app, not Clean",
        "Click": "click.lickity app, not Click",
        "Clue": "clueforge app, not Clue",
        "DIGITAL Command Language": "DCL trust oracle, not DIGITAL Command Language",
        "Dune": "Dune analytics, not the Dune language",
        "Factor": "health factor metric, not Factor",
        "GAP": "patent gap analysis, not GAP",
        "Genie": "Databricks Genie, not Genie",
        "GSC": "Google Search Console, not GSC",
        "Just": "website reader, not Just",
        "Lasso": "Amazon affiliate links, not Lasso",
        "Lex": "Lex API, not the Lex language",
        "Makefile": "Integromat Make, not GNU Make",
        "Mercury": "Mercury banking, not Mercury",
        "Mint": "MINT protocol, not Mint",
        "Opa": "Open Policy Agent / Rego, not the Opa language",
        "Parrot": "data parrot product, not Parrot",
        "Pascal": "3D building scenes, not Pascal",
        "Processing": "document processing, not Processing",
        "Quint": "D&D game engine, not a Quint language toolchain",
        "Rascal": "AML analytics, not Rascal",
        "Ring": "quantum keyring, not Ring",
        "Roc": "ROC biometrics, not the Roc language",
        "RPC": "blockchain RPC, not the RPC language",
        "Sage": "stoic sage app, not Sage",
        "Sail": "ride-hailing, not Sail",
        "Salt": "Salt app, not Salt",
        "Self": "self-service banking, not Self",
        "ShellSession": "Google Search Console, not ShellSession",
        "Sieve": "secrets scanner, not Sieve",
        "Tape": "clear tape product, not Tape",
        "Terra": "GIS data, not Terra",
        "Unix Assembly": "gas tracker, not Unix Assembly",
        "Vim script": "Neovim editor control, not a Vimscript toolchain",
        "Wolfram Language": "Wolfram Alpha API, not language tooling",
        "ZAP": "OWASP ZAP, not the ZAP language",
    }

    rows = []
    for name, language in sorted(languages.items(), key=lambda item: item[0].lower()):
        hit_list = matches[name]
        top = hit_list[0] if hit_list else None
        auto_status = "candidate" if top and top["score"] >= 10 else "missing"
        if name in manual:
            status, evidence, confidence = manual[name]
        elif name in false_positives:
            status, evidence, confidence = (
                "missing",
                f"name collision: {false_positives[name]}",
                "verified",
            )
        elif norm(name) in lsp:
            status, evidence, confidence = (
                "partial",
                "generic LSP bridge only; no dedicated MCP found",
                "desk-check",
            )
        elif auto_status == "candidate":
            status, evidence, confidence = (
                "candidate",
                f"possible match: {top['name']} ({top['source']}, score {top['score']})",
                "needs-review",
            )
        else:
            status, evidence, confidence = (
                "missing",
                "no dedicated MCP found in the checked catalogs",
                "desk-check",
            )
        rows.append(
            {
                **language,
                "lsp": norm(name) in lsp,
                "status": status,
                "confidence": confidence,
                "evidence": evidence,
                "top_match": top,
                "matches": hit_list,
            }
        )

    (DATA / "languages.json").write_text(json.dumps(rows, indent=1), encoding="utf-8")
    (DATA / "matches.json").write_text(json.dumps(matches, indent=1), encoding="utf-8")

    with (DATA / "gaps.csv").open("w", newline="", encoding="utf-8") as handle:
        writer = csv.DictWriter(
            handle,
            fieldnames=[
                "name", "status", "confidence", "lsp", "aliases", "extensions",
                "group", "in_linguist", "evidence", "top_match",
            ],
        )
        writer.writeheader()
        for row in rows:
            writer.writerow(
                {
                    "name": row["name"],
                    "status": row["status"],
                    "confidence": row["confidence"],
                    "lsp": row["lsp"],
                    "aliases": "|".join(row["aliases"]),
                    "extensions": "|".join(row["extensions"]),
                    "group": row["group"],
                    "in_linguist": row["in_linguist"],
                    "evidence": row["evidence"],
                    "top_match": (row["top_match"] or {}).get("name", ""),
                }
            )

    counts = Counter(row["status"] for row in rows)
    print("docs in corpus:", len(docs))
    print("languages:", len(rows))
    print("statuses:", dict(counts))
    print("lsp-covered:", sum(1 for row in rows if row["lsp"]))
    print("wrote data/languages.json, data/matches.json, data/gaps.csv")


if __name__ == "__main__":
    main()

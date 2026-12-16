#!/usr/bin/env python3
"""Generate the 100 missing-format MCP configs in 10 batches of 10."""
import csv
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
rows = list(csv.DictReader(open(ROOT / "data/missing-100.csv", encoding="utf-8")))


def p(comment, sample, symbol, ext=None, markers=None, version=None):
    return {
        "comment": comment,
        "sample": sample.strip("\n"),
        "symbol": symbol,
        "ext": ext,
        "markers": markers or [],
        "version": version,
    }


PROFILES = {
    "2-Dimensional Array": p(";", """
[DEFAULT]
Name=Demo
""", "Name"),
    "Adblock Filter List": p("!", """
||example.com^
! Demo list
""", "example.com"),
    "Adobe Font Metrics": p("Comment", """
StartFontMetrics 4.1
FontName Demo
EndFontMetrics
""", "Demo"),
    "Ant Build System": p("<!--", """
<?xml version="1.0"?>
<project name="demo" default="build">
  <target name="build"/>
</project>
""", "project", ext=".xml", markers=["build.xml"]),
    "ApacheConf": p("#", """
ServerName example.com
<VirtualHost *:80>
  DocumentRoot "/var/www"
</VirtualHost>
""", "ServerName"),
    "BIRD2": p("#", """
router id 192.0.2.1;
protocol static demo {
  route 192.0.2.0/24 blackhole;
}
""", "demo", ext=".conf", markers=["bird.conf"]),
    "Bikeshed": p("<!--", """
<!DOCTYPE html>
<pre class=metadata>
Title: Demo
</pre>
""", "Title"),
    "BuildStream": p("#", """
kind: import
sources:
- kind: local
  path: demo.txt
""", "kind"),
    "CODEOWNERS": p("#", """
* @owner
/docs/ @docs-team
""", "owner", markers=["CODEOWNERS"]),
    "COLLADA": p("<!--", """
<?xml version="1.0"?>
<COLLADA xmlns="http://www.collada.org/2005/11/COLLADASchema" version="1.4.1">
  <asset><up_axis>Y_UP</up_axis></asset>
</COLLADA>
""", "COLLADA"),
    "Cabal Config": p("--", """
cabal-version: 3.0
name: demo
version: 0.1.0.0
""", "name"),
    "Closure Templates": p("//", """
{namespace demo}
{template .hello}
Hello
{/template}
""", "demo"),
    "CoNLL-U": p("#", """
1\tHello\t_\tNOUN\t_\t_\t0\troot\t_\t_
# sent_id = 1
# text = Hello
""", "sent_id"),
    "Cue Sheet": p("REM", """
PERFORMER "Demo"
REM GENRE Demo
FILE "demo.wav" WAVE
  TRACK 01 AUDIO
    TITLE "Demo"
    INDEX 01 00:00:00
""", "PERFORMER"),
    "Cylc": p("#", """
[scheduling]
    [[dependencies]]
        graph = demo
""", "scheduling"),
    "DNS Zone": p(";", """
$TTL 3600
@ IN SOA ns.example.com. admin.example.com. (
  1 3600 600 86400 3600 )
@ IN NS ns.example.com.
""", "SOA"),
    "Darcs Patch": p("#", """
[demo
user@example.com
* add demo
]
---
""", "demo"),
    "Debian Package Control File": p("#", """
Format: 3.0 (native)
Source: demo
Binary: demo
Architecture: all
""", "Source"),
    "DirectX 3D File": p("//", """
xof 0303txt 0032
Frame Demo {
  FrameTransformMatrix {
    1.0,0,0,0, 0,1,0,0, 0,0,1,0, 0,0,0,1;;
  }
}
""", "Frame"),
    "Ecere Projects": p("<!--", """
<?xml version="1.0"?>
<project name="demo">
  <target name="demo"/>
</project>
""", "project"),
    "Ecmarkup": p("<!--", """
<!doctype html>
<emu-clause id="demo">
  <h1>Demo</h1>
</emu-clause>
""", "emu-clause"),
    "Edje Data Collection": p("//", """
collections {
  group { name: "demo";
    parts {}
  }
}
""", "collections"),
    "FIGlet Font": p("#", """
flf2a$ 6 5 20 15 3 0 143 229
Demo
""", "flf2a$"),
    "FlatBuffers": p("//", """
namespace demo;
table Monster {
  name: string;
}
root_type Monster;
""", "Monster"),
    "Genero per": p("#", """
SCHEMA demo
DEFINE name STRING
""", "demo"),
    "Gerber Image": p("G04", """
%FSLAX46Y46*%
%MOMM*%
G01*
X0Y0D02*
M02*
""", "FSLAX46Y46"),
    "Git Config": p("#", """
[user]
    name = Demo
[core]
    editor = vim
""", "user"),
    "Glyph Bitmap Distribution Format": p("COMMENT", """
STARTFONT 2.1
FONT demo
SIZE 12 75 75
ENDFONT
""", "demo"),
    "Graph Modeling Language": p("#", """
graph [
  node [ id 1 label "Demo" ]
]
""", "graph"),
    "GtkRC": p("#", """
style "demo" {
  bg[NORMAL] = "#fff"
}
""", "style"),
    "HOCON": p("#", """
demo {
  name = "Demo"
  enabled = true
}
""", "demo"),
    "HTML+ECR": p("<%#", """
<div class="demo"><%= @name %></div>
<%# demo %>
""", "div"),
    "HTML+EEX": p("<%#", """
<div class="demo"><%= @name %></div>
<%# demo %>
""", "div", ext=".eex"),
    "HTML+ERB": p("<%#", """
<div class="demo"><%= @name %></div>
<%# demo %>
""", "div"),
    "HTML+PHP": p("//", """
<?php $name = "Demo"; ?>
<div><?= $name ?></div>
""", "div"),
    "HTML+Razor": p("@*", """
<div>@Model.Name</div>
@* demo *@
""", "div"),
    "HXML": p("#", """
-cp src
-main Demo
-js demo.js
""", "Demo"),
    "Hosts File": p("#", """
127.0.0.1 localhost
::1 localhost
""", "localhost", markers=["hosts"]),
    "IRC log": p("#", """
[12:00] <demo> hello
[12:01] <demo> world
""", "demo"),
    "JSON with Comments": p("//", """
{
  // demo
  "name": "Demo"
}
""", "name"),
    "Java Properties": p("#", """
name=Demo
version=1
""", "name"),
    "Java Server Pages": p("<%--", """
<%@ page language="java" %>
<% String name = "Demo"; %>
<div><%= name %></div>
""", "div"),
    "JavaScript+ERB": p("//", """
<% const demo = 1; %>
function hello() { return demo; }
""", "hello", ext=".erb"),
    "JetBrains MPS": p("//", """
module demo
""", "demo"),
    "KDL": p("//", """
demo {
  name "Demo"
}
""", "demo"),
    "Linux Kernel Module": p("#", """
name demo
filename demo.ko
license GPL
depends
""", "name", ext=".mod"),
    "M3U": p("#", """
demo.mp3
#EXTM3U
#EXTINF:123,Demo
""", "EXTM3U"),
    "MTML": p("<!--", """
<mt:Demo>
  <mt:Var name="demo">
</mt:Demo>
""", "mt:Demo"),
    "Microsoft Developer Studio Project": p("#", """
Target: demo
# Microsoft Developer Studio Project File
""", "demo"),
    "Microsoft Visual Studio Solution": p("#", """
Microsoft Visual Studio Solution File, Format Version 12.00
Project("{00000000-0000-0000-0000-000000000000}") = "demo", "demo.csproj", "{00000000-0000-0000-0000-000000000000}"
EndProject
""", "Project"),
    "NetLinx+ERB": p("'", """
PROGRAM_NAME='Demo'
<%# demo %>
""", "PROGRAM_NAME", ext=".erb"),
    "Nunjucks": p("{#", """
{% set demo = "value" %}
<div>{{ demo }}</div>
""", "div"),
    "OMNeT++ MSG": p("//", """
message Demo {
  int value;
}
""", "Demo"),
    "OMNeT++ NED": p("//", """
simple Demo {
  gates:
    input in;
}
""", "Demo"),
    "Object Data Instance Notation": p("#", """
demo = {
  name = "Demo"
}
""", "demo"),
    "OpenStep Property List": p("//", """
{
  name = "Demo";
}
""", "name"),
    "OpenType Feature File": p("#", """
feature liga {
  sub f i by fi;
} liga;
""", "liga"),
    "Parrot Internal Representation": p("#", """
.sub main
  say "Hello"
.end
""", "main"),
    "Pod 6": p("#", """
=begin pod
=NAME Demo
=end pod
""", "NAME"),
    "Quartus Simulation IP": p("<!--", """
<?xml version="1.0"?>
<project name="demo">
</project>
""", "project"),
    "RMarkdown": p("<!--", """
---
title: "Demo"
---

# Demo
""", "title", ext=".rmd"),
    "RUNOFF": p(".!", """
.title Demo
Hello
""", "title"),
    "Rich Text Format": p("//", r"""
{\rtf1\ansi
{\fonttbl{\f0 Arial;}}
\f0\fs24 Hello
}
""", "rtf1"),
    "Robots Exclusion Rules": p("#", """
User-agent: *
Disallow: /private
""", "User-agent", ext=".txt", markers=["robots.txt"]),
    "Roff Manpage": p(".\"", r"""
.TH DEMO 1
.SH NAME
demo \- example
""", "TH"),
    "SELinux Policy": p("#", """
policy_module(demo, 1.0)
allow demo_t self:process { fork };
""", "demo"),
    "SRecode Template": p(";;", """
{{name}} demo
""", "name"),
    "SSH Config": p("#", """
Host demo
  HostName example.com
  User demo
""", "demo", markers=["ssh_config"]),
    "Scaml": p("-#", """
- @name = "Demo"
%div= @name
""", "div"),
    "Spline Font Database": p("#", """
SplineFontDB: 3.2
FontName: Demo
""", "Demo"),
    "SugarSS": p("//", """
.demo
  color: red
""", "demo"),
    "Survex data": p(";", """
*begin demo
*end demo
""", "demo"),
    "TMDL": p("//", """
table Demo
  column Name
""", "Demo"),
    "TSPLIB data": p("#", """
NAME: demo
TYPE: TSP
DIMENSION: 3
EOF
""", "NAME"),
    "TextGrid": p("#", """
File type = "ooTextFile"
Object class = "TextGrid"
""", "ooTextFile", ext=".textgrid"),
    "Tor Config": p("#", """
SocksPort 9050
ExitPolicy reject *:*
""", "SocksPort", markers=["torrc"]),
    "Type Language": p("//", """
demo#1234 name:string = Name;
""", "demo"),
    "Valve Data Format": p("//", """
"Demo"
{
  "name" "Demo"
}
""", "Demo"),
    "Velocity Template Language": p("##", """
#set($name = "Demo")
<div>$name</div>
""", "div"),
    "Vespa Schema Definition": p("#", """
schema demo {
  field name type string {}
}
""", "demo"),
    "Visual Basic .NET": p("'", """
Module Demo
  Sub Main()
  End Sub
End Module
""", "Demo"),
    "Wavefront Material": p("#", """
newmtl demo
Kd 1.0 1.0 1.0
""", "demo"),
    "Wavefront Object": p("#", """
o demo
v 0.0 0.0 0.0
f 1 1 1
""", "demo"),
    "WebAssembly Interface Type": p("//", """
package demo:example;
interface demo {
  run: func();
}
""", "demo:example"),
    "WebVTT": p("NOTE", """
WEBVTT

00:00:00.000 --> 00:00:02.000
Hello
""", "WEBVTT"),
    "Wget Config": p("#", """
recursive = on
level = 2
""", "recursive", markers=["wgetrc"]),
    "Win32 Message File": p(";", """
MessageId=1
Severity=Error
SymbolicName=DEMO_ERROR
Language=English
""", "MessageId"),
    "Windows Registry Entries": p(";", r"""
Windows Registry Editor Version 5.00

[HKEY_CURRENT_USER\Software\Demo]
"Name"="Demo"
""", "HKEY_CURRENT_USER"),
    "World of Warcraft Addon Data": p("# ", """
## Interface: 110000
## Title: Demo
""", "Interface"),
    "X BitMap": p("//", """
#define demo_width 8
static unsigned char demo_bits[] = { 0x00 };
""", "demo_width"),
    "X PixMap": p("//", """
/* XPM */
static char *demo[] = {
"8 8 1 1",
"a c #000000",
};
""", "demo"),
    "XCompose": p("#", """
<Multi_key> <a> <b> : "demo"
""", "Multi_key", markers=["XCompose"]),
    "XML Property List": p("<!--", """
<?xml version="1.0"?>
<plist version="1.0">
<dict><key>name</key><string>Demo</string></dict>
</plist>
""", "plist"),
    "XPages": p("<!--", """
<?xml version="1.0"?>
<xp:view xmlns:xp="http://www.ibm.com/xsp/core">
  <xp:label value="Demo"/>
</xp:view>
""", "xp:view", ext=".xsp"),
    "YASnippet": p("#", """
$0
# name: demo
# key: demo
# --
""", "name"),
    "Zmodel": p("//", """
model Demo {
  id Int @id
  name String
}
""", "Demo"),
    "cURL Config": p("#", """
silent
show-error
""", "silent", markers=["curlrc"]),
    "kvlang": p("#", """
<Demo>:
  name: "Demo"
""", "Demo"),
    "mdsvex": p("<!--", """
<script>
  let demo = "value";
</script>
<div>{demo}</div>
""", "div"),
    "pkg-config": p("#", """
Name: Demo
Version: 1.0
Libs: -ldemo
""", "Name"),
}

SYMBOLS = [
    ("definition", r"\b(?:function|def|fn|fun|func|proc|procedure|sub|method|class|struct|enum|module|namespace|type|interface|trait|record|object|model|table|schema|message|simple|feature|package|policy_module)\s+([A-Za-z_][\w:.-]*)"),
    ("key", r"^\s*([A-Za-z_][\w.-]*)\s*[:=]"),
    ("section", r"^\s*\[([^\]]+)\]"),
    ("tag", r"^\s*<([A-Za-z][\w:.-]*)"),
    ("block", r"^\s*([A-Za-z_][\w.-]*)\s*[\{\[]"),
    ("define", r"^\s*#define\s+([A-Za-z_]\w*)"),
    ("directive", r"^\s*\.([A-Za-z_]\w*)"),
    ("percent", r"^%([A-Za-z0-9_]+)"),
    ("header", r"^#\s*([A-Za-z_][\w.-]*)\s*[:=]"),
    ("header2", r"^##\s*([A-Za-z][A-Za-z ]*?)\s*:"),
    ("quoted", r'^\s*"([^"]+)"'),
    ("quoted-key", r'"([^"]+)"\s*:'),
    ("domain", r"^\|\|([^\^]+)\^"),
    ("owner", r"@([A-Za-z0-9_-]+)"),
    ("percent-fs", r"^%FS([A-Z0-9]+)\*%"),
    ("font", r"^(?:FontName|FONT)\b\s*:?\s*(\S+)"),
    ("hosts", r"^\S+\s+(\S+)"),
    ("newmtl", r"^newmtl\s+(\w+)"),
    ("obj", r"^o\s+(\w+)"),
    ("schema", r"^SCHEMA\s+(\w+)"),
    ("flf", r"^(flf2a\S*)"),
    ("hxml", r"^-main\s+(\w+)"),
    ("host", r"^Host\s+(\S+)"),
    ("irc", r"<([^>]+)>"),
    ("target", r"^Target:\s*(\w+)"),
    ("project", r"^(Project)\b"),
    ("feature", r"^feature\s+(\w+)"),
    ("sub", r"^\.sub\s+(\w+)"),
    ("pod", r"^=([A-Z]+)"),
    ("runoff", r"^\.([A-Za-z]+)"),
    ("rtf", r"\{\\([A-Za-z0-9]+)"),
    ("robots", r"^([A-Za-z-]+)\s*:"),
    ("roff", r"^\.([A-Z]{2})"),
    ("selinux", r"policy_module\((\w+)"),
    ("srecode", r"\{\{(\w+)\}\}"),
    ("scaml", r"^%([A-Za-z][\w-]*)"),
    ("sugar", r"^\.([A-Za-z][\w-]*)"),
    ("survex", r"^\*begin\s+(\w+)"),
    ("tsplib", r"^([A-Z]+)\s*:"),
    ("textgrid", r'=\s*"([^"]+)"'),
    ("type-lang", r"^(\w+)#"),
    ("vdf", r'^"([^"]+)"'),
    ("wit", r"^package\s+([\w:.-]+);"),
    ("webvtt", r"^(WEBVTT)"),
    ("win32", r"^([A-Za-z]+)="),
    ("registry", r"^\[([A-Za-z_]+)"),
    ("xpm", r"^static\s+char\s+\*\s*(\w+)\[\]"),
    ("xcompose", r"^<([A-Za-z0-9_]+)>"),
    ("kvlang", r"^<([A-Za-z][\w-]*)>:"),
    ("curl", r"^([A-Za-z][\w-]*)$"),
    ("pkgconfig", r"^([A-Za-z]+)\s*:"),
    ("m3u", r"^#(EXT[A-Z0-9]+)"),
    ("darcs", r"^\[([A-Za-z0-9_-]+)"),
    ("cue", r"^([A-Z][A-Z0-9_]*)\b"),
    ("dns", r"\bIN\s+([A-Z]+)"),
    ("first-word", r"^([A-Za-z][\w-]*)\s+"),
    ("bird", r"\bprotocol\s+(?:static\s+)?([A-Za-z_][\w.-]*)"),
    ("netlinx", r"^([A-Z_][A-Z0-9_]*)\s*="),
    ("genero", r"^SCHEMA\s+(\w+)"),
]

IMPORTS = [
    ("import", r"^\s*(?:import|include|require|use|using|from|source|load|#include|#import)\s+[<\"']?([^\"'\s;>]+)"),
    ("uses", r"^\s*(?:uses|needs)\s+(.+)$"),
    ("css-import", r"^\s*@import\s+[\"']([^\"']+)"),
    ("package", r"^\s*package\s+([\w:.-]+);"),
]


def extensions(row):
    raw = row["extensions"]
    if raw in ("—", "-", ""):
        return []
    return [part.strip() for part in raw.split(",") if part.strip()]


def main():
    missing = [row["name"] for row in rows if row["name"] not in PROFILES]
    extra = [name for name in PROFILES if name not in {row["name"] for row in rows}]
    if missing or extra:
        raise SystemExit(f"profile mismatch: missing={missing} extra={extra}")

    configs = []
    problems = []
    for row in rows:
        name = row["name"]
        prof = PROFILES[name]
        exts = [prof["ext"]] if prof["ext"] else extensions(row)
        markers = prof["markers"]
        sample = prof["sample"] + "\n"
        symbol = prof["symbol"]
        first = sample.split("\n")[0]
        if prof["comment"] and first.startswith(prof["comment"]):
            problems.append(f"{name}: sample starts with comment marker")
        if symbol not in sample:
            problems.append(f"{name}: symbol {symbol!r} not in sample")
        found = False
        for _, pattern in SYMBOLS:
            for line in sample.split("\n"):
                m = re.search(pattern, line, re.I)
                if m and (m.group(1) if m.groups() else m.group(0)) == symbol:
                    found = True
                    break
            if found:
                break
        if not found:
            problems.append(f"{name}: no symbol rule captures {symbol!r}")
        if not exts and not markers:
            problems.append(f"{name}: no extension or marker")
        configs.append({
            "slug": row["slug"],
            "name": name,
            "ext": ",".join(exts),
            "markers": markers,
            "comment": prof["comment"],
            "sample": sample,
            "symbol": symbol,
            "version": prof["version"],
        })

    if problems:
        raise SystemExit("PROBLEMS:\n" + "\n".join(problems))

    lines = []
    lines.append('const SYMBOLS = [')
    for kind, pattern in SYMBOLS:
        lines.append(f'  {{ kind: {json.dumps(kind)}, pattern: {json.dumps(pattern)} }},')
    lines.append(']')
    lines.append('')
    lines.append('const IMPORTS = [')
    for kind, pattern in IMPORTS:
        lines.append(f'  {{ kind: {json.dumps(kind)}, pattern: {json.dumps(pattern)} }},')
    lines.append(']')
    lines.append('')
    lines.append('function make(p) {')
    lines.append('  const exts = p.ext ? p.ext.split(",") : []')
    lines.append('  const marker = p.markers[0] ?? ""')
    lines.append('  const sample = p.sample.endsWith("\\n") ? p.sample : p.sample + "\\n"')
    lines.append('  const sampleFile = exts[0] ? `demo${exts[0]}` : marker')
    lines.append('  const testFile = exts[0] ? `run${exts[0]}` : "run.txt"')
    lines.append('  return {')
    lines.append('    slug: p.slug,')
    lines.append('    displayName: p.name,')
    lines.append('    packageName: `@mrfentmen/${p.slug}-mcp`,')
    lines.append('    version: p.version ?? "1.0.0",')
    lines.append('    extensions: exts,')
    lines.append('    markers: p.markers,')
    lines.append('    comment: p.comment,')
    lines.append('    stringQuotes: [\'"\'],')
    lines.append('    symbols: SYMBOLS,')
    lines.append('    imports: IMPORTS,')
    lines.append('    scaffold: [')
    lines.append('      { path: `src/${sampleFile}`, content: sample },')
    lines.append('      { path: `tests/${testFile}`, content: sample },')
    lines.append('    ],')
    lines.append('    snippets: { starter: { description: `minimal ${p.name} file`, body: sample.trimEnd() } },')
    lines.append('    reference: `${p.name} syntax reference\\n- Extensions: ${exts.join(", ") || "none"}\\n- Comment: ${p.comment}\\n- Example: ${sample.split("\\n")[0]}\\n- No CLI runner configured.`,')
    lines.append('    testSample: { content: sample, symbol: p.symbol, syntax: sample },')
    lines.append('  }')
    lines.append('}')
    lines.append('')

    for b in range(10):
        chunk = configs[b * 10:(b + 1) * 10]
        lines.append(f'export const batch{63 + b} = [')
        for c in chunk:
            lines.append('  make(' + json.dumps(c, ensure_ascii=False) + '),')
        lines.append(']')
        lines.append('')

    out = ROOT / "scripts" / "language-batches63-72.mjs"
    out.write_text("\n".join(lines), encoding="utf-8")
    print(f"wrote {out} with {len(configs)} configs")
    for b in range(10):
        print(f"batch{63 + b}: {len(configs[b * 10:(b + 1) * 10])}")


if __name__ == "__main__":
    main()

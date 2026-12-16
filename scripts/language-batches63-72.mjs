const SYMBOLS = [
  { kind: "definition", pattern: "\\b(?:function|def|fn|fun|func|proc|procedure|sub|method|class|struct|enum|module|namespace|type|interface|trait|record|object|model|table|schema|message|simple|feature|package|policy_module)\\s+([A-Za-z_][\\w:.-]*)" },
  { kind: "key", pattern: "^\\s*([A-Za-z_][\\w.-]*)\\s*[:=]" },
  { kind: "section", pattern: "^\\s*\\[([^\\]]+)\\]" },
  { kind: "tag", pattern: "^\\s*<([A-Za-z][\\w:.-]*)" },
  { kind: "block", pattern: "^\\s*([A-Za-z_][\\w.-]*)\\s*[\\{\\[]" },
  { kind: "define", pattern: "^\\s*#define\\s+([A-Za-z_]\\w*)" },
  { kind: "directive", pattern: "^\\s*\\.([A-Za-z_]\\w*)" },
  { kind: "percent", pattern: "^%([A-Za-z0-9_]+)" },
  { kind: "header", pattern: "^#\\s*([A-Za-z_][\\w.-]*)\\s*[:=]" },
  { kind: "header2", pattern: "^##\\s*([A-Za-z][A-Za-z ]*?)\\s*:" },
  { kind: "quoted", pattern: "^\\s*\"([^\"]+)\"" },
  { kind: "quoted-key", pattern: "\"([^\"]+)\"\\s*:" },
  { kind: "domain", pattern: "^\\|\\|([^\\^]+)\\^" },
  { kind: "owner", pattern: "@([A-Za-z0-9_-]+)" },
  { kind: "percent-fs", pattern: "^%FS([A-Z0-9]+)\\*%" },
  { kind: "font", pattern: "^(?:FontName|FONT)\\b\\s*:?\\s*(\\S+)" },
  { kind: "hosts", pattern: "^\\S+\\s+(\\S+)" },
  { kind: "newmtl", pattern: "^newmtl\\s+(\\w+)" },
  { kind: "obj", pattern: "^o\\s+(\\w+)" },
  { kind: "schema", pattern: "^SCHEMA\\s+(\\w+)" },
  { kind: "flf", pattern: "^(flf2a\\S*)" },
  { kind: "hxml", pattern: "^-main\\s+(\\w+)" },
  { kind: "host", pattern: "^Host\\s+(\\S+)" },
  { kind: "irc", pattern: "<([^>]+)>" },
  { kind: "target", pattern: "^Target:\\s*(\\w+)" },
  { kind: "project", pattern: "^(Project)\\b" },
  { kind: "feature", pattern: "^feature\\s+(\\w+)" },
  { kind: "sub", pattern: "^\\.sub\\s+(\\w+)" },
  { kind: "pod", pattern: "^=([A-Z]+)" },
  { kind: "runoff", pattern: "^\\.([A-Za-z]+)" },
  { kind: "rtf", pattern: "\\{\\\\([A-Za-z0-9]+)" },
  { kind: "robots", pattern: "^([A-Za-z-]+)\\s*:" },
  { kind: "roff", pattern: "^\\.([A-Z]{2})" },
  { kind: "selinux", pattern: "policy_module\\((\\w+)" },
  { kind: "srecode", pattern: "\\{\\{(\\w+)\\}\\}" },
  { kind: "scaml", pattern: "^%([A-Za-z][\\w-]*)" },
  { kind: "sugar", pattern: "^\\.([A-Za-z][\\w-]*)" },
  { kind: "survex", pattern: "^\\*begin\\s+(\\w+)" },
  { kind: "tsplib", pattern: "^([A-Z]+)\\s*:" },
  { kind: "textgrid", pattern: "=\\s*\"([^\"]+)\"" },
  { kind: "type-lang", pattern: "^(\\w+)#" },
  { kind: "vdf", pattern: "^\"([^\"]+)\"" },
  { kind: "wit", pattern: "^package\\s+([\\w:.-]+);" },
  { kind: "webvtt", pattern: "^(WEBVTT)" },
  { kind: "win32", pattern: "^([A-Za-z]+)=" },
  { kind: "registry", pattern: "^\\[([A-Za-z_]+)" },
  { kind: "xpm", pattern: "^static\\s+char\\s+\\*\\s*(\\w+)\\[\\]" },
  { kind: "xcompose", pattern: "^<([A-Za-z0-9_]+)>" },
  { kind: "kvlang", pattern: "^<([A-Za-z][\\w-]*)>:" },
  { kind: "curl", pattern: "^([A-Za-z][\\w-]*)$" },
  { kind: "pkgconfig", pattern: "^([A-Za-z]+)\\s*:" },
  { kind: "m3u", pattern: "^#(EXT[A-Z0-9]+)" },
  { kind: "darcs", pattern: "^\\[([A-Za-z0-9_-]+)" },
  { kind: "cue", pattern: "^([A-Z][A-Z0-9_]*)\\b" },
  { kind: "dns", pattern: "\\bIN\\s+([A-Z]+)" },
  { kind: "first-word", pattern: "^([A-Za-z][\\w-]*)\\s+" },
  { kind: "bird", pattern: "\\bprotocol\\s+(?:static\\s+)?([A-Za-z_][\\w.-]*)" },
  { kind: "netlinx", pattern: "^([A-Z_][A-Z0-9_]*)\\s*=" },
  { kind: "genero", pattern: "^SCHEMA\\s+(\\w+)" },
]

const IMPORTS = [
  { kind: "import", pattern: "^\\s*(?:import|include|require|use|using|from|source|load|#include|#import)\\s+[<\\\"']?([^\\\"'\\s;>]+)" },
  { kind: "uses", pattern: "^\\s*(?:uses|needs)\\s+(.+)$" },
  { kind: "css-import", pattern: "^\\s*@import\\s+[\\\"']([^\\\"']+)" },
  { kind: "package", pattern: "^\\s*package\\s+([\\w:.-]+);" },
]

function make(p) {
  const exts = p.ext ? p.ext.split(",") : []
  const marker = p.markers[0] ?? ""
  const sample = p.sample.endsWith("\n") ? p.sample : p.sample + "\n"
  const sampleFile = exts[0] ? `demo${exts[0]}` : marker
  const testFile = exts[0] ? `run${exts[0]}` : "run.txt"
  return {
    slug: p.slug,
    displayName: p.name,
    packageName: `@mrfentmen/${p.slug}-mcp`,
    version: p.version ?? "1.0.0",
    extensions: exts,
    markers: p.markers,
    comment: p.comment,
    stringQuotes: ['"'],
    symbols: SYMBOLS,
    imports: IMPORTS,
    scaffold: [
      { path: `src/${sampleFile}`, content: sample },
      { path: `tests/${testFile}`, content: sample },
    ],
    snippets: { starter: { description: `minimal ${p.name} file`, body: sample.trimEnd() } },
    reference: `${p.name} syntax reference\n- Extensions: ${exts.join(", ") || "none"}\n- Comment: ${p.comment}\n- Example: ${sample.split("\n")[0]}\n- No CLI runner configured.`,
    testSample: { content: sample, symbol: p.symbol, syntax: sample },
  }
}

export const batch63 = [
  make({"slug": "2-dimensional-array", "name": "2-Dimensional Array", "ext": ".2da", "markers": [], "comment": ";", "sample": "[DEFAULT]\nName=Demo\n", "symbol": "Name", "version": null}),
  make({"slug": "adblock-filter-list", "name": "Adblock Filter List", "ext": ".txt", "markers": [], "comment": "!", "sample": "||example.com^\n! Demo list\n", "symbol": "example.com", "version": null}),
  make({"slug": "adobe-font-metrics", "name": "Adobe Font Metrics", "ext": ".afm", "markers": [], "comment": "Comment", "sample": "StartFontMetrics 4.1\nFontName Demo\nEndFontMetrics\n", "symbol": "Demo", "version": null}),
  make({"slug": "ant-build-system", "name": "Ant Build System", "ext": ".xml", "markers": ["build.xml"], "comment": "<!--", "sample": "<?xml version=\"1.0\"?>\n<project name=\"demo\" default=\"build\">\n  <target name=\"build\"/>\n</project>\n", "symbol": "project", "version": null}),
  make({"slug": "apacheconf", "name": "ApacheConf", "ext": ".apacheconf,.vhost", "markers": [], "comment": "#", "sample": "ServerName example.com\n<VirtualHost *:80>\n  DocumentRoot \"/var/www\"\n</VirtualHost>\n", "symbol": "ServerName", "version": null}),
  make({"slug": "bird2", "name": "BIRD2", "ext": ".conf", "markers": ["bird.conf"], "comment": "#", "sample": "router id 192.0.2.1;\nprotocol static demo {\n  route 192.0.2.0/24 blackhole;\n}\n", "symbol": "demo", "version": null}),
  make({"slug": "bikeshed", "name": "Bikeshed", "ext": ".bs", "markers": [], "comment": "<!--", "sample": "<!DOCTYPE html>\n<pre class=metadata>\nTitle: Demo\n</pre>\n", "symbol": "Title", "version": null}),
  make({"slug": "buildstream", "name": "BuildStream", "ext": ".bst", "markers": [], "comment": "#", "sample": "kind: import\nsources:\n- kind: local\n  path: demo.txt\n", "symbol": "kind", "version": null}),
  make({"slug": "codeowners", "name": "CODEOWNERS", "ext": "", "markers": ["CODEOWNERS"], "comment": "#", "sample": "* @owner\n/docs/ @docs-team\n", "symbol": "owner", "version": null}),
  make({"slug": "collada", "name": "COLLADA", "ext": ".dae", "markers": [], "comment": "<!--", "sample": "<?xml version=\"1.0\"?>\n<COLLADA xmlns=\"http://www.collada.org/2005/11/COLLADASchema\" version=\"1.4.1\">\n  <asset><up_axis>Y_UP</up_axis></asset>\n</COLLADA>\n", "symbol": "COLLADA", "version": null}),
]

export const batch64 = [
  make({"slug": "cabal-config", "name": "Cabal Config", "ext": ".cabal", "markers": [], "comment": "--", "sample": "cabal-version: 3.0\nname: demo\nversion: 0.1.0.0\n", "symbol": "name", "version": null}),
  make({"slug": "closure-templates", "name": "Closure Templates", "ext": ".soy", "markers": [], "comment": "//", "sample": "{namespace demo}\n{template .hello}\nHello\n{/template}\n", "symbol": "demo", "version": null}),
  make({"slug": "conll-u", "name": "CoNLL-U", "ext": ".conllu,.conll", "markers": [], "comment": "#", "sample": "1\tHello\t_\tNOUN\t_\t_\t0\troot\t_\t_\n# sent_id = 1\n# text = Hello\n", "symbol": "sent_id", "version": null}),
  make({"slug": "cue-sheet", "name": "Cue Sheet", "ext": ".cue", "markers": [], "comment": "REM", "sample": "PERFORMER \"Demo\"\nREM GENRE Demo\nFILE \"demo.wav\" WAVE\n  TRACK 01 AUDIO\n    TITLE \"Demo\"\n    INDEX 01 00:00:00\n", "symbol": "PERFORMER", "version": null}),
  make({"slug": "cylc", "name": "Cylc", "ext": ".cylc", "markers": [], "comment": "#", "sample": "[scheduling]\n    [[dependencies]]\n        graph = demo\n", "symbol": "scheduling", "version": null}),
  make({"slug": "dns-zone", "name": "DNS Zone", "ext": ".zone,.arpa", "markers": [], "comment": ";", "sample": "$TTL 3600\n@ IN SOA ns.example.com. admin.example.com. (\n  1 3600 600 86400 3600 )\n@ IN NS ns.example.com.\n", "symbol": "SOA", "version": null}),
  make({"slug": "darcs-patch", "name": "Darcs Patch", "ext": ".darcspatch,.dpatch", "markers": [], "comment": "#", "sample": "[demo\nuser@example.com\n* add demo\n]\n---\n", "symbol": "demo", "version": null}),
  make({"slug": "debian-package-control-file", "name": "Debian Package Control File", "ext": ".dsc", "markers": [], "comment": "#", "sample": "Format: 3.0 (native)\nSource: demo\nBinary: demo\nArchitecture: all\n", "symbol": "Source", "version": null}),
  make({"slug": "directx-3d-file", "name": "DirectX 3D File", "ext": ".x", "markers": [], "comment": "//", "sample": "xof 0303txt 0032\nFrame Demo {\n  FrameTransformMatrix {\n    1.0,0,0,0, 0,1,0,0, 0,0,1,0, 0,0,0,1;;\n  }\n}\n", "symbol": "Frame", "version": null}),
  make({"slug": "ecere-projects", "name": "Ecere Projects", "ext": ".epj", "markers": [], "comment": "<!--", "sample": "<?xml version=\"1.0\"?>\n<project name=\"demo\">\n  <target name=\"demo\"/>\n</project>\n", "symbol": "project", "version": null}),
]

export const batch65 = [
  make({"slug": "ecmarkup", "name": "Ecmarkup", "ext": ".html", "markers": [], "comment": "<!--", "sample": "<!doctype html>\n<emu-clause id=\"demo\">\n  <h1>Demo</h1>\n</emu-clause>\n", "symbol": "emu-clause", "version": null}),
  make({"slug": "edje-data-collection", "name": "Edje Data Collection", "ext": ".edc", "markers": [], "comment": "//", "sample": "collections {\n  group { name: \"demo\";\n    parts {}\n  }\n}\n", "symbol": "collections", "version": null}),
  make({"slug": "figlet-font", "name": "FIGlet Font", "ext": ".flf", "markers": [], "comment": "#", "sample": "flf2a$ 6 5 20 15 3 0 143 229\nDemo\n", "symbol": "flf2a$", "version": null}),
  make({"slug": "flatbuffers", "name": "FlatBuffers", "ext": ".fbs", "markers": [], "comment": "//", "sample": "namespace demo;\ntable Monster {\n  name: string;\n}\nroot_type Monster;\n", "symbol": "Monster", "version": null}),
  make({"slug": "genero-per", "name": "Genero per", "ext": ".per", "markers": [], "comment": "#", "sample": "SCHEMA demo\nDEFINE name STRING\n", "symbol": "demo", "version": null}),
  make({"slug": "gerber-image", "name": "Gerber Image", "ext": ".gbr,.cmp,.gbl,.gbo …", "markers": [], "comment": "G04", "sample": "%FSLAX46Y46*%\n%MOMM*%\nG01*\nX0Y0D02*\nM02*\n", "symbol": "FSLAX46Y46", "version": null}),
  make({"slug": "git-config", "name": "Git Config", "ext": ".gitconfig", "markers": [], "comment": "#", "sample": "[user]\n    name = Demo\n[core]\n    editor = vim\n", "symbol": "user", "version": null}),
  make({"slug": "glyph-bitmap-distribution-format", "name": "Glyph Bitmap Distribution Format", "ext": ".bdf", "markers": [], "comment": "COMMENT", "sample": "STARTFONT 2.1\nFONT demo\nSIZE 12 75 75\nENDFONT\n", "symbol": "demo", "version": null}),
  make({"slug": "graph-modeling-language", "name": "Graph Modeling Language", "ext": ".gml", "markers": [], "comment": "#", "sample": "graph [\n  node [ id 1 label \"Demo\" ]\n]\n", "symbol": "graph", "version": null}),
  make({"slug": "gtkrc", "name": "GtkRC", "ext": ".gtkrc", "markers": [], "comment": "#", "sample": "style \"demo\" {\n  bg[NORMAL] = \"#fff\"\n}\n", "symbol": "style", "version": null}),
]

export const batch66 = [
  make({"slug": "hocon", "name": "HOCON", "ext": ".hocon", "markers": [], "comment": "#", "sample": "demo {\n  name = \"Demo\"\n  enabled = true\n}\n", "symbol": "demo", "version": null}),
  make({"slug": "html-plusecr", "name": "HTML+ECR", "ext": ".ecr", "markers": [], "comment": "<%#", "sample": "<div class=\"demo\"><%= @name %></div>\n<%# demo %>\n", "symbol": "div", "version": null}),
  make({"slug": "html-pluseex", "name": "HTML+EEX", "ext": ".eex", "markers": [], "comment": "<%#", "sample": "<div class=\"demo\"><%= @name %></div>\n<%# demo %>\n", "symbol": "div", "version": null}),
  make({"slug": "html-pluserb", "name": "HTML+ERB", "ext": ".erb,.erb.deface,.rhtml", "markers": [], "comment": "<%#", "sample": "<div class=\"demo\"><%= @name %></div>\n<%# demo %>\n", "symbol": "div", "version": null}),
  make({"slug": "html-plusphp", "name": "HTML+PHP", "ext": ".phtml", "markers": [], "comment": "//", "sample": "<?php $name = \"Demo\"; ?>\n<div><?= $name ?></div>\n", "symbol": "div", "version": null}),
  make({"slug": "html-plusrazor", "name": "HTML+Razor", "ext": ".cshtml,.razor", "markers": [], "comment": "@*", "sample": "<div>@Model.Name</div>\n@* demo *@\n", "symbol": "div", "version": null}),
  make({"slug": "hxml", "name": "HXML", "ext": ".hxml", "markers": [], "comment": "#", "sample": "-cp src\n-main Demo\n-js demo.js\n", "symbol": "Demo", "version": null}),
  make({"slug": "hosts-file", "name": "Hosts File", "ext": "", "markers": ["hosts"], "comment": "#", "sample": "127.0.0.1 localhost\n::1 localhost\n", "symbol": "localhost", "version": null}),
  make({"slug": "irc-log", "name": "IRC log", "ext": ".irclog,.weechatlog", "markers": [], "comment": "#", "sample": "[12:00] <demo> hello\n[12:01] <demo> world\n", "symbol": "demo", "version": null}),
  make({"slug": "json-with-comments", "name": "JSON with Comments", "ext": ".jsonc,.code-snippets,.code-workspace,.hujson …", "markers": [], "comment": "//", "sample": "{\n  // demo\n  \"name\": \"Demo\"\n}\n", "symbol": "name", "version": null}),
]

export const batch67 = [
  make({"slug": "java-properties", "name": "Java Properties", "ext": ".properties", "markers": [], "comment": "#", "sample": "name=Demo\nversion=1\n", "symbol": "name", "version": null}),
  make({"slug": "java-server-pages", "name": "Java Server Pages", "ext": ".jsp,.tag", "markers": [], "comment": "<%--", "sample": "<%@ page language=\"java\" %>\n<% String name = \"Demo\"; %>\n<div><%= name %></div>\n", "symbol": "div", "version": null}),
  make({"slug": "javascript-pluserb", "name": "JavaScript+ERB", "ext": ".erb", "markers": [], "comment": "//", "sample": "<% const demo = 1; %>\nfunction hello() { return demo; }\n", "symbol": "hello", "version": null}),
  make({"slug": "jetbrains-mps", "name": "JetBrains MPS", "ext": ".mps,.mpl,.msd", "markers": [], "comment": "//", "sample": "module demo\n", "symbol": "demo", "version": null}),
  make({"slug": "kdl", "name": "KDL", "ext": ".kdl", "markers": [], "comment": "//", "sample": "demo {\n  name \"Demo\"\n}\n", "symbol": "demo", "version": null}),
  make({"slug": "linux-kernel-module", "name": "Linux Kernel Module", "ext": ".mod", "markers": [], "comment": "#", "sample": "name demo\nfilename demo.ko\nlicense GPL\ndepends\n", "symbol": "name", "version": null}),
  make({"slug": "m3u", "name": "M3U", "ext": ".m3u,.m3u8", "markers": [], "comment": "#", "sample": "demo.mp3\n#EXTM3U\n#EXTINF:123,Demo\n", "symbol": "EXTM3U", "version": null}),
  make({"slug": "mtml", "name": "MTML", "ext": ".mtml", "markers": [], "comment": "<!--", "sample": "<mt:Demo>\n  <mt:Var name=\"demo\">\n</mt:Demo>\n", "symbol": "mt:Demo", "version": null}),
  make({"slug": "microsoft-developer-studio-project", "name": "Microsoft Developer Studio Project", "ext": ".dsp", "markers": [], "comment": "#", "sample": "Target: demo\n# Microsoft Developer Studio Project File\n", "symbol": "demo", "version": null}),
  make({"slug": "microsoft-visual-studio-solution", "name": "Microsoft Visual Studio Solution", "ext": ".sln", "markers": [], "comment": "#", "sample": "Microsoft Visual Studio Solution File, Format Version 12.00\nProject(\"{00000000-0000-0000-0000-000000000000}\") = \"demo\", \"demo.csproj\", \"{00000000-0000-0000-0000-000000000000}\"\nEndProject\n", "symbol": "Project", "version": null}),
]

export const batch68 = [
  make({"slug": "netlinx-pluserb", "name": "NetLinx+ERB", "ext": ".erb", "markers": [], "comment": "'", "sample": "PROGRAM_NAME='Demo'\n<%# demo %>\n", "symbol": "PROGRAM_NAME", "version": null}),
  make({"slug": "nunjucks", "name": "Nunjucks", "ext": ".njk", "markers": [], "comment": "{#", "sample": "{% set demo = \"value\" %}\n<div>{{ demo }}</div>\n", "symbol": "div", "version": null}),
  make({"slug": "omnet-plus-plus-msg", "name": "OMNeT++ MSG", "ext": ".msg", "markers": [], "comment": "//", "sample": "message Demo {\n  int value;\n}\n", "symbol": "Demo", "version": null}),
  make({"slug": "omnet-plus-plus-ned", "name": "OMNeT++ NED", "ext": ".ned", "markers": [], "comment": "//", "sample": "simple Demo {\n  gates:\n    input in;\n}\n", "symbol": "Demo", "version": null}),
  make({"slug": "object-data-instance-notation", "name": "Object Data Instance Notation", "ext": ".odin", "markers": [], "comment": "#", "sample": "demo = {\n  name = \"Demo\"\n}\n", "symbol": "demo", "version": null}),
  make({"slug": "openstep-property-list", "name": "OpenStep Property List", "ext": ".plist,.glyphs", "markers": [], "comment": "//", "sample": "{\n  name = \"Demo\";\n}\n", "symbol": "name", "version": null}),
  make({"slug": "opentype-feature-file", "name": "OpenType Feature File", "ext": ".fea", "markers": [], "comment": "#", "sample": "feature liga {\n  sub f i by fi;\n} liga;\n", "symbol": "liga", "version": null}),
  make({"slug": "parrot-internal-representation", "name": "Parrot Internal Representation", "ext": ".pir", "markers": [], "comment": "#", "sample": ".sub main\n  say \"Hello\"\n.end\n", "symbol": "main", "version": null}),
  make({"slug": "pod-6", "name": "Pod 6", "ext": ".pod,.pod6", "markers": [], "comment": "#", "sample": "=begin pod\n=NAME Demo\n=end pod\n", "symbol": "NAME", "version": null}),
  make({"slug": "quartus-simulation-ip", "name": "Quartus Simulation IP", "ext": ".sip", "markers": [], "comment": "<!--", "sample": "<?xml version=\"1.0\"?>\n<project name=\"demo\">\n</project>\n", "symbol": "project", "version": null}),
]

export const batch69 = [
  make({"slug": "rmarkdown", "name": "RMarkdown", "ext": ".rmd", "markers": [], "comment": "<!--", "sample": "---\ntitle: \"Demo\"\n---\n\n# Demo\n", "symbol": "title", "version": null}),
  make({"slug": "runoff", "name": "RUNOFF", "ext": ".rnh,.rno", "markers": [], "comment": ".!", "sample": ".title Demo\nHello\n", "symbol": "title", "version": null}),
  make({"slug": "rich-text-format", "name": "Rich Text Format", "ext": ".rtf", "markers": [], "comment": "//", "sample": "{\\rtf1\\ansi\n{\\fonttbl{\\f0 Arial;}}\n\\f0\\fs24 Hello\n}\n", "symbol": "rtf1", "version": null}),
  make({"slug": "robots-exclusion-rules", "name": "Robots Exclusion Rules", "ext": ".txt", "markers": ["robots.txt"], "comment": "#", "sample": "User-agent: *\nDisallow: /private\n", "symbol": "User-agent", "version": null}),
  make({"slug": "roff-manpage", "name": "Roff Manpage", "ext": ".1,.1in,.1m,.1x …", "markers": [], "comment": ".\"", "sample": ".TH DEMO 1\n.SH NAME\ndemo \\- example\n", "symbol": "TH", "version": null}),
  make({"slug": "selinux-policy", "name": "SELinux Policy", "ext": ".te", "markers": [], "comment": "#", "sample": "policy_module(demo, 1.0)\nallow demo_t self:process { fork };\n", "symbol": "demo", "version": null}),
  make({"slug": "srecode-template", "name": "SRecode Template", "ext": ".srt", "markers": [], "comment": ";;", "sample": "{{name}} demo\n", "symbol": "name", "version": null}),
  make({"slug": "ssh-config", "name": "SSH Config", "ext": "", "markers": ["ssh_config"], "comment": "#", "sample": "Host demo\n  HostName example.com\n  User demo\n", "symbol": "demo", "version": null}),
  make({"slug": "scaml", "name": "Scaml", "ext": ".scaml", "markers": [], "comment": "-#", "sample": "- @name = \"Demo\"\n%div= @name\n", "symbol": "div", "version": null}),
  make({"slug": "spline-font-database", "name": "Spline Font Database", "ext": ".sfd", "markers": [], "comment": "#", "sample": "SplineFontDB: 3.2\nFontName: Demo\n", "symbol": "Demo", "version": null}),
]

export const batch70 = [
  make({"slug": "sugarss", "name": "SugarSS", "ext": ".sss", "markers": [], "comment": "//", "sample": ".demo\n  color: red\n", "symbol": "demo", "version": null}),
  make({"slug": "survex-data", "name": "Survex data", "ext": ".svx", "markers": [], "comment": ";", "sample": "*begin demo\n*end demo\n", "symbol": "demo", "version": null}),
  make({"slug": "tmdl", "name": "TMDL", "ext": ".tmdl", "markers": [], "comment": "//", "sample": "table Demo\n  column Name\n", "symbol": "Demo", "version": null}),
  make({"slug": "tsplib-data", "name": "TSPLIB data", "ext": ".tsp", "markers": [], "comment": "#", "sample": "NAME: demo\nTYPE: TSP\nDIMENSION: 3\nEOF\n", "symbol": "NAME", "version": null}),
  make({"slug": "textgrid", "name": "TextGrid", "ext": ".textgrid", "markers": [], "comment": "#", "sample": "File type = \"ooTextFile\"\nObject class = \"TextGrid\"\n", "symbol": "ooTextFile", "version": null}),
  make({"slug": "tor-config", "name": "Tor Config", "ext": "", "markers": ["torrc"], "comment": "#", "sample": "SocksPort 9050\nExitPolicy reject *:*\n", "symbol": "SocksPort", "version": null}),
  make({"slug": "type-language", "name": "Type Language", "ext": ".tl", "markers": [], "comment": "//", "sample": "demo#1234 name:string = Name;\n", "symbol": "demo", "version": null}),
  make({"slug": "valve-data-format", "name": "Valve Data Format", "ext": ".vdf,.vmf", "markers": [], "comment": "//", "sample": "\"Demo\"\n{\n  \"name\" \"Demo\"\n}\n", "symbol": "Demo", "version": null}),
  make({"slug": "velocity-template-language", "name": "Velocity Template Language", "ext": ".vtl", "markers": [], "comment": "##", "sample": "#set($name = \"Demo\")\n<div>$name</div>\n", "symbol": "div", "version": null}),
  make({"slug": "vespa-schema-definition", "name": "Vespa Schema Definition", "ext": ".sd", "markers": [], "comment": "#", "sample": "schema demo {\n  field name type string {}\n}\n", "symbol": "demo", "version": null}),
]

export const batch71 = [
  make({"slug": "visual-basic-net", "name": "Visual Basic .NET", "ext": ".vb,.vbhtml", "markers": [], "comment": "'", "sample": "Module Demo\n  Sub Main()\n  End Sub\nEnd Module\n", "symbol": "Demo", "version": null}),
  make({"slug": "wavefront-material", "name": "Wavefront Material", "ext": ".mtl", "markers": [], "comment": "#", "sample": "newmtl demo\nKd 1.0 1.0 1.0\n", "symbol": "demo", "version": null}),
  make({"slug": "wavefront-object", "name": "Wavefront Object", "ext": ".obj", "markers": [], "comment": "#", "sample": "o demo\nv 0.0 0.0 0.0\nf 1 1 1\n", "symbol": "demo", "version": null}),
  make({"slug": "webassembly-interface-type", "name": "WebAssembly Interface Type", "ext": ".wit", "markers": [], "comment": "//", "sample": "package demo:example;\ninterface demo {\n  run: func();\n}\n", "symbol": "demo:example", "version": null}),
  make({"slug": "webvtt", "name": "WebVTT", "ext": ".vtt", "markers": [], "comment": "NOTE", "sample": "WEBVTT\n\n00:00:00.000 --> 00:00:02.000\nHello\n", "symbol": "WEBVTT", "version": null}),
  make({"slug": "wget-config", "name": "Wget Config", "ext": "", "markers": ["wgetrc"], "comment": "#", "sample": "recursive = on\nlevel = 2\n", "symbol": "recursive", "version": null}),
  make({"slug": "win32-message-file", "name": "Win32 Message File", "ext": ".mc", "markers": [], "comment": ";", "sample": "MessageId=1\nSeverity=Error\nSymbolicName=DEMO_ERROR\nLanguage=English\n", "symbol": "MessageId", "version": null}),
  make({"slug": "windows-registry-entries", "name": "Windows Registry Entries", "ext": ".reg", "markers": [], "comment": ";", "sample": "Windows Registry Editor Version 5.00\n\n[HKEY_CURRENT_USER\\Software\\Demo]\n\"Name\"=\"Demo\"\n", "symbol": "HKEY_CURRENT_USER", "version": null}),
  make({"slug": "world-of-warcraft-addon-data", "name": "World of Warcraft Addon Data", "ext": ".toc", "markers": [], "comment": "# ", "sample": "## Interface: 110000\n## Title: Demo\n", "symbol": "Interface", "version": null}),
  make({"slug": "x-bitmap", "name": "X BitMap", "ext": ".xbm", "markers": [], "comment": "//", "sample": "#define demo_width 8\nstatic unsigned char demo_bits[] = { 0x00 };\n", "symbol": "demo_width", "version": null}),
]

export const batch72 = [
  make({"slug": "x-pixmap", "name": "X PixMap", "ext": ".xpm,.pm", "markers": [], "comment": "//", "sample": "/* XPM */\nstatic char *demo[] = {\n\"8 8 1 1\",\n\"a c #000000\",\n};\n", "symbol": "demo", "version": null}),
  make({"slug": "xcompose", "name": "XCompose", "ext": "", "markers": ["XCompose"], "comment": "#", "sample": "<Multi_key> <a> <b> : \"demo\"\n", "symbol": "Multi_key", "version": null}),
  make({"slug": "xml-property-list", "name": "XML Property List", "ext": ".plist,.stTheme,.tmCommand,.tmLanguage …", "markers": [], "comment": "<!--", "sample": "<?xml version=\"1.0\"?>\n<plist version=\"1.0\">\n<dict><key>name</key><string>Demo</string></dict>\n</plist>\n", "symbol": "plist", "version": null}),
  make({"slug": "xpages", "name": "XPages", "ext": ".xsp", "markers": [], "comment": "<!--", "sample": "<?xml version=\"1.0\"?>\n<xp:view xmlns:xp=\"http://www.ibm.com/xsp/core\">\n  <xp:label value=\"Demo\"/>\n</xp:view>\n", "symbol": "xp:view", "version": null}),
  make({"slug": "yasnippet", "name": "YASnippet", "ext": ".yasnippet", "markers": [], "comment": "#", "sample": "$0\n# name: demo\n# key: demo\n# --\n", "symbol": "name", "version": null}),
  make({"slug": "zmodel", "name": "Zmodel", "ext": ".zmodel", "markers": [], "comment": "//", "sample": "model Demo {\n  id Int @id\n  name String\n}\n", "symbol": "Demo", "version": null}),
  make({"slug": "curl-config", "name": "cURL Config", "ext": "", "markers": ["curlrc"], "comment": "#", "sample": "silent\nshow-error\n", "symbol": "silent", "version": null}),
  make({"slug": "kvlang", "name": "kvlang", "ext": ".kv", "markers": [], "comment": "#", "sample": "<Demo>:\n  name: \"Demo\"\n", "symbol": "Demo", "version": null}),
  make({"slug": "mdsvex", "name": "mdsvex", "ext": ".svx", "markers": [], "comment": "<!--", "sample": "<script>\n  let demo = \"value\";\n</script>\n<div>{demo}</div>\n", "symbol": "div", "version": null}),
  make({"slug": "pkg-config", "name": "pkg-config", "ext": ".pc,.pc.in", "markers": [], "comment": "#", "sample": "Name: Demo\nVersion: 1.0\nLibs: -ldemo\n", "symbol": "Name", "version": null}),
]

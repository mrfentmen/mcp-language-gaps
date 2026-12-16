# 100 MCP servers that do not exist

**Live check date:** 2026-11-09  
**Candidates checked:** 280  
**No dedicated MCP found:** 100  
**Sources:** Official MCP Registry, npm, GitHub  

The short answer: **these 100 languages and formats have no dedicated MCP server**
in the live catalogs checked on 2026-11-09. Each row returned zero dedicated
matches in the Official MCP Registry, npm, and GitHub repository search.

## Why this list is new

The old register listed 321 uncovered languages. Since then this project has
published **1,804 live registry entries** and **1,299 npm packages**. Live checks
show **303 of those 321 gaps are now filled**. Only 18 of the old programming
gaps remain, so this report widens the search to GitHub Linguist data, markup,
and prose formats, plus the remaining programming gaps.

## Method

For every candidate, three live checks were run:

1. `registry.modelcontextprotocol.io/v0/servers?search=<name>`
2. `registry.npmjs.org/-/v1/search?text=<name> mcp`
3. `gh search repos "<name> mcp"`

A candidate stays on the list only when all three return **no dedicated server**
for that exact language or format. Exact-token matching and manual review removed
name collisions and generic tools. Formats that already have an adjacent dedicated
MCP were removed, including OpenAPI, Unity, Gradle, Protobuf, SRT, Terraform,
Firestore, SpiceDB, tree-sitter, EditorConfig, LTspice, MiniZinc, GameMaker,
ImHex, JTE, VB6, CWL, Vim, ROS, Caddy, Graphviz, Maven, OWL, and KiCad.

## The 100 gaps

`Live hits` is registry / npm / GitHub. All rows are **0 / 0 / 0**.

| # | Language or format | Type | Extensions | Suggested package | Live hits |
|---:|---|---|---|---|---|
| 1 | 2-Dimensional Array | data | .2da | `@mrfentmen/2-dimensional-array-mcp` | 0 / 0 / 0 |
| 2 | Adblock Filter List | data | .txt | `@mrfentmen/adblock-filter-list-mcp` | 0 / 0 / 0 |
| 3 | Adobe Font Metrics | data | .afm | `@mrfentmen/adobe-font-metrics-mcp` | 0 / 0 / 0 |
| 4 | Ant Build System | data | — | `@mrfentmen/ant-build-system-mcp` | 0 / 0 / 0 |
| 5 | ApacheConf | data | .apacheconf, .vhost | `@mrfentmen/apacheconf-mcp` | 0 / 0 / 0 |
| 6 | BIRD2 | data | — | `@mrfentmen/bird2-mcp` | 0 / 0 / 0 |
| 7 | Bikeshed | markup | .bs | `@mrfentmen/bikeshed-mcp` | 0 / 0 / 0 |
| 8 | BuildStream | data | .bst | `@mrfentmen/buildstream-mcp` | 0 / 0 / 0 |
| 9 | CODEOWNERS | data | — | `@mrfentmen/codeowners-mcp` | 0 / 0 / 0 |
| 10 | COLLADA | data | .dae | `@mrfentmen/collada-mcp` | 0 / 0 / 0 |
| 11 | Cabal Config | data | .cabal | `@mrfentmen/cabal-config-mcp` | 0 / 0 / 0 |
| 12 | Closure Templates | markup | .soy | `@mrfentmen/closure-templates-mcp` | 0 / 0 / 0 |
| 13 | CoNLL-U | data | .conllu, .conll | `@mrfentmen/conll-u-mcp` | 0 / 0 / 0 |
| 14 | Cue Sheet | data | .cue | `@mrfentmen/cue-sheet-mcp` | 0 / 0 / 0 |
| 15 | Cylc | data | .cylc | `@mrfentmen/cylc-mcp` | 0 / 0 / 0 |
| 16 | DNS Zone | data | .zone, .arpa | `@mrfentmen/dns-zone-mcp` | 0 / 0 / 0 |
| 17 | Darcs Patch | data | .darcspatch, .dpatch | `@mrfentmen/darcs-patch-mcp` | 0 / 0 / 0 |
| 18 | Debian Package Control File | data | .dsc | `@mrfentmen/debian-package-control-file-mcp` | 0 / 0 / 0 |
| 19 | DirectX 3D File | data | .x | `@mrfentmen/directx-3d-file-mcp` | 0 / 0 / 0 |
| 20 | Ecere Projects | data | .epj | `@mrfentmen/ecere-projects-mcp` | 0 / 0 / 0 |
| 21 | Ecmarkup | markup | .html | `@mrfentmen/ecmarkup-mcp` | 0 / 0 / 0 |
| 22 | Edje Data Collection | data | .edc | `@mrfentmen/edje-data-collection-mcp` | 0 / 0 / 0 |
| 23 | FIGlet Font | data | .flf | `@mrfentmen/figlet-font-mcp` | 0 / 0 / 0 |
| 24 | FlatBuffers | data | .fbs | `@mrfentmen/flatbuffers-mcp` | 0 / 0 / 0 |
| 25 | Genero per | markup | .per | `@mrfentmen/genero-per-mcp` | 0 / 0 / 0 |
| 26 | Gerber Image | data | .gbr, .cmp, .gbl, .gbo … | `@mrfentmen/gerber-image-mcp` | 0 / 0 / 0 |
| 27 | Git Config | data | .gitconfig | `@mrfentmen/git-config-mcp` | 0 / 0 / 0 |
| 28 | Glyph Bitmap Distribution Format | data | .bdf | `@mrfentmen/glyph-bitmap-distribution-format-mcp` | 0 / 0 / 0 |
| 29 | Graph Modeling Language | data | .gml | `@mrfentmen/graph-modeling-language-mcp` | 0 / 0 / 0 |
| 30 | GtkRC | data | .gtkrc | `@mrfentmen/gtkrc-mcp` | 0 / 0 / 0 |
| 31 | HOCON | data | .hocon | `@mrfentmen/hocon-mcp` | 0 / 0 / 0 |
| 32 | HTML+ECR | markup | .ecr | `@mrfentmen/html-plusecr-mcp` | 0 / 0 / 0 |
| 33 | HTML+EEX | markup | .html.eex, .heex, .leex | `@mrfentmen/html-pluseex-mcp` | 0 / 0 / 0 |
| 34 | HTML+ERB | markup | .erb, .erb.deface, .rhtml | `@mrfentmen/html-pluserb-mcp` | 0 / 0 / 0 |
| 35 | HTML+PHP | markup | .phtml | `@mrfentmen/html-plusphp-mcp` | 0 / 0 / 0 |
| 36 | HTML+Razor | markup | .cshtml, .razor | `@mrfentmen/html-plusrazor-mcp` | 0 / 0 / 0 |
| 37 | HXML | data | .hxml | `@mrfentmen/hxml-mcp` | 0 / 0 / 0 |
| 38 | Hosts File | data | — | `@mrfentmen/hosts-file-mcp` | 0 / 0 / 0 |
| 39 | IRC log | data | .irclog, .weechatlog | `@mrfentmen/irc-log-mcp` | 0 / 0 / 0 |
| 40 | JSON with Comments | data | .jsonc, .code-snippets, .code-workspace, .hujson … | `@mrfentmen/json-with-comments-mcp` | 0 / 0 / 0 |
| 41 | Java Properties | data | .properties | `@mrfentmen/java-properties-mcp` | 0 / 0 / 0 |
| 42 | Java Server Pages | programming | .jsp, .tag | `@mrfentmen/java-server-pages-mcp` | 0 / 0 / 0 |
| 43 | JavaScript+ERB | programming | .js.erb | `@mrfentmen/javascript-pluserb-mcp` | 0 / 0 / 0 |
| 44 | JetBrains MPS | programming | .mps, .mpl, .msd | `@mrfentmen/jetbrains-mps-mcp` | 0 / 0 / 0 |
| 45 | KDL | data | .kdl | `@mrfentmen/kdl-mcp` | 0 / 0 / 0 |
| 46 | Linux Kernel Module | data | .mod | `@mrfentmen/linux-kernel-module-mcp` | 0 / 0 / 0 |
| 47 | M3U | data | .m3u, .m3u8 | `@mrfentmen/m3u-mcp` | 0 / 0 / 0 |
| 48 | MTML | markup | .mtml | `@mrfentmen/mtml-mcp` | 0 / 0 / 0 |
| 49 | Microsoft Developer Studio Project | data | .dsp | `@mrfentmen/microsoft-developer-studio-project-mcp` | 0 / 0 / 0 |
| 50 | Microsoft Visual Studio Solution | data | .sln | `@mrfentmen/microsoft-visual-studio-solution-mcp` | 0 / 0 / 0 |
| 51 | NetLinx+ERB | programming | .axs.erb, .axi.erb | `@mrfentmen/netlinx-pluserb-mcp` | 0 / 0 / 0 |
| 52 | Nunjucks | markup | .njk | `@mrfentmen/nunjucks-mcp` | 0 / 0 / 0 |
| 53 | OMNeT++ MSG | programming | .msg | `@mrfentmen/omnet-plus-plus-msg-mcp` | 0 / 0 / 0 |
| 54 | OMNeT++ NED | programming | .ned | `@mrfentmen/omnet-plus-plus-ned-mcp` | 0 / 0 / 0 |
| 55 | Object Data Instance Notation | data | .odin | `@mrfentmen/object-data-instance-notation-mcp` | 0 / 0 / 0 |
| 56 | OpenStep Property List | data | .plist, .glyphs | `@mrfentmen/openstep-property-list-mcp` | 0 / 0 / 0 |
| 57 | OpenType Feature File | data | .fea | `@mrfentmen/opentype-feature-file-mcp` | 0 / 0 / 0 |
| 58 | Parrot Internal Representation | programming | .pir | `@mrfentmen/parrot-internal-representation-mcp` | 0 / 0 / 0 |
| 59 | Pod 6 | prose | .pod, .pod6 | `@mrfentmen/pod-6-mcp` | 0 / 0 / 0 |
| 60 | Quartus Simulation IP | data | .sip | `@mrfentmen/quartus-simulation-ip-mcp` | 0 / 0 / 0 |
| 61 | RMarkdown | prose | .qmd, .rmd | `@mrfentmen/rmarkdown-mcp` | 0 / 0 / 0 |
| 62 | RUNOFF | markup | .rnh, .rno | `@mrfentmen/runoff-mcp` | 0 / 0 / 0 |
| 63 | Rich Text Format | markup | .rtf | `@mrfentmen/rich-text-format-mcp` | 0 / 0 / 0 |
| 64 | Robots Exclusion Rules | data | — | `@mrfentmen/robots-exclusion-rules-mcp` | 0 / 0 / 0 |
| 65 | Roff Manpage | markup | .1, .1in, .1m, .1x … | `@mrfentmen/roff-manpage-mcp` | 0 / 0 / 0 |
| 66 | SELinux Policy | data | .te | `@mrfentmen/selinux-policy-mcp` | 0 / 0 / 0 |
| 67 | SRecode Template | markup | .srt | `@mrfentmen/srecode-template-mcp` | 0 / 0 / 0 |
| 68 | SSH Config | data | — | `@mrfentmen/ssh-config-mcp` | 0 / 0 / 0 |
| 69 | Scaml | markup | .scaml | `@mrfentmen/scaml-mcp` | 0 / 0 / 0 |
| 70 | Spline Font Database | data | .sfd | `@mrfentmen/spline-font-database-mcp` | 0 / 0 / 0 |
| 71 | SugarSS | markup | .sss | `@mrfentmen/sugarss-mcp` | 0 / 0 / 0 |
| 72 | Survex data | data | .svx | `@mrfentmen/survex-data-mcp` | 0 / 0 / 0 |
| 73 | TMDL | data | .tmdl | `@mrfentmen/tmdl-mcp` | 0 / 0 / 0 |
| 74 | TSPLIB data | data | .tsp | `@mrfentmen/tsplib-data-mcp` | 0 / 0 / 0 |
| 75 | TextGrid | data | .TextGrid | `@mrfentmen/textgrid-mcp` | 0 / 0 / 0 |
| 76 | Tor Config | data | — | `@mrfentmen/tor-config-mcp` | 0 / 0 / 0 |
| 77 | Type Language | data | .tl | `@mrfentmen/type-language-mcp` | 0 / 0 / 0 |
| 78 | Valve Data Format | data | .vdf, .vmf | `@mrfentmen/valve-data-format-mcp` | 0 / 0 / 0 |
| 79 | Velocity Template Language | markup | .vtl | `@mrfentmen/velocity-template-language-mcp` | 0 / 0 / 0 |
| 80 | Vespa Schema Definition | data | .sd | `@mrfentmen/vespa-schema-definition-mcp` | 0 / 0 / 0 |
| 81 | Visual Basic .NET | programming | .vb, .vbhtml | `@mrfentmen/visual-basic-net-mcp` | 0 / 0 / 0 |
| 82 | Wavefront Material | data | .mtl | `@mrfentmen/wavefront-material-mcp` | 0 / 0 / 0 |
| 83 | Wavefront Object | data | .obj | `@mrfentmen/wavefront-object-mcp` | 0 / 0 / 0 |
| 84 | WebAssembly Interface Type | data | .wit | `@mrfentmen/webassembly-interface-type-mcp` | 0 / 0 / 0 |
| 85 | WebVTT | data | .vtt | `@mrfentmen/webvtt-mcp` | 0 / 0 / 0 |
| 86 | Wget Config | data | — | `@mrfentmen/wget-config-mcp` | 0 / 0 / 0 |
| 87 | Win32 Message File | data | .mc | `@mrfentmen/win32-message-file-mcp` | 0 / 0 / 0 |
| 88 | Windows Registry Entries | data | .reg | `@mrfentmen/windows-registry-entries-mcp` | 0 / 0 / 0 |
| 89 | World of Warcraft Addon Data | data | .toc | `@mrfentmen/world-of-warcraft-addon-data-mcp` | 0 / 0 / 0 |
| 90 | X BitMap | data | .xbm | `@mrfentmen/x-bitmap-mcp` | 0 / 0 / 0 |
| 91 | X PixMap | data | .xpm, .pm | `@mrfentmen/x-pixmap-mcp` | 0 / 0 / 0 |
| 92 | XCompose | data | — | `@mrfentmen/xcompose-mcp` | 0 / 0 / 0 |
| 93 | XML Property List | data | .plist, .stTheme, .tmCommand, .tmLanguage … | `@mrfentmen/xml-property-list-mcp` | 0 / 0 / 0 |
| 94 | XPages | data | .xsp-config, .xsp.metadata | `@mrfentmen/xpages-mcp` | 0 / 0 / 0 |
| 95 | YASnippet | markup | .yasnippet | `@mrfentmen/yasnippet-mcp` | 0 / 0 / 0 |
| 96 | Zmodel | data | .zmodel | `@mrfentmen/zmodel-mcp` | 0 / 0 / 0 |
| 97 | cURL Config | data | — | `@mrfentmen/curl-config-mcp` | 0 / 0 / 0 |
| 98 | kvlang | markup | .kv | `@mrfentmen/kvlang-mcp` | 0 / 0 / 0 |
| 99 | mdsvex | markup | .svx | `@mrfentmen/mdsvex-mcp` | 0 / 0 / 0 |
| 100 | pkg-config | data | .pc, .pc.in | `@mrfentmen/pkg-config-mcp` | 0 / 0 / 0 |

## Breakdown

| Type | Count |
|---|---:|
| data | 69 |
| markup | 21 |
| prose | 2 |
| programming | 8 |
| **total** | **100** |

## Limits

- "Does not exist" means **no dedicated MCP was found in the three live sources** on 2026-11-09.
- A private, unlisted, or newly published server may exist outside those sources.
- Generic LSP bridges and generic file tools are not counted as dedicated language MCPs.
- Suggested package names are proposals, not published packages.
- Programming-language counts use the GitHub Linguist list; niche languages outside Linguist are not covered.

## Files

- `data/missing-100.csv` — machine-readable list
- `reports/missing-100.md` — this report

## Bottom line

**100 MCP servers still do not exist.** Most are data, config, markup, and template
formats that no one has wrapped yet. That is the next build queue.

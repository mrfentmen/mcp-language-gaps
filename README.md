# Programming languages without a dedicated MCP server

**Desk-check date:** 2026-11-07  
**Languages checked:** 572  
**Verified dedicated MCP:** 251  
**Generic LSP only:** 29  
**Possible match, needs review:** 4  
**No MCP found:** 288  
**Not covered by a verified dedicated MCP:** **321**

The short answer: **hundreds of languages still have no dedicated MCP server.**
Most of them are small, old, niche, or domain-specific languages. That is the gap.

## What this is

This is a coverage register, not a claim that every language has been searched forever.
It checks one language list against five large MCP catalogs:

- GitHub Linguist `languages.yml` — 569 programming languages
- Official MCP Registry — 9,298 current server names after version dedupe
- mcpHQ — 707 curated servers
- punkpeye awesome-mcp-servers — about 5,000 listed servers
- This project's published MCP index — 1,114 packages

Total searchable documents: **15,747**.

## Status meanings

| Status | Meaning |
| --- | --- |
| **covered** | A real MCP server for that language was found and checked. |
| **partial** | A generic LSP bridge exists, but no dedicated language MCP was found. |
| **candidate** | A name match exists, but it is not confirmed as a language MCP. |
| **missing** | No dedicated MCP and no generic LSP found in the checked catalogs. |

`partial` is still a gap. A generic LSP gives code intelligence. It usually does not
give build, test, package, format, lint, run, or project-scaffold tools.

## Covered languages

These are the languages with a dedicated MCP that was checked by hand.

| Language | Evidence |
| --- | --- |
| **1C Enterprise** | 1C Enterprise MCP built by this project; 20 tools |
| **4D** | 4D MCP built by this project; 20 tools |
| **ABAP** | ABAP MCP built by this project; 20 tools |
| **ABAP CDS** | ABAP CDS MCP built by this project; 20 tools |
| **Ada** | Ada MCP built by this project; 20 tools |
| **Agda** | Agda MCP built by this project; 20 tools |
| **AGS Script** | AGS Script MCP built by this project; 20 tools |
| **AIDL** | AIDL MCP built by this project; 20 tools |
| **Aiken** | Aiken MCP built by this project; 20 tools |
| **AL** | AL MCP built by this project; 20 tools |
| **Aleo** | Aleo MCP built by this project; 20 tools |
| **Alloy** | Alloy MCP built by this project; 20 tools |
| **Alpine Abuild** | Alpine Abuild MCP built by this project; 20 tools |
| **AngelScript** | AngelScript MCP built by this project; 20 tools |
| **Apex** | Apex MCP built by this project; 20 tools |
| **APL** | APL MCP built by this project; 20 tools |
| **AppleScript** | AppleScript MCP built by this project; 20 tools |
| **ArkTS** | ArkTS MCP built by this project; 20 tools |
| **Assembly** | Assembly MCP built by this project; 20 tools |
| **Asymptote** | Asymptote MCP built by this project; 20 tools |
| **ATS** | ATS MCP built by this project; 20 tools |
| **AutoHotkey** | AutoHotkey MCP built by this project; 20 tools |
| **AutoIt** | AutoIt MCP built by this project; 20 tools |
| **Awk** | Awk MCP built by this project; 20 tools |
| **B** | B MCP built by this project; 20 tools |
| **B (Formal Method)** | B (Formal Method) MCP built by this project; 20 tools |
| **Ballerina** | Ballerina MCP built by this project; 20 tools |
| **BASIC** | BASIC MCP built by this project; 20 tools |
| **Batchfile** | Batchfile MCP built by this project; 20 tools |
| **Beef** | Beef MCP built by this project; 20 tools |
| **Bicep** | Bicep MCP built by this project; 20 tools |
| **Bluespec** | Bluespec MCP built by this project; 20 tools |
| **Boo** | Boo MCP built by this project; 20 tools |
| **Boogie** | Boogie MCP built by this project; 20 tools |
| **BQN** | bqn-mcp exists in awesome-servers |
| **C3** | C3 MCP built by this project; 20 tools |
| **Cadence** | Cadence MCP built by this project; 20 tools |
| **Cairo** | Cairo MCP built by this project; 20 tools |
| **Cairo Zero** | Cairo Zero MCP built by this project; 20 tools |
| **CameLIGO** | CameLIGO MCP built by this project; 20 tools |
| **Cangjie** | Cangjie MCP built by this project; 20 tools |
| **Carbon** | Carbon MCP built by this project; 20 tools |
| **Ceylon** | Ceylon MCP built by this project; 20 tools |
| **Chapel** | Chapel MCP built by this project; 20 tools |
| **ChucK** | ChucK MCP built by this project; 20 tools |
| **Circom** | Circom MCP built by this project; 20 tools |
| **Clarity** | Clarity MCP built by this project; 20 tools |
| **Classic ASP** | Classic ASP MCP built by this project; 20 tools |
| **Clean** | Clean MCP built by this project; 20 tools |
| **Clojure** | Clojure MCP built by this project; 20 tools |
| **CMake** | CMake MCP built by this project; 20 tools |
| **COBOL** | cobolMCP, cobol-parser-mcp, mainframe-architect-mcp |
| **Common Lisp** | Common Lisp MCP built by this project; 20 tools |
| **Component Pascal** | Component Pascal MCP built by this project; 20 tools |
| **Cool** | Cool MCP built by this project; 20 tools |
| **CQL** | CQL MCP built by this project; 20 tools |
| **Crystal** | Crystal MCP exposes crystal tool/ameba/shard.lock |
| **Csound** | Csound MCP built by this project; 20 tools |
| **Cuda** | CUDA MCP built by this project; 20 tools |
| **CUE** | CUE MCP built by this project; 20 tools |
| **Curry** | Curry MCP built by this project; 20 tools |
| **Cypher** | Cypher MCP built by this project; 20 tools |
| **Cython** | Cython MCP built by this project; 20 tools |
| **D** | D MCP built by this project; 20 tools |
| **Dafny** | Dafny MCP built by this project; 20 tools |
| **Dart** | Dart MCP built by this project; 20 tools |
| **Dhall** | Dhall MCP built by this project; 20 tools |
| **DIGITAL Command Language** | DCL MCP built by this project; 20 tools |
| **Dylan** | Dylan MCP built by this project; 20 tools |
| **Earthly** | Earthly MCP built by this project; 20 tools |
| **EdgeQL** | EdgeQL MCP built by this project; 20 tools |
| **Eiffel** | Eiffel MCP built by this project; 20 tools |
| **Elixir** | Elixir MCP built by this project; 20 tools |
| **Elm** | Elm MCP built by this project; 20 tools |
| **Elvish** | Elvish MCP built by this project; 20 tools |
| **Emacs Lisp** | Emacs Lisp MCP built by this project; 20 tools |
| **Erlang** | Erlang MCP built by this project; 20 tools |
| **Euphoria** | Euphoria MCP built by this project; 20 tools |
| **F#** | F# MCP built by this project; 20 tools |
| **F*** | F* MCP built by this project; 20 tools |
| **Factor** | Factor MCP built by this project; 20 tools |
| **Fantom** | Fantom MCP built by this project; 20 tools |
| **Fennel** | Fennel MCP built by this project; 20 tools |
| **Flix** | Flix MCP built by this project; 20 tools |
| **Forth** | Forth MCP built by this project; 20 tools |
| **Fortran** | fortran-mcp (compile/lint/format) + docs MCP |
| **Fortran Free Form** | Fortran Free Form MCP built by this project; 20 tools |
| **Futhark** | Futhark MCP built by this project; 20 tools |
| **GDScript** | GDScript MCP built by this project; 20 tools |
| **Gleam** | Gleam MCP built by this project; 20 tools |
| **GLSL** | GLSL MCP built by this project; 20 tools |
| **Gno** | Gno MCP built by this project; 20 tools |
| **Gnuplot** | Gnuplot MCP built by this project; 20 tools |
| **Golo** | Golo MCP built by this project; 20 tools |
| **Goose** | Goose MCP built by this project; goose lsp exists |
| **Gosu** | Gosu MCP built by this project; 20 tools |
| **Grace** | Grace MCP built by this project; 20 tools |
| **Grain** | Grain MCP built by this project; 20 tools |
| **Groovy** | Groovy MCP built by this project; 20 tools |
| **GSC** | GSC MCP built by this project; 20 tools |
| **Hack** | Hack MCP built by this project; 20 tools |
| **Hare** | Hare MCP built by this project; 20 tools |
| **Haskell** | Haskell MCP built by this project; 20 tools |
| **Haxe** | Haxe MCP built by this project; 20 tools |
| **HCL** | HashiCorp Terraform MCP: provider discovery, module analysis, registry API |
| **HiveQL** | HiveQL MCP built by this project; 20 tools |
| **HLSL** | HLSL MCP built by this project; 20 tools |
| **Hy** | Hy MCP built by this project; 20 tools |
| **IDL** | IDL MCP built by this project; 20 tools |
| **Idris** | Idris MCP built by this project; 20 tools |
| **IGOR Pro** | IGOR Pro MCP built by this project; 20 tools |
| **Io** | Io MCP built by this project; 20 tools |
| **Ioke** | Ioke MCP built by this project; 20 tools |
| **ISPC** | ISPC MCP built by this project; 20 tools |
| **J** | J MCP built by this project; 20 tools |
| **Jai** | Jai MCP built by this project; 20 tools |
| **Janet** | Janet MCP built by this project; 20 tools |
| **Jolie** | Jolie MCP built by this project; 20 tools |
| **Julia** | Julia MCP built by this project; 20 tools |
| **Just** | Just MCP built by this project; 20 tools |
| **KCL** | KCL MCP built by this project; 20 tools |
| **Koka** | Koka MCP built by this project; 20 tools |
| **Kotlin** | Kotlin MCP built by this project; 20 tools |
| **Lasso** | Lasso MCP built by this project; 20 tools |
| **Lean** | lean-lsp-mcp, lean4-mcp, lean-host-mcp, LeanProbe |
| **Lean 4** | Lean 4 MCP built by this project; 20 tools |
| **Leo** | Leo MCP built by this project; 20 tools |
| **LFE** | LFE MCP built by this project; 20 tools |
| **LigoLANG** | LigoLANG MCP built by this project; 20 tools |
| **LilyPond** | LilyPond MCP built by this project; 20 tools |
| **Lobster** | Lobster MCP built by this project; VSCode LSP exists |
| **Logtalk** | Logtalk MCP built by this project; 20 tools |
| **Lua** | Lua MCP built by this project; 20 tools |
| **M4** | M4 MCP built by this project; 20 tools |
| **Macaulay2** | Macaulay2 MCP built by this project; 20 tools |
| **Makefile** | Makefile MCP built by this project; 20 tools |
| **MATLAB** | matlab-mcp-server-python: execute code, async jobs, plots, custom .m functions |
| **Max** | MaxMSP-MCP-Server: coding agent for Max/MSP/Jitter |
| **Mercury** | Mercury MCP built by this project; 20 tools |
| **Meson** | Meson MCP built by this project; 20 tools |
| **Metal** | Metal MCP built by this project; 20 tools |
| **MiniScript** | MiniScript MCP built by this project; 20 tools |
| **Modelica** | Modelica MCP built by this project; 20 tools |
| **Modula-2** | Modula-2 MCP built by this project; 20 tools |
| **Modula-3** | Modula-3 MCP built by this project; 20 tools |
| **Mojo** | Mojo MCP built by this project; 20 tools |
| **MoonBit** | MoonBit MCP built by this project; 20 tools |
| **Nemerle** | Nemerle MCP built by this project; 20 tools |
| **Nickel** | Nickel MCP built by this project; 20 tools |
| **Nim** | official nimlangserver MCP mode |
| **Nit** | Nit MCP built by this project; 20 tools |
| **Noir** | Noir MCP built by this project; 20 tools |
| **Nushell** | Nushell MCP built by this project; 20 tools |
| **Oberon** | Oberon MCP built by this project; 20 tools |
| **Objective-C** | Objective-C MCP built by this project; 20 tools |
| **Odin** | Odin MCP built by this project; 20 tools |
| **ooc** | ooc MCP built by this project; 20 tools |
| **OpenCL** | OpenCL MCP built by this project; 20 tools |
| **OpenQASM** | OpenQASM MCP built by this project; 20 tools |
| **OpenSCAD** | OpenSCAD MCP built by this project; 20 tools |
| **Oz** | Oz MCP built by this project; 20 tools |
| **P4** | P4 MCP built by this project; 20 tools |
| **Pact** | Pact MCP built by this project; 20 tools |
| **Pan** | Pan MCP built by this project; 20 tools |
| **Papyrus** | Papyrus MCP built by this project; 20 tools |
| **Pascal** | Pascal MCP built by this project; 20 tools |
| **Perl** | Perl MCP built by this project; 20 tools |
| **PHP** | PHP MCP built by this project; 20 tools |
| **Pike** | Pike MCP built by this project; 20 tools |
| **Pkl** | Pkl MCP built by this project; 20 tools |
| **PLpgSQL** | PLpgSQL MCP built by this project; 20 tools |
| **PogoScript** | PogoScript MCP built by this project; 20 tools |
| **Pony** | Pony MCP built by this project; 20 tools |
| **PowerShell** | PowerShell MCP built by this project; 20 tools |
| **Processing** | Processing MCP built by this project; 20 tools |
| **Prolog** | multiple SWI-Prolog MCP servers |
| **Promela** | Promela MCP built by this project; 20 tools |
| **PureScript** | PureScript MCP built by this project; 20 tools |
| **QML** | QML MCP built by this project; 20 tools |
| **Quint** | Quint MCP built by this project; 20 tools |
| **R** | R MCP built by this project; 20 tools |
| **Racket** | Racket MCP built by this project; 20 tools |
| **Ragel** | Ragel MCP built by this project; 20 tools |
| **Rascal** | Rascal MCP built by this project; 20 tools |
| **Reason** | Reason MCP built by this project; 20 tools |
| **ReasonLIGO** | ReasonLIGO MCP built by this project; 20 tools |
| **Rebol** | Rebol MCP built by this project; 20 tools |
| **Redscript** | Redscript MCP built by this project; 20 tools |
| **ReScript** | ReScript MCP built by this project; 20 tools |
| **Rhai** | Rhai MCP built by this project; 20 tools |
| **Ring** | Ring MCP built by this project; 20 tools |
| **RobotFramework** | Robot Framework MCP built by this project; 20 tools |
| **Roc** | Roc MCP built by this project; 20 tools |
| **Scala** | Scala MCP built by this project; 20 tools |
| **Scheme** | Scheme MCP built by this project; 20 tools |
| **Scilab** | Scilab MCP built by this project; 20 tools |
| **sed** | sed MCP built by this project; 20 tools |
| **ShaderLab** | ShaderLab MCP built by this project; 20 tools |
| **Shell** | Shell MCP built by this project; 20 tools |
| **Shen** | Shen MCP built by this project; 20 tools |
| **Slang** | Slang MCP built by this project; 20 tools |
| **Smithy** | Smithy MCP built by this project; 20 tools |
| **SMT** | SMT MCP built by this project; 20 tools |
| **Solidity** | Solidity MCP built by this project; 20 tools |
| **SourcePawn** | SourcePawn MCP built by this project; 20 tools |
| **SQF** | SQF MCP built by this project; 20 tools |
| **SQLPL** | SQLPL MCP built by this project; 20 tools |
| **Squirrel** | Squirrel MCP built by this project; 20 tools |
| **Stan** | Stan MCP built by this project; 20 tools |
| **Starlark** | Starlark MCP built by this project; 20 tools |
| **Stata** | Stata MCP built by this project; 20 tools |
| **Sway** | Sway MCP built by this project; 20 tools |
| **Swift** | Swift MCP built by this project; 20 tools |
| **SystemVerilog** | SystemVerilog MCP built by this project; 20 tools |
| **Tact** | Tact MCP built by this project; 20 tools |
| **Tcl** | Tcl MCP built by this project; 20 tools |
| **Tcsh** | Tcsh MCP built by this project; 20 tools |
| **Terra** | Terra MCP built by this project; 20 tools |
| **Thrift** | Thrift MCP built by this project; 20 tools |
| **TLA** | TLA MCP built by this project; 20 tools |
| **Tolk** | Tolk MCP built by this project; 20 tools |
| **TSQL** | T-SQL MCP built by this project; 20 tools |
| **Turing** | Turing MCP built by this project; 20 tools |
| **TypeSpec** | TypeSpec MCP built by this project; 20 tools |
| **Typst** | typst-mcp: LaTeX/Typst conversion, syntax validation, image generation |
| **Uiua** | Uiua MCP built by this project; 20 tools |
| **V** | v-vlang-mcp + V standard-library MCP |
| **Vala** | Vala MCP built by this project; 20 tools |
| **VBA** | VBA MCP built by this project; 20 tools |
| **VBScript** | VBScript MCP built by this project; 20 tools |
| **Verilog** | Verilog MCP built by this project; 20 tools |
| **Verse** | Verse MCP built by this project; 20 tools |
| **VHDL** | VHDL MCP built by this project; 20 tools |
| **Vim script** | Vim script MCP built by this project; 20 tools |
| **WDL** | WDL MCP built by this project; 20 tools |
| **WebAssembly** | WebAssembly MCP built by this project; 20 tools |
| **WebIDL** | WebIDL MCP built by this project; 20 tools |
| **WGSL** | WGSL MCP built by this project; 20 tools |
| **Whiley** | Whiley MCP built by this project; 20 tools |
| **Witcher Script** | Witcher Script MCP built by this project; 20 tools |
| **Wollok** | Wollok MCP built by this project; 20 tools |
| **Wren** | Wren MCP built by this project; 20 tools |
| **X10** | X10 MCP built by this project; 20 tools |
| **Xmake** | Xmake MCP built by this project; 20 tools |
| **Xonsh** | Xonsh MCP built by this project; 20 tools |
| **Xtend** | Xtend MCP built by this project; 20 tools |
| **YARA** | YARA MCP built by this project; 20 tools |
| **Yul** | Yul MCP built by this project; 20 tools |
| **ZAP** | ZAP MCP built by this project; 20 tools |
| **Zeek** | Zeek MCP built by this project; 20 tools |
| **Zig** | zig-mcp docs server + ZLS MCP; generic LSP |

That is only **251 of 572** languages. The rest need work.

## Missing languages

These **288** languages had no dedicated MCP and no generic LSP
in the checked catalogs. Search these first if you want new MCP projects.

| Language | Extensions | LSP? | Closest name match |
| --- | --- | --- | --- |
| ALGOL | .alg | no | — |
| AMPL | .ampl, .mod | no | — |
| Answer Set Programming | .lp | no | — |
| Apollo Guidance Computer | .agc | no | — |
| Arc | .arc | no | — |
| ASL | .asl, .dsl | no | com.autosecurelogin/ai-hub (MCP Registry) |
| ASP.NET | .asax, .ascx, .ashx, .asmx … | no | magna-nz/aspnetcore-debugger-mcp (punkpeye) |
| AspectJ | .aj | no | — |
| Augeas | .aug | no | — |
| AviSynth | .avs, .avsi | no | — |
| B4X | .bas | no | — |
| BAML | .baml | no | — |
| Befunge | .befunge, .bf | no | — |
| Bend | .bend | no | — |
| Berry | .be | no | — |
| BibTeX Style | .bst | no | — |
| Bison | .bison | no | — |
| BitBake | .bb, .bbappend, .bbclass, .inc | no | — |
| BlitzBasic | .bb, .decls | no | — |
| BlitzMax | .bmx | no | — |
| Bluespec BH | .bs | no | — |
| Brainfuck | .b, .bf | no | — |
| BrighterScript | .bs | no | — |
| Brightscript | .brs | no | paramount-engineering/roku-dev-studio (punkpeye) |
| C2hs Haskell | .chs | no | — |
| CAP CDS | .cds | no | — |
| Cap'n Proto | .capnp | no | — |
| CartoCSS | .mss | no | — |
| Charity | .ch | no | — |
| Cirru | .cirru | no | — |
| Clarion | .clw | no | — |
| Click | .click | no | — |
| CLIPS | .clp | no | apancyborg/appsgolem-mcp (punkpeye) |
| Clue | .clue | no | — |
| CodeQL | .ql, .qll | no | Skyrxin/sast-mcp-server (punkpeye) |
| ColdFusion | .cfm, .cfml | no | — |
| ColdFusion CFC | .cfc | no | — |
| Csound Document | .csd | no | — |
| Csound Score | .sco | no | — |
| CWeb | .w | no | — |
| Cycript | .cy | no | — |
| Daslang | .das | no | — |
| DataWeave | .dwl | no | — |
| DenizenScript | .dsc | no | — |
| DM | .dm | no | — |
| Dogescript | .djs | no | — |
| DTrace | .d | no | — |
| Dune | — | no | — |
| E | .e | no | — |
| EasyCrypt | .ec | no | — |
| eC | .ec, .eh | no | — |
| ECL | .ecl, .eclxml | no | — |
| ECLiPSe | .ecl | no | JannLeo/telinksdk-builder-mcp (punkpeye) |
| Elvish Transcript | — | no | — |
| EmberScript | .em, .emberscript | no | — |
| EQ | .eq | no | — |
| Fancy | .fy, .fancypack | no | com.bigballi/serialhunt (MCP Registry) |
| Faust | .dsp | no | — |
| Filebench WML | .f | no | — |
| Filterscript | .fs | no | — |
| FIRRTL | .fir | no | — |
| Fluent | .ftl | no | — |
| FPP | .fpp, .fppi | no | — |
| FreeBASIC | .bi, .bas | no | — |
| FreeMarker | .ftl, .ftlh | no | warpfreight/warp-agent-mcp (punkpeye) |
| Frege | .fr | no | — |
| G-code | .g, .cnc, .gco, .gcode | no | zackpeters93/ugs-mcp (punkpeye) |
| Game Maker Language | .gml | no | — |
| GAML | .gaml | no | — |
| GAMS | .gms | no | — |
| GAP | .g, .gap, .gd, .gi … | no | — |
| GCC Machine Description | .md | no | — |
| GDShader | .gdshader, .gdshaderinc | no | — |
| Genero 4gl | .4gl | no | — |
| Genie | .gs | no | — |
| Genshi | .kid | no | — |
| Gentoo Ebuild | .ebuild | no | — |
| Gentoo Eclass | .eclass | no | — |
| Glimmer JS | .gjs | no | — |
| Glyph | .glf | no | — |
| Grammatical Framework | .gf | no | — |
| Groovy Server Pages | .gsp | no | app.wishpool/india-invoice-mcp (MCP Registry) |
| Harbour | .hb | no | — |
| HIP | .hip | no | Liquidiction/liquidiction-mcp (punkpeye) |
| HolyC | .hc | no | — |
| hoon | .hoon | no | — |
| Hurl | .hurl | no | — |
| HyPhy | .bf | no | — |
| IL Assembly | .il | no | — |
| ImageJ Macro | .ijm | no | — |
| Imba | .imba | no | IMBAwallet/agent-mcp (punkpeye) |
| ImHex Pattern Language | .hexpat | no | — |
| Inform 7 | .ni, .i7x | no | — |
| Ink | .ink | no | jshelley/briefing-mcp (punkpeye) |
| Inno Setup | .iss, .isl | no | — |
| Isabelle | .thy | no | — |
| Isabelle ROOT | — | no | — |
| Jac | .jac | no | — |
| Jasmin | .j | no | — |
| JASS | .j | no | ch.jassverband/jasswiki (MCP Registry) |
| Java Server Pages | .jsp, .tag | no | — |
| Java Template Engine | .jte | no | — |
| JavaScript+ERB | .js.erb | no | — |
| JCL | .jcl | no | — |
| JetBrains MPS | .mps, .mpl, .msd | no | — |
| JFlex | .flex, .jflex | no | — |
| Jison | .jison | no | — |
| Jison Lex | .jisonlex | no | — |
| jq | .jq | no | — |
| JSONiq | .jq | no | — |
| Julia REPL | — | no | — |
| Kaitai Struct | .ksy | no | ai.kinsy/mcp-server (MCP Registry) |
| KakouneScript | .kak | no | — |
| KerboScript | .ks | no | — |
| KFramework | .k | no | — |
| KoLmafia ASH | .ash | no | — |
| KRL | .krl | no | — |
| LabVIEW | .lvproj, .lvclass, .lvlib | no | — |
| Lambdapi | .lp | no | — |
| Lex | .l, .lex | no | — |
| Limbo | .b, .m | no | razz-games/razz-mcp (punkpeye) |
| Linear Programming | .lp | no | — |
| Linker Script | .ld, .lds, .x | no | — |
| Liquidsoap | .liq | no | — |
| Literate Agda | .lagda | no | — |
| Literate CoffeeScript | .litcoffee, .coffee.md | no | — |
| Literate Haskell | .lhs | no | — |
| LiveCode Script | .livecodescript | no | — |
| LiveScript | .ls, ._ls | no | — |
| LLVM | .ll | no | — |
| LLVM TableGen | .td | no | — |
| Logos | .xm, .x, .xi | no | ejwhite7/brandkit-mcp (punkpeye) |
| LOLCODE | .lol | no | — |
| LookML | .lkml, .lookml | no | — |
| LoomScript | .ls | no | — |
| LSL | .lsl, .lslp | no | — |
| M | .mumps, .m | no | — |
| M4Sugar | .m4 | no | — |
| Mako | .mako, .mao | no | denyn1/aifeed-protocol (punkpeye) |
| Mathematical Programming System | .mps | no | — |
| MAXScript | .ms, .mcr | no | — |
| mcfunction | .mcfunction | no | — |
| METAFONT | .mf | no | — |
| MetaPost | .mp | no | — |
| MeTTa | .metta | no | — |
| MiniD | .minid | no | — |
| MiniZinc | .mzn | no | — |
| Mint | .mint | no | — |
| Mirah | .druby, .duby, .mirah | no | — |
| mIRC Script | .mrc | no | — |
| MLIR | .mlir | no | — |
| Module Management System | .mms, .mmk | no | — |
| Monkey | .monkey, .monkey2 | no | — |
| Monkey C | .mc | no | — |
| Moocode | .moo | no | — |
| MoonScript | .moon | no | — |
| Motoko | .mo | no | — |
| Motorola 68K Assembly | .asm, .i, .inc, .s … | no | — |
| Move | .move | no | ArtBreguez/greeks-mcp (punkpeye) |
| MQL4 | .mq4, .mqh | no | — |
| MQL5 | .mq5, .mqh | no | — |
| MUF | .muf, .m | no | — |
| mupad | .mu | no | — |
| Myghty | .myt | no | — |
| Nasal | .nas | no | — |
| NASL | .nasl, .inc | no | — |
| NCL | .ncl | no | — |
| Nearley | .ne, .nearley | no | — |
| nesC | .nc | no | — |
| NetLinx | .axs, .axi | no | — |
| NetLinx+ERB | .axs.erb, .axi.erb | no | — |
| NetLogo | .nlogo | no | — |
| NewLisp | .nl, .lisp, .lsp | no | — |
| NMODL | .mod | no | — |
| NSIS | .nsi, .nsh | no | — |
| Nu | .nu | no | — |
| NumPy | .numpy, .numpyw, .numsc | no | abhiphile/fermat-mcp (punkpeye) |
| NWScript | .nss | no | — |
| Objective-C++ | .mm | no | — |
| Objective-J | .j, .sj | no | — |
| ObjectScript | .cls | no | — |
| Omgrofl | .omgrofl | no | — |
| OMNeT++ MSG | .msg | no | — |
| OMNeT++ NED | .ned | no | — |
| Opa | .opa | no | — |
| Opal | .opal | no | — |
| Open Policy Agent | .rego | no | — |
| OpenEdge ABL | .p, .cls, .w | no | yusong652/yade-mcp (punkpeye) |
| OpenRC runscript | — | no | — |
| OverpassQL | .overpassql | no | — |
| OverPy | .opy | no | — |
| Ox | .ox, .oxh, .oxo | no | — |
| Oxygene | .oxygene | no | — |
| Parrot | .parrot | no | — |
| Parrot Assembly | .pasm | no | — |
| Parrot Internal Representation | .pir | no | — |
| Pawn | .pwn, .inc, .sma | no | — |
| PDDL | .pddl | no | SPL-BGU/PlanningCopilot (punkpeye) |
| PEG.js | .pegjs, .peggy | no | — |
| Pep8 | .pep | no | — |
| PicoLisp | .l | no | — |
| PigLatin | .pig | no | — |
| PLSQL | .pls, .bdy, .ddl, .fnc … | no | — |
| Polar | .polar | no | app.wishpool/digital-goods-mcp (MCP Registry) |
| Portugol | .por | no | — |
| POV-Ray SDL | .pov, .inc | no | — |
| Power Query | .pq | no | sbroenne/mcp-server-excel (punkpeye) |
| PowerBuilder | .pbt, .sra, .sru, .srw | no | — |
| Praat | .praat | no | — |
| Pro*C | .pc | no | — |
| Procfile | — | no | — |
| Propeller Spin | .spin | no | — |
| PureBasic | .pb, .pbi | no | — |
| Pyret | .arr | no | — |
| Python console | — | no | — |
| q | .q | no | — |
| QMake | .pro, .pri | no | — |
| Qt Script | .qs | no | — |
| Quake | — | no | — |
| QuakeC | .qc | no | — |
| QuickBASIC | .bas, .bi | no | — |
| RAScript | .rascript | no | — |
| REALbasic | .rbbas, .rbfrm, .rbmnu, .rbres … | no | — |
| Redcode | .cw | no | — |
| Ren'Py | .rpy | no | — |
| RenderScript | .rs, .rsh | no | — |
| REXX | .rexx, .pprx, .rex | no | — |
| Rez | .r | no | — |
| Rocq Prover | .v, .coq | no | — |
| Rouge | .rg | no | — |
| RouterOS Script | .rsc | no | — |
| RPC | .x | no | — |
| RPGLE | .rpgle, .sqlrpgle | no | — |
| Sage | .sage, .sagews | no | — |
| Sail | .sail | no | — |
| Salt | .sls | no | — |
| SAS | .sas | no | — |
| Scenic | .scenic | no | Flightmussy/trainrouter-atlas (punkpeye) |
| Self | .self | no | — |
| ShellSession | .sh-session | no | — |
| Sieve | .sieve | no | — |
| Singularity | — | no | — |
| SIP | .sip | no | com.didlogic/mcp (MCP Registry) |
| Slash | .sl | no | AIStorageDepot/aistoragedepot-mcp (punkpeye) |
| Slice | .ice | no | MaxEllis/orcaslicer-mcp (punkpeye) |
| Smali | .smali | no | — |
| Smarty | .tpl | no | — |
| SmPL | .cocci | no | — |
| Snakemake | .smk, .snakefile | no | — |
| SuperCollider | .sc, .scd | no | — |
| SurrealQL | .surql | no | — |
| SWIG | .i, .swg, .swig | no | — |
| Talon | .talon | no | — |
| Tape | .tape | no | — |
| Teal | .tl | no | — |
| TI Program | .8xp, .8xp.txt | no | — |
| TL-Verilog | .tlv | no | — |
| Toit | .toit | no | — |
| TSRX | .tsrx | no | — |
| TSX | .tsx | no | ai.varg/mcp (MCP Registry) |
| TXL | .txl | no | — |
| ucode | .uc | no | — |
| Unified Parallel C | .upc | no | — |
| Unix Assembly | .s, .ms | no | — |
| Uno | .uno | no | co.radicadouno/mcp (MCP Registry) |
| UnrealScript | .uc | no | — |
| Untyped Plutus Core | .uplc | no | — |
| UrWeb | .ur, .urs | no | — |
| VCL | .vcl | no | — |
| Visual Basic .NET | .vb, .vbhtml | no | — |
| Visual Basic 6.0 | .bas, .cls, .ctl, .Dsr … | no | — |
| Volt | .volt | no | — |
| Vyper | .vy | no | — |
| WESL | .wesl | no | — |
| wisp | .wisp | no | — |
| Wolfram Language | .mathematica, .cdf, .m, .ma … | no | — |
| xBase | .prg, .ch, .prw | no | com.cutshed/cutshed (MCP Registry) |
| XC | .xc | no | — |
| Xojo | .xojo_code, .xojo_menu, .xojo_report, .xojo_script … | no | — |
| XProc | .xpl, .xproc | no | — |
| XQuery | .xquery, .xq, .xql, .xqm … | no | — |
| XS | .xs | no | — |
| XSLT | .xslt, .xsl | no | — |
| Yacc | .y, .yacc, .yy | no | — |
| ZenScript | .zs | no | — |
| Zephir | .zep | no | — |
| ZIL | .zil, .mud | no | — |
| Zimpl | .zimpl, .zmpl, .zpl | no | — |

## Generic LSP only

These **29** languages have some LSP support, but no dedicated
language MCP was found. A generic LSP bridge can read code, but it cannot build,
test, package, format, lint, or run the language on its own.

| Language | Extensions | Notes |
| --- | --- | --- |
| ActionScript | .as | generic LSP bridge only; no dedicated MCP found |
| ANTLR | .g4 | generic LSP bridge only; no dedicated MCP found |
| C | .c, .cats, .h, .h.in … | generic LSP bridge only; no dedicated MCP found |
| C# | .cs, .cake, .cs.pp, .csx … | generic LSP bridge only; no dedicated MCP found |
| C++ | .cpp, .c++, .cc, .cp … | generic LSP bridge only; no dedicated MCP found |
| Common Workflow Language | .cwl | generic LSP bridge only; no dedicated MCP found |
| Dockerfile | .dockerfile, .containerfile | generic LSP bridge only; no dedicated MCP found |
| FLUX | .fx, .flux | generic LSP bridge only; no dedicated MCP found |
| Gherkin | .feature, .story | generic LSP bridge only; no dedicated MCP found |
| Go | .go | generic LSP bridge only; no dedicated MCP found |
| Java | .java, .jav, .jsh | generic LSP bridge only; no dedicated MCP found |
| JavaScript | .js, ._js, .bones, .cjs … | generic LSP bridge only; no dedicated MCP found |
| Jsonnet | .jsonnet, .libsonnet | generic LSP bridge only; no dedicated MCP found |
| Langium | .langium | generic LSP bridge only; no dedicated MCP found |
| Luau | .luau | generic LSP bridge only; no dedicated MCP found |
| Nextflow | .nf | generic LSP bridge only; no dedicated MCP found |
| Nix | .nix | generic LSP bridge only; no dedicated MCP found |
| OCaml | .ml, .eliom, .eliomi, .ml4 … | generic LSP bridge only; no dedicated MCP found |
| Pharo | .st | Smalltalk/Pharo LSP; no dedicated Pharo MCP found |
| Puppet | .pp | generic LSP bridge only; no dedicated MCP found |
| Python | .py, .cgi, .fcgi, .gyp … | generic LSP bridge only; no dedicated MCP found |
| Q# | .qs | generic LSP bridge only; no dedicated MCP found |
| Raku | .6pl, .6pm, .nqp, .p6 … | generic LSP bridge only; no dedicated MCP found |
| Red | .red, .reds | generic LSP bridge only; no dedicated MCP found |
| Ruby | .rb, .builder, .eye, .fcgi … | generic LSP bridge only; no dedicated MCP found |
| Rust | .rs, .rs.in | generic LSP bridge only; no dedicated MCP found |
| Smalltalk | .st, .cs | generic LSP bridge only; no dedicated MCP found |
| Standard ML | .ml, .fun, .sig, .sml | generic LSP bridge only; no dedicated MCP found |
| TypeScript | .ts, .cts, .mts | generic LSP bridge only; no dedicated MCP found |

## Candidates to review

These **4** names look relevant, but they were not confirmed.
Do not count them as covered until a human opens the server and checks its tools.

| Language | Possible server | Source | Score |
| --- | --- | --- | --- |
| CoffeeScript | coffee-mcp | awesome-servers | 17 |
| fish | MakeaMouse/fish-bridge-mcp | punkpeye | 17 |
| GDB | Zeraissh/stm32-gdb-mcp | punkpeye | 17 |
| Glimmer TS | Focus-GTS/eds-mcp-server | punkpeye | 17 |

## 20 verification tasks

Each task is a batch you can finish in one sitting. For every language, search:

1. Official registry: `https://registry.modelcontextprotocol.io/v0/servers?search=<language>&limit=100`
2. npm: `npm search "<language> mcp" --json`
3. GitHub: `gh search repos "<language> mcp" --limit 20`
4. The language's own org/repo for an official MCP or LSP bridge

Record the server URL, its tools, and whether it is dedicated or generic. Change the
status only after opening the server. A name in a catalog is not proof.

| Task | Scope | Count | Languages |
| --- | --- | ---: | --- |
| **T01** | Missing batch 1 | 16 | ALGOL, AMPL, Answer Set Programming, Apollo Guidance Computer, Arc, ASL, ASP.NET, AspectJ, Augeas, AviSynth, B4X, BAML, Befunge, Bend, Berry, BibTeX Style |
| **T02** | Missing batch 2 | 16 | Bison, BitBake, BlitzBasic, BlitzMax, Bluespec BH, Brainfuck, BrighterScript, Brightscript, C2hs Haskell, CAP CDS, Cap'n Proto, CartoCSS, Charity, Cirru, Clarion, Click |
| **T03** | Missing batch 3 | 16 | CLIPS, Clue, CodeQL, ColdFusion, ColdFusion CFC, Csound Document, Csound Score, CWeb, Cycript, Daslang, DataWeave, DenizenScript, DM, Dogescript, DTrace, Dune |
| **T04** | Missing batch 4 | 16 | E, EasyCrypt, eC, ECL, ECLiPSe, Elvish Transcript, EmberScript, EQ, Fancy, Faust, Filebench WML, Filterscript, FIRRTL, Fluent, FPP, FreeBASIC |
| **T05** | Missing batch 5 | 16 | FreeMarker, Frege, G-code, Game Maker Language, GAML, GAMS, GAP, GCC Machine Description, GDShader, Genero 4gl, Genie, Genshi, Gentoo Ebuild, Gentoo Eclass, Glimmer JS, Glyph |
| **T06** | Missing batch 6 | 16 | Grammatical Framework, Groovy Server Pages, Harbour, HIP, HolyC, hoon, Hurl, HyPhy, IL Assembly, ImageJ Macro, Imba, ImHex Pattern Language, Inform 7, Ink, Inno Setup, Isabelle |
| **T07** | Missing batch 7 | 16 | Isabelle ROOT, Jac, Jasmin, JASS, Java Server Pages, Java Template Engine, JavaScript+ERB, JCL, JetBrains MPS, JFlex, Jison, Jison Lex, jq, JSONiq, Julia REPL, Kaitai Struct |
| **T08** | Missing batch 8 | 16 | KakouneScript, KerboScript, KFramework, KoLmafia ASH, KRL, LabVIEW, Lambdapi, Lex, Limbo, Linear Programming, Linker Script, Liquidsoap, Literate Agda, Literate CoffeeScript, Literate Haskell, LiveCode Script |
| **T09** | Missing batch 9 | 16 | LiveScript, LLVM, LLVM TableGen, Logos, LOLCODE, LookML, LoomScript, LSL, M, M4Sugar, Mako, Mathematical Programming System, MAXScript, mcfunction, METAFONT, MetaPost |
| **T10** | Missing batch 10 | 16 | MeTTa, MiniD, MiniZinc, Mint, Mirah, mIRC Script, MLIR, Module Management System, Monkey, Monkey C, Moocode, MoonScript, Motoko, Motorola 68K Assembly, Move, MQL4 |
| **T11** | Missing batch 11 | 16 | MQL5, MUF, mupad, Myghty, Nasal, NASL, NCL, Nearley, nesC, NetLinx, NetLinx+ERB, NetLogo, NewLisp, NMODL, NSIS, Nu |
| **T12** | Missing batch 12 | 16 | NumPy, NWScript, Objective-C++, Objective-J, ObjectScript, Omgrofl, OMNeT++ MSG, OMNeT++ NED, Opa, Opal, Open Policy Agent, OpenEdge ABL, OpenRC runscript, OverpassQL, OverPy, Ox |
| **T13** | Missing batch 13 | 16 | Oxygene, Parrot, Parrot Assembly, Parrot Internal Representation, Pawn, PDDL, PEG.js, Pep8, PicoLisp, PigLatin, PLSQL, Polar, Portugol, POV-Ray SDL, Power Query, PowerBuilder |
| **T14** | Missing batch 14 | 16 | Praat, Pro*C, Procfile, Propeller Spin, PureBasic, Pyret, Python console, q, QMake, Qt Script, Quake, QuakeC, QuickBASIC, RAScript, REALbasic, Redcode |
| **T15** | Missing batch 15 | 16 | Ren'Py, RenderScript, REXX, Rez, Rocq Prover, Rouge, RouterOS Script, RPC, RPGLE, Sage, Sail, Salt, SAS, Scenic, Self, ShellSession |
| **T16** | Missing batch 16 | 16 | Sieve, Singularity, SIP, Slash, Slice, Smali, Smarty, SmPL, Snakemake, SuperCollider, SurrealQL, SWIG, Talon, Tape, Teal, TI Program |
| **T17** | Missing batch 17 | 16 | TL-Verilog, Toit, TSRX, TSX, TXL, ucode, Unified Parallel C, Unix Assembly, Uno, UnrealScript, Untyped Plutus Core, UrWeb, VCL, Visual Basic .NET, Visual Basic 6.0, Volt |
| **T18** | Missing batch 18 | 16 | Vyper, WESL, wisp, Wolfram Language, xBase, XC, Xojo, XProc, XQuery, XS, XSLT, Yacc, ZenScript, Zephir, ZIL, Zimpl |
| **T19** | Verify candidate matches | 4 | CoffeeScript, fish, GDB, Glimmer TS |
| **T20** | Check for dedicated MCP beyond generic LSP | 29 | ActionScript, ANTLR, C, C#, C++, Common Workflow Language, Dockerfile, FLUX, Gherkin, Go, Java, JavaScript, Jsonnet, Langium, Luau, Nextflow, Nix, OCaml, Pharo, Puppet, Python, Q#, Raku, Red, Ruby, Rust, Smalltalk, Standard ML, TypeScript |

### Task output

For each language, write one row:

```text
language | status | server URL | dedicated? | tools | checked by | date
```

Then update `data/gaps.csv` and rerun:

```bash
python3 scripts/build_gap_data.py
python3 scripts/build_report.py
```

## Limits

- The official registry snapshot stopped at 25,000 entries. It is large, not complete.
- A GitHub-only server may be absent from every catalog. `missing` means **not found here**.
- The mcpHQ `language` field describes how a server is written, not what it supports.
- Short names (`C`, `R`, `D`, `V`, `J`, `K`, `Q`) need special handling to avoid false hits.
- Name collisions are common. Apex, Roc, Carbon, ZAP, and Lasso all had fake matches.
- A generic LSP is useful, but it is not a full language MCP. It stays `partial`.
- No claim is made that a language is impossible or useless. This is a build queue.

## Files

- `data/languages.yml` — canonical language list
- `data/gaps.csv` — one row per language, easy to sort/filter
- `data/languages.json` — full matches and evidence
- `data/matches.json` — top candidate matches per language
- `scripts/build_gap_data.py` — rebuilds the dataset
- `scripts/build_report.py` — rebuilds this README

## Bottom line

**321 of 572 languages do not have a verified dedicated MCP.**
Of those, **288** have no MCP or LSP at all in the checked catalogs,
and **29** have only a generic LSP bridge.

Start with T01. Finish all 20 tasks. Then the register is no longer a desk-check.

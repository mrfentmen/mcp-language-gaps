import { makeQuick } from "./language-config-helper.mjs"

const R = (command, args = []) => [{ command, args }]
const S = (kind, pattern) => ({ kind, pattern })
const K = (kind, keyword) => S(kind, `^\\s*${keyword}\\s+([A-Za-z_][A-Za-z0-9_]*)`)

const languages = [
  { slug: "algol68", name: "ALGOL 68", ext: [".alg", ".a68"], comment: "#", sample: "BEGIN\n  PROC main = VOID:\n  BEGIN\n    print((2 + 2))\n  END;\n  main\nEND\n", symbol: "main", symbols: [K("procedure", "PROC")], runner: R("a68g", ["{file}"]) },
  { slug: "ampl", name: "AMPL", ext: [".ampl", ".mod", ".dat"], comment: "#", sample: "param limit = 10;\nvar x >= 0;\nminimize cost: x;\nsubject to cap: x <= limit;\n", symbol: "limit", symbols: [K("parameter", "param")], runner: R("ampl", ["{file}"]) },
  { slug: "answer-set-programming", name: "Answer Set Programming", ext: [".lp"], comment: "%", sample: "node(1).\nnode(2).\nedge(1,2).\npath(X,Y) :- edge(X,Y).\n#show path/2.\n", symbol: "path", symbols: [S("rule", String.raw`^\s*([a-z][A-Za-z0-9_]*)\s*\(`)], runner: R("clingo", ["{file}"]) },
  { slug: "apollo-guidance-computer", name: "Apollo Guidance Computer", ext: [".agc"], comment: "#", sample: "# AGC assembly\nCOUNT EQU 3\n", symbol: "COUNT", symbols: [S("constant", String.raw`^\s*([A-Z][A-Z0-9_]*)\s+EQU`)] },
  { slug: "arc", name: "Arc", ext: [".arc"], comment: ";", sample: "(def add (a b)\n  (+ a b))\n", symbol: "add", symbols: [S("function", String.raw`^\s*\(def\s+([A-Za-z_][\w-]*)`)] },
  { slug: "asl", name: "ASL", ext: [".asl", ".dsl"], comment: "//", block: { start: "/*", end: "*/" }, sample: "DefinitionBlock (\"demo.aml\", \"DSDT\", 2)\n{\n  Method (MAIN, 0)\n  {\n    Return (2 + 2)\n  }\n}\n", symbol: "MAIN", symbols: [S("method", String.raw`^\s*Method\s*\(\s*([A-Za-z_]\w*)`)], runner: R("iasl", ["{file}"]) },
  { slug: "aspectj", name: "AspectJ", ext: [".aj"], comment: "//", block: { start: "/*", end: "*/" }, sample: "public aspect Logging {\n  pointcut calls(): call(* *(..));\n}\n", symbol: "Logging", symbols: [S("aspect", String.raw`^\s*(?:public\s+)?aspect\s+([A-Za-z_]\w*)`)], runner: R("ajc", ["{file}"]) },
  { slug: "augeas", name: "Augeas", ext: [".aug"], comment: "#", sample: "module Demo =\n  autoload xfm\n  let value = Rx.word\n", symbol: "Demo", symbols: [K("module", "module")], runner: R("augtool", ["--include", "{dir}", "-e", "load"]) },
  { slug: "avisynth", name: "AviSynth", ext: [".avs", ".avsi"], comment: "#", sample: "function Add(int a, int b) {\n  return a + b\n}\n", symbol: "Add", symbols: [K("function", "function")] },
  { slug: "b4x", name: "B4X", ext: [".bas"], comment: "'", sample: "Sub Main\n  Log(\"Hello\")\nEnd Sub\n", symbol: "Main", symbols: [K("sub", "Sub")] },

  { slug: "baml", name: "BAML", ext: [".baml"], comment: "//", sample: "class Resume {\n  name string\n}\n", symbol: "Resume", symbols: [K("class", "class")] },
  { slug: "befunge", name: "Befunge", ext: [".bf", ".befunge"], comment: ";", sample: "\"!dlroW ,olleH\"v\n               >:#,_@\n", symbol: "@", symbols: [S("instruction", String.raw`([@])`)] },
  { slug: "bend", name: "Bend", ext: [".bend"], comment: "#", sample: "def add(a, b):\n  return a + b\n", symbol: "add", symbols: [K("function", "def")], runner: R("bend", ["run", "{file}"]) },
  { slug: "berry", name: "Berry", ext: [".be"], comment: "#", sample: "def add(a, b)\n  return a + b\nend\n", symbol: "add", symbols: [K("function", "def")], runner: R("berry", ["{file}"]) },
  { slug: "bibtex-style", name: "BibTeX Style", ext: [".bst"], comment: "%", sample: "FUNCTION {article}\n{ output.bibitem\n  fin.entry\n}\n", symbol: "article", symbols: [S("function", String.raw`FUNCTION\s+\{([^}]+)\}`)], runner: R("bibtex", ["{file}"]) },
  { slug: "bison", name: "Bison", ext: [".y", ".bison"], comment: "//", block: { start: "/*", end: "*/" }, sample: "%token NUMBER\n%%\nexpr: NUMBER ;\n%%\n", symbol: "expr", symbols: [S("rule", String.raw`^([a-z][A-Za-z0-9_]*)\s*:`)], runner: R("bison", ["{file}"]) },
  { slug: "bitbake", name: "BitBake", ext: [".bb", ".bbappend", ".bbclass", ".inc"], comment: "#", sample: "SUMMARY = \"Demo\"\nLICENSE = \"MIT\"\ndo_build() {\n  :\n}\n", symbol: "do_build", symbols: [S("function", String.raw`^([A-Za-z_][A-Za-z0-9_]*)\s*\(\)`)], runner: R("bitbake", ["-p"]) },
  { slug: "blitzbasic", name: "BlitzBasic", ext: [".bb", ".decls"], comment: "'", sample: "Function Add(a, b)\n  Return a + b\nEnd Function\n", symbol: "Add", symbols: [K("function", "Function")] },
  { slug: "blitzmax", name: "BlitzMax", ext: [".bmx"], comment: "'", sample: "Function Add:Int(a:Int, b:Int)\n  Return a + b\nEnd Function\n", symbol: "Add", symbols: [K("function", "Function")], runner: R("bmk", ["makeapp"]) },
  { slug: "bluespec-bh", name: "Bluespec BH", ext: [".bs"], comment: "//", block: { start: "/*", end: "*/" }, sample: "module mkDemo(Empty);\n  rule run;\n    $display(\"hello\");\n  endrule\nendmodule\n", symbol: "mkDemo", symbols: [K("module", "module")], runner: R("bsc", ["-sim", "{file}"]) },

  { slug: "brighterscript", name: "BrighterScript", ext: [".bs"], comment: "'", sample: "function add(a as integer, b as integer) as integer\n  return a + b\nend function\n", symbol: "add", symbols: [K("function", "function")], runner: R("bsc", ["{file}"]) },
  { slug: "brightscript", name: "BrightScript", ext: [".brs"], comment: "'", sample: "function add(a as integer, b as integer) as integer\n  return a + b\nend function\n", symbol: "add", symbols: [K("function", "function")], runner: R("bsc", ["{file}"]) },
  { slug: "c2hs-haskell", name: "C2hs Haskell", ext: [".chs"], comment: "--", block: { start: "{-", end: "-}" }, sample: "module Demo where\n\n{#fun add as add {`Int', `Int' -> `Int'#}\n", symbol: "Demo", symbols: [K("module", "module")], runner: R("c2hs", ["{file}"]) },
  { slug: "cap-cds", name: "CAP CDS", ext: [".cds"], comment: "//", block: { start: "/*", end: "*/" }, sample: "entity Books {\n  key ID : Integer;\n  title : String;\n}\n", symbol: "Books", symbols: [K("entity", "entity")], runner: R("cds", ["compile", "{file}"]) },
  { slug: "capn-proto", name: "Cap'n Proto", ext: [".capnp"], comment: "#", sample: "@0xabcdef1234567890;\nstruct Person {\n  name @0 :Text;\n}\n", symbol: "Person", symbols: [K("struct", "struct")], runner: R("capnp", ["compile", "{file}"]) },
  { slug: "cartocss", name: "CartoCSS", ext: [".mss"], comment: "//", block: { start: "/*", end: "*/" }, sample: "#roads {\n  line-color: #fff;\n}\n", symbol: "roads", symbols: [S("selector", String.raw`^#([A-Za-z0-9_-]+)\s*\{`)], runner: R("carto", ["{file}"]) },
  { slug: "charity", name: "Charity", ext: [".ch"], comment: "//", block: { start: "(*", end: "*)" }, sample: "def add(a: int, b: int): int = a + b\n", symbol: "add", symbols: [K("function", "def")] },
  { slug: "cirru", name: "Cirru", ext: [".cirru"], comment: ";", sample: "def add (a b)\n  + a b\n", symbol: "add", symbols: [S("function", String.raw`^\s*def\s+([A-Za-z_][\w-]*)`)] },
  { slug: "clarion", name: "Clarion", ext: [".clw"], comment: "!", sample: "PROGRAM\n  MAP\n  END\n  CODE\n  RETURN\n", symbol: "PROGRAM", symbols: [S("program", String.raw`^\s*(PROGRAM|MODULE|PROCEDURE)\s*$`)], runner: R("clarion", ["{file}"]) },
  { slug: "click", name: "Click", ext: [".click"], comment: "//", sample: "define($x 1);\nprint($x);\n", symbol: "x", symbols: [S("definition", String.raw`^\s*define\s*\(\s*\$?([A-Za-z_][\w]*)`)] },

  { slug: "clips", name: "CLIPS", ext: [".clp"], comment: ";", sample: "(defrule hello\n  (initial-fact)\n  =>\n  (printout t \"hello\" crlf))\n", symbol: "hello", symbols: [S("rule", String.raw`^\s*\(defrule\s+([A-Za-z_][\w-]*)`)], runner: R("clips", ["-f", "{file}"]) },
  { slug: "clue", name: "Clue", ext: [".clue"], comment: "//", sample: "def add(a, b) {\n  return a + b\n}\n", symbol: "add", symbols: [K("function", "def")] },
  { slug: "codeql", name: "CodeQL", ext: [".ql", ".qll"], comment: "//", block: { start: "/*", end: "*/" }, sample: "class Person extends string {\n  string getName() { result = this }\n}\n", symbol: "Person", symbols: [K("class", "class")], runner: R("codeql", ["query", "run", "{file}"]) },
  { slug: "coldfusion", name: "ColdFusion", ext: [".cfm", ".cfml"], comment: "//", block: { start: "<!---", end: "--->" }, sample: "<cfscript>\nfunction add(a, b) {\n  return a + b;\n}\n</cfscript>\n", symbol: "add", symbols: [K("function", "function")] },
  { slug: "coldfusion-cfc", name: "ColdFusion CFC", ext: [".cfc"], comment: "//", block: { start: "<!---", end: "--->" }, sample: "component {\n  function add(a, b) {\n    return a + b;\n  }\n}\n", symbol: "add", symbols: [K("function", "function")] },
  { slug: "csound-document", name: "Csound Document", ext: [".csd"], comment: ";", block: { start: "/*", end: "*/" }, sample: "<CsoundSynthesizer>\n<CsInstruments>\ninstr 1\n  print 2 + 2\nendin\n</CsInstruments>\n</CsoundSynthesizer>\n", symbol: "1", symbols: [S("instrument", String.raw`^\s*instr\s+([A-Za-z0-9_]+)`)], runner: R("csound", ["{file}"]) },
  { slug: "csound-score", name: "Csound Score", ext: [".sco"], comment: ";", sample: "i1 0 1 440\n", symbol: "i1", symbols: [S("instrument", String.raw`^\s*(i\d+)\s+`)], runner: R("csound", ["{file}"]) },
  { slug: "cweb", name: "CWeb", ext: [".w"], comment: "@", block: { start: "/*", end: "*/" }, sample: "@* Demo.\n@c\nint main(void) { return 0; }\n", symbol: "main", symbols: [S("function", String.raw`^\s*(?:int|void)\s+([A-Za-z_]\w*)\s*\(`)], runner: R("ctangle", ["{file}"]) },
  { slug: "cycript", name: "Cycript", ext: [".cy"], comment: "//", block: { start: "/*", end: "*/" }, sample: "function add(a, b) {\n  return a + b;\n}\n", symbol: "add", symbols: [K("function", "function")], runner: R("cycript", ["-f", "{file}"]) },
  { slug: "daslang", name: "Daslang", ext: [".das"], comment: "//", block: { start: "/*", end: "*/" }, sample: "def add(a: int, b: int): int {\n  return a + b\n}\n", symbol: "add", symbols: [K("function", "def")], runner: R("daslang", ["{file}"]) },

  { slug: "dataweave", name: "DataWeave", ext: [".dwl"], comment: "//", block: { start: "/*", end: "*/" }, sample: "fun add(a: Number, b: Number): Number = a + b\n", symbol: "add", symbols: [S("function", String.raw`^\s*fun\s+([A-Za-z_]\w*)`)], runner: R("dw", ["{file}"]) },
  { slug: "denizenscript", name: "DenizenScript", ext: [".dsc"], comment: "#", sample: "demo:\n  type: task\n  script:\n  - narrate \"hello\"\n", symbol: "demo", symbols: [S("key", String.raw`^([A-Za-z0-9_]+):`)] },
  { slug: "dm", name: "DM", ext: [".dm"], comment: "//", block: { start: "/*", end: "*/" }, sample: "/datum/demo\n  proc/add(a, b)\n    return a + b\n", symbol: "add", symbols: [S("procedure", String.raw`^\s*proc/([A-Za-z_]\w*)`)], runner: R("dm", ["{file}"]) },
  { slug: "dogescript", name: "Dogescript", ext: [".djs"], comment: "//", sample: "such add\n  much a\n  much b\n  wow a + b\n", symbol: "add", symbols: [S("function", String.raw`^\s*such\s+([A-Za-z_]\w*)`)], runner: R("doge", ["{file}"]) },
  { slug: "dtrace", name: "DTrace", ext: [".d"], comment: "//", block: { start: "/*", end: "*/" }, sample: "BEGIN\n{\n  printf(\"%d\", 2 + 2);\n}\n", symbol: "BEGIN", symbols: [S("probe", String.raw`^([A-Za-z_]\w*)\s*$`)], runner: R("dtrace", ["-s", "{file}"]) },
  { slug: "e", name: "E", ext: [".e"], comment: "#", sample: "def add(a, b) {\n  return a + b\n}\n", symbol: "add", symbols: [K("function", "def")] },
  { slug: "easycrypt", name: "EasyCrypt", ext: [".ec"], comment: "//", block: { start: "(*", end: "*)" }, sample: "op add (a b : int) = a + b.\n", symbol: "add", symbols: [S("operator", String.raw`^\s*op\s+([A-Za-z_]\w*)`)], runner: R("easycrypt", ["{file}"]) },
  { slug: "ec", name: "eC", ext: [".ec", ".eh"], comment: "//", block: { start: "/*", end: "*/" }, sample: "class Demo : Application {\n  int add(int a, int b) { return a + b; }\n}\n", symbol: "Demo", symbols: [K("class", "class")], runner: R("ecp", ["{file}"]) },
  { slug: "ecl", name: "ECL", ext: [".ecl", ".eclxml"], comment: "//", block: { start: "/*", end: "*/" }, sample: "EXPORT Add(INTEGER a, INTEGER b) := a + b;\n", symbol: "Add", symbols: [S("function", String.raw`^\s*EXPORT\s+([A-Za-z_]\w*)`)], runner: R("ecl", ["{file}"]) },
  { slug: "eclipse", name: "ECLiPSe", ext: [".ecl"], comment: "%", block: { start: "/*", end: "*/" }, sample: ":- module(demo).\nadd(A, B, C) :- C is A + B.\n", symbol: "add", symbols: [S("predicate", String.raw`^([a-z][A-Za-z0-9_]*)\s*\(`)], runner: R("eclipse", ["-f", "{file}"]) },

  { slug: "emberscript", name: "EmberScript", ext: [".em", ".emberscript"], comment: "#", sample: "add = (a, b) -> a + b\n", symbol: "add", symbols: [S("function", String.raw`^([A-Za-z_]\w*)\s*=`)], runner: R("emberscript", ["{file}"]) },
  { slug: "eq", name: "EQ", ext: [".eq"], comment: "//", sample: "add(a, b) = a + b\n", symbol: "add", symbols: [S("function", String.raw`^([A-Za-z_]\w*)\s*\(`)] },
  { slug: "fancy", name: "Fancy", ext: [".fy", ".fancypack"], comment: "#", sample: "def add(a, b) {\n  a + b\n}\n", symbol: "add", symbols: [K("function", "def")], runner: R("fancy", ["{file}"]) },
  { slug: "faust", name: "Faust", ext: [".dsp"], comment: "//", block: { start: "/*", end: "*/" }, sample: "add(a, b) = a + b;\nprocess = add;\n", symbol: "add", symbols: [S("function", String.raw`^([A-Za-z_]\w*)\s*\(`)], runner: R("faust", ["{file}"]) },
  { slug: "filebench-wml", name: "Filebench WML", ext: [".f"], comment: "#", sample: "define fileset name=demofiles, path=/tmp, entries=10\nrun 1\n", symbol: "fileset", symbols: [S("definition", String.raw`^\s*define\s+(\w+)`)], runner: R("filebench", ["-f", "{file}"]) },
  { slug: "filterscript", name: "Filterscript", ext: [".fs"], comment: "//", block: { start: "/*", end: "*/" }, sample: "int add(int a, int b) { return a + b; }\n", symbol: "add", symbols: [S("function", String.raw`^\s*(?:int|void|float|string)\s+([A-Za-z_]\w*)\s*\(`)] },
  { slug: "firrtl", name: "FIRRTL", ext: [".fir"], comment: ";", sample: "circuit Demo :\n  module Demo :\n    input a : UInt<1>\n", symbol: "Demo", symbols: [S("circuit", String.raw`^\s*circuit\s+([A-Za-z_]\w*)`)], runner: R("firrtl", ["-i", "{file}"]) },
  { slug: "fluent", name: "Fluent", ext: [".ftl"], comment: "#", sample: "hello = Hello, world!\n", symbol: "hello", symbols: [S("message", String.raw`^([A-Za-z_]\w*)\s*=`)], runner: R("fluent", ["{file}"]) },
  { slug: "fpp", name: "FPP", ext: [".fpp", ".fppi"], comment: "#", sample: "module demo\ncontains\n  subroutine add(a, b)\n  end subroutine\nend module\n", symbol: "demo", symbols: [K("module", "module")], runner: R("fpp", ["{file}"]) },
  { slug: "freebasic", name: "FreeBASIC", ext: [".bas", ".bi"], comment: "'", sample: "function add(a as integer, b as integer) as integer\n  return a + b\nend function\n", symbol: "add", symbols: [K("function", "function")], runner: R("fbc", ["{file}"]) },

  { slug: "freemarker", name: "FreeMarker", ext: [".ftl", ".ftlh"], comment: "<#--", block: { start: "<#--", end: "-->" }, sample: "<#function add a b>\n  <#return a + b>\n</#function>\n", symbol: "add", symbols: [S("function", String.raw`<#function\s+([A-Za-z_]\w*)`)] },
  { slug: "jison", name: "Jison", ext: [".jison"], comment: "//", block: { start: "/*", end: "*/" }, sample: "%lex\n%%\n\\s+ /* skip */\n%%\n%start expressions\n%%\nexpressions:\n    e EOF { return $1; }\n;\n", symbol: "expressions", symbols: [S("rule", String.raw`^([A-Za-z_]\w*)\s*:`)], runner: R("jison", ["{file}"]) },
  { slug: "g-code", name: "G-code", ext: [".g", ".cnc", ".gco", ".gcode"], comment: ";", sample: "G21\nG90\nG1 X10 Y10 F100\n", symbol: "G21", symbols: [S("command", String.raw`^(G\d+)`)] },
  { slug: "gamemaker-language", name: "Game Maker Language", ext: [".gml"], comment: "//", block: { start: "/*", end: "*/" }, sample: "function add(a, b) {\n  return a + b;\n}\n", symbol: "add", symbols: [K("function", "function")] },
  { slug: "gaml", name: "GAML", ext: [".gaml"], comment: "//", block: { start: "/*", end: "*/" }, sample: "model demo\n\nglobal {\n  int value <- 1;\n}\n", symbol: "demo", symbols: [K("model", "model")], runner: R("gama", ["{file}"]) },
  { slug: "gams", name: "GAMS", ext: [".gms"], comment: "*", sample: "Set i /1*3/;\nParameter p(i);\np(i) = 1;\n", symbol: "i", symbols: [S("set", String.raw`^Set\s+([A-Za-z_]\w*)`)], runner: R("gams", ["{file}"]) },
  { slug: "gap", name: "GAP", ext: [".g", ".gap", ".gd", ".gi"], comment: "#", sample: "add := function(a, b)\n  return a + b;\nend;\n", symbol: "add", symbols: [S("function", String.raw`^([A-Za-z_]\w*)\s*:=`)], runner: R("gap", ["-q", "{file}"]) },
  { slug: "gcc-machine-description", name: "GCC Machine Description", ext: [".md"], comment: ";", sample: "(define_insn \"addsi3\"\n  [(set (match_operand:SI 0 \"register_operand\" \"\")\n        (plus:SI (match_operand:SI 1 \"register_operand\" \"\")\n                 (match_operand:SI 2 \"register_operand\" \"\")))]\n  \"\"\n  \"add %1,%2,%0\")\n", symbol: "addsi3", symbols: [S("instruction", String.raw`\(define_insn\s+"([^"]+)"`)], runner: R("gcc", ["-c", "{file}"]) },
  { slug: "gdshader", name: "GDShader", ext: [".gdshader", ".gdshaderinc"], comment: "//", block: { start: "/*", end: "*/" }, sample: "shader_type canvas_item;\nvoid fragment() {\n  COLOR = vec4(1.0);\n}\n", symbol: "fragment", symbols: [S("function", String.raw`^\s*void\s+([A-Za-z_]\w*)\s*\(`)] },
  { slug: "genero-4gl", name: "Genero 4gl", ext: [".4gl"], comment: "#", sample: "MAIN\n  DISPLAY \"Hello\"\nEND MAIN\n", symbol: "MAIN", symbols: [S("program", String.raw`^\s*(MAIN)\s*$`)], runner: R("fglcomp", ["{file}"]) },

  { slug: "genie", name: "Genie", ext: [".gs"], comment: "//", block: { start: "/*", end: "*/" }, sample: "init\n  print \"Hello\"\n", symbol: "init", symbols: [S("method", String.raw`^\s*(init)\s*$`)], runner: R("valac", ["{file}"]) },
  { slug: "genshi", name: "Genshi", ext: [".kid"], comment: "<!--", block: { start: "<!--", end: "-->" }, sample: "<html xmlns:py=\"http://genshi.edgewall.org/\">\n  <p py:content=\"value\">text</p>\n</html>\n", symbol: "html", symbols: [S("element", String.raw`<([a-z][\w-]*)`)] },
  { slug: "gentoo-ebuild", name: "Gentoo Ebuild", ext: [".ebuild"], comment: "#", sample: "EAPI=8\nDESCRIPTION=\"Demo\"\nSLOT=\"0\"\n", symbol: "EAPI", symbols: [S("variable", String.raw`^([A-Z][A-Z0-9_]*)=`)], runner: R("ebuild", ["{file}", "manifest"]) },
  { slug: "gentoo-eclass", name: "Gentoo Eclass", ext: [".eclass"], comment: "#", sample: "# @ECLASS: demo.eclass\nEXPORT_FUNCTIONS src_compile\n", symbol: "EXPORT_FUNCTIONS", symbols: [S("function", String.raw`^([A-Z][A-Z0-9_]*)\s`)], runner: R("ebuild", ["{file}", "manifest"]) },
  { slug: "glimmer-js", name: "Glimmer JS", ext: [".gjs"], comment: "//", block: { start: "/*", end: "*/" }, sample: "import Component from '@glimmer/component';\nexport default class Demo extends Component {}\n", symbol: "Demo", symbols: [S("class", String.raw`^\s*(?:export\s+default\s+)?class\s+([A-Za-z_]\w*)`)], runner: R("gjs", ["{file}"]) },
  { slug: "glyph", name: "Glyph", ext: [".glf"], comment: "//", sample: "def add(a, b) {\n  a + b\n}\n", symbol: "add", symbols: [K("function", "def")] },
  { slug: "grammatical-framework", name: "Grammatical Framework", ext: [".gf"], comment: "--", block: { start: "{-", end: "-}" }, sample: "abstract Demo = {\n  cat Greeting;\n  fun hello : Greeting;\n}\n", symbol: "Demo", symbols: [K("abstract", "abstract")], runner: R("gf", ["{file}"]) },
  { slug: "groovy-server-pages", name: "Groovy Server Pages", ext: [".gsp"], comment: "<%--", block: { start: "<%--", end: "--%>" }, sample: "<html>\n<body>\n<g:each in=\"${items}\" var=\"item\">${item}</g:each>\n</body>\n</html>\n", symbol: "html", symbols: [S("element", String.raw`<([a-z][\w-]*)`)] },
  { slug: "harbour", name: "Harbour", ext: [".hb"], comment: "//", block: { start: "/*", end: "*/" }, sample: "function Main()\n  ? \"Hello\"\n  return nil\n", symbol: "Main", symbols: [K("function", "function")], runner: R("harbour", ["{file}"]) },
  { slug: "hip", name: "HIP", ext: [".hip"], comment: "//", block: { start: "/*", end: "*/" }, sample: "__global__ void add(float* a, float* b) {\n  a[0] = a[0] + b[0];\n}\n", symbol: "add", symbols: [S("function", String.raw`^\s*__global__\s+void\s+([A-Za-z_]\w*)`)], runner: R("hipcc", ["{file}"]) },

  { slug: "holyc", name: "HolyC", ext: [".hc"], comment: "//", block: { start: "/*", end: "*/" }, sample: "U0 Main()\n{\n  \"Hello\\n\";\n}\n", symbol: "Main", symbols: [S("function", String.raw`^\s*U0\s+([A-Za-z_]\w*)`)], runner: R("holyc", ["{file}"]) },
  { slug: "hoon", name: "hoon", ext: [".hoon"], comment: "::", sample: "|^  add  |=  [a=@ b=@]\n  (add a b)\n", symbol: "add", symbols: [S("function", String.raw`^\|\^\s+([a-z][\w-]*)`)], runner: R("urbit", ["-k", "{file}"]) },
  { slug: "hurl", name: "Hurl", ext: [".hurl"], comment: "#", sample: "GET https://example.com\nHTTP 200\n", symbol: "GET", symbols: [S("request", String.raw`^(GET|POST|PUT|DELETE|PATCH)\s`)], runner: R("hurl", ["{file}"]) },
  { slug: "hyphy", name: "HyPhy", ext: [".bf"], comment: "//", block: { start: "/*", end: "*/" }, sample: "function add(a, b) {\n  return a + b;\n}\n", symbol: "add", symbols: [K("function", "function")], runner: R("hyphy", ["{file}"]) },
  { slug: "il-assembly", name: "IL Assembly", ext: [".il"], comment: "//", block: { start: "/*", end: "*/" }, sample: ".assembly Demo {}\n.method static int32 Add(int32 a, int32 b) {\n  ldarg.0\n  ret\n}\n", symbol: "Add", symbols: [S("method", String.raw`^\s*\.method\s+.*?([A-Za-z_]\w*)\s*\(`)], runner: R("ilasm", ["{file}"]) },
  { slug: "imagej-macro", name: "ImageJ Macro", ext: [".ijm"], comment: "//", block: { start: "/*", end: "*/" }, sample: "function add(a, b) {\n  return a + b;\n}\n", symbol: "add", symbols: [K("function", "function")], runner: R("imagej", ["--headless", "{file}"]) },
  { slug: "imba", name: "Imba", ext: [".imba"], comment: "#", sample: "def add a, b\n  a + b\n", symbol: "add", symbols: [K("function", "def")], runner: R("imba", ["{file}"]) },
  { slug: "imhex-pattern", name: "ImHex Pattern Language", ext: [".hexpat"], comment: "//", block: { start: "/*", end: "*/" }, sample: "struct Person {\n  char name[32];\n};\n", symbol: "Person", symbols: [K("struct", "struct")], runner: R("imhex", ["{file}"]) },
  { slug: "inform7", name: "Inform 7", ext: [".ni", ".i7x"], comment: "!", sample: "The Lab is a room.\nThe player is in the Lab.\n", symbol: "Lab", symbols: [S("room", String.raw`^The\s+([A-Z][A-Za-z0-9 ]*)\s+is\s+a\s+room`)], runner: R("inform7", ["{file}"]) },
  { slug: "ink", name: "Ink", ext: [".ink"], comment: "//", block: { start: "/*", end: "*/" }, sample: "=== start ===\nHello world.\n-> END\n", symbol: "start", symbols: [S("knot", String.raw`^===\s*([A-Za-z_]\w*)\s*===`)], runner: R("inklecate", ["{file}"]) },

  { slug: "inno-setup", name: "Inno Setup", ext: [".iss", ".isl"], comment: ";", sample: "[Setup]\nAppName=Demo\nAppVersion=1.0\n", symbol: "Setup", symbols: [S("section", String.raw`^\[([A-Za-z]+)\]`)], runner: R("iscc", ["{file}"]) },
  { slug: "isabelle", name: "Isabelle", ext: [".thy"], comment: "--", block: { start: "(*", end: "*)" }, sample: "theory Demo\n  imports Main\nbegin\nlemma \"2 + 2 = 4\"\n  by simp\nend\n", symbol: "Demo", symbols: [S("theory", String.raw`^theory\s+([A-Za-z_]\w*)`)], runner: R("isabelle", ["process", "-T", "{file}"]) },
  { slug: "jac", name: "Jac", ext: [".jac"], comment: "#", sample: "def add(a: int, b: int) -> int {\n  return a + b;\n}\n", symbol: "add", symbols: [K("function", "def")], runner: R("jac", ["{file}"]) },
  { slug: "jasmin", name: "Jasmin", ext: [".j"], comment: ";", sample: ".class public Demo\n.super java/lang/Object\n.method public static add(II)I\n  iload_0\n  ireturn\n.end method\n", symbol: "add", symbols: [S("method", String.raw`^\s*\.method\s+.*?([A-Za-z_]\w*)\s*\(`)], runner: R("jasmin", ["{file}"]) },
  { slug: "jass", name: "JASS", ext: [".j"], comment: "//", block: { start: "/*", end: "*/" }, sample: "function add takes integer a, integer b returns integer\n  return a + b\nendfunction\n", symbol: "add", symbols: [K("function", "function")] },
  { slug: "jsp", name: "Java Server Pages", ext: [".jsp", ".tag"], comment: "<%--", block: { start: "<%--", end: "--%>" }, sample: "<%\nint add(int a, int b) {\n  return a + b;\n}\n%>\n", symbol: "add", symbols: [S("method", String.raw`\b(?:int|void|String)\s+([A-Za-z_]\w*)\s*\(`)] },
  { slug: "jte", name: "Java Template Engine", ext: [".jte"], comment: "{!", block: { start: "{!", end: "!}" }, sample: "@param int a\n@param int b\n<p>${a + b}</p>\n", symbol: "a", symbols: [S("parameter", String.raw`@param\s+\w+\s+([A-Za-z_]\w*)`)] },
  { slug: "jcl", name: "JCL", ext: [".jcl"], comment: "//*", sample: "//DEMO    JOB (ACCT),'DEMO'\n//STEP1   EXEC PGM=IEFBR14\n", symbol: "DEMO", symbols: [S("job", String.raw`^//([A-Z0-9]+)\s+JOB`)] },
  { slug: "mps", name: "JetBrains MPS", ext: [".mps", ".mpl", ".msd"], comment: "//", block: { start: "/*", end: "*/" }, sample: "concept Demo extends BaseConcept\n  implements INamedConcept\n", symbol: "Demo", symbols: [K("concept", "concept")] },
  { slug: "jflex", name: "JFlex", ext: [".flex", ".jflex"], comment: "//", block: { start: "/*", end: "*/" }, sample: "%%\n%class Lexer\n%unicode\n%%\n[0-9]+ { return 1; }\n", symbol: "Lexer", symbols: [S("class", String.raw`^%class\s+([A-Za-z_]\w*)`)], runner: R("jflex", ["{file}"]) },
]

if (languages.length !== 100) throw new Error(`expected 100 languages, got ${languages.length}`)

function quick(language) {
  const { runner } = language
  const runLine = runner
    ? `- Run: ${runner.map((step) => [step.command, ...step.args].join(" ")).join(" && ")}`
    : "- No CLI runner configured"
  return makeQuick({
    slug: language.slug,
    displayName: language.name,
    extensions: language.ext,
    comment: language.comment,
    blockComment: language.block,
    stringQuotes: language.quotes,
    symbols: language.symbols.map((rule) => ({
      ...rule,
      pattern: rule.pattern.split("\\\\").join("\\"),
    })),
    runner,
    sample: language.sample,
    symbol: language.symbol,
    snippet: language.snippets?.function ?? language.sample,
    refs: [`- Comment: ${language.comment}`, runLine],
  })
}

const chunk = (start) => languages.slice(start, start + 10).map(quick)
export const batch31 = chunk(0)
export const batch32 = chunk(10)
export const batch33 = chunk(20)
export const batch34 = chunk(30)
export const batch35 = chunk(40)
export const batch36 = chunk(50)
export const batch37 = chunk(60)
export const batch38 = chunk(70)
export const batch39 = chunk(80)
export const batch40 = chunk(90)

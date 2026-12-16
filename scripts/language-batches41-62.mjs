import { makeQuick } from "./language-config-helper.mjs"

// slug | display name | extensions | comment | sample (use \n for newlines) | optional runner
const rows = String.raw`
actionscript|ActionScript|.as|//|package { public class Main {} }
algol|ALGOL|.alg|#|BEGIN print(2 + 2) END
antlr|ANTLR|.g4|//|grammar Demo; start: 'a';
aspnet|ASP.NET|.asax,.ascx,.ashx,.asmx,.aspx,.axd|<%--|<% Response.Write("Hello"); %>
bf|Brainfuck|.b,.bf|#|++++[>++++<-]>.
c|C|.c,.h,.idc|//|int main(void) { return 0; }
csharp|C#|.cs,.csx|//|class Program { static void Main() {} }
cpp|C++|.cpp,.cc,.cxx,.hpp|//|int main() { return 0; }
coffeescript|CoffeeScript|.coffee,.cake,.cjsx|#|square = (x) -> x * x
cwl|Common Workflow Language|.cwl|#|cwlVersion: v1.2\nclass: CommandLineTool\nbaseCommand: echo
dockerfile|Dockerfile|.dockerfile,.containerfile|#|FROM alpine\nRUN echo hello
dune|Dune||;|(executable (name main))
elvish-transcript|Elvish Transcript||#|~> echo hello
flux|FLUX|.fx,.flux|//|from(bucket: "demo") |> range(start: -1h)
gdb|GDB|.gdb,.gdbinit|#|break main\nrun
gherkin|Gherkin|.feature,.story|#|Feature: Demo\n  Scenario: Run\n    Given a step
glimmer-ts|Glimmer TS|.gts|//|import Component from '@glimmer/component';\nexport default class Demo extends Component {}
go|Go|.go|//|package main\nfunc main() {}
isabelle-root|Isabelle ROOT||;|session Demo = HOL +
java|Java|.java|//|class Main { public static void main(String[] args) {} }
javascript|JavaScript|.js,.mjs,.cjs,.jsx|//|function add(a, b) { return a + b; }
javascript-erb|JavaScript+ERB|.js.erb|//|<% const x = 1; %>
jison-lex|Jison Lex|.jisonlex|//|%%\n[a-z]+ return 'WORD';\n%%
jsoniq|JSONiq|.jq|(:|for $x in 1 to 3 return $x
jsonnet|Jsonnet|.jsonnet,.libsonnet|//|{ name: 'demo' }
julia-repl|Julia REPL||#|julia> 2 + 2
kaitai-struct|Kaitai Struct|.ksy|#|meta:\n  id: demo\nseq:\n  - id: magic\n    type: u4
kakounescript|KakouneScript|.kak|#|define-command demo %{ echo hello }
kerboscript|KerboScript|.ks|//|set x to 1.
kframework|KFramework|.k|//|module DEMO\n  syntax Int ::= "0"\nendmodule
kolmafia-ash|KoLmafia ASH|.ash|//|void main() { print("hello"); }
krl|KRL|.krl|//|rule demo { select when pageview ".*" { notify("Hi"); } }
labview|LabVIEW|.lvproj,.lvclass,.lvlib|//|<?xml version="1.0"?><Project/>
lambdapi|Lambdapi|.lp|//|symbol add : Nat -> Nat -> Nat;
langium|Langium|.langium|//|grammar Demo\nentry Model: name=ID;
lex|Lex|.l,.lex|//|%%\n[0-9]+ return NUMBER;\n%%
limbo|Limbo|.b,.m|#|implement Demo;\ninclude "sys.m";
linear-programming|Linear Programming|.lp|#|max: 2x + 3y;
linker-script|Linker Script|.ld,.lds,.x|/*|SECTIONS { .text : { *(.text) } }
liquidsoap|Liquidsoap|.liq|#|radio = sine(440.0)
literate-agda|Literate Agda|.lagda|--|\begin{code}\nmodule Demo where\n\end{code}
literate-coffeescript|Literate CoffeeScript|.litcoffee,.coffee.md|#|A demo.\n\n    square = (x) -> x * x
literate-haskell|Literate Haskell|.lhs|--|> main = putStrLn "hello"
livecode-script|LiveCode Script|.livecodescript|#|on mouseUp\n  put "hello"\nend mouseUp
livescript|LiveScript|.ls|#|add = (a, b) -> a + b
llvm|LLVM|.ll|;|define i32 @main() { ret i32 0 }
llvm-tablegen|LLVM TableGen|.td|//|def ADD : Instruction { let Namespace = "DEMO"; }
logos|Logos|.xm,.x,.xi|//|%hook Demo\n- (void)run { %orig; }\n%end
lolcode|LOLCODE|.lol|BTW|HAI 1.2\nVISIBLE "HAI"\nKTHXBYE
lookml|LookML|.lkml,.lookml|#|view: demo { sql_table_name: demo ;; }
loomscript|LoomScript|.ls|//|package { public class Main {} }
lsl|LSL|.lsl,.lslp|//|default { state_entry() { llSay(0, "Hi"); } }
luau|Luau|.luau|--|local function add(a, b) return a + b end
m|M|.mumps,.m|;|DEMO ; write "hello",!
m4sugar|M4Sugar|.m4|dnl|AC_DEFUN([DEMO], [echo hello])
mako|Mako|.mako,.mao|##|<%def name="demo()">hello</%def>
mathematical-programming-system|Mathematical Programming System|.mps|*|NAME DEMO\nROWS\n N COST
maxscript|MAXScript|.ms,.mcr|--|fn add a b = a + b
mcfunction|mcfunction|.mcfunction|#|say hello
metafont|METAFONT|.mf|%|beginchar("A", 10pt#, 10pt#, 0); endchar;
metapost|MetaPost|.mp|%|beginfig(1); draw (0,0)--(10,10); endfig;
metta|MeTTa|.metta|;|(= (add $a $b) (+ $a $b))
minid|MiniD|.minid|//|function add(a, b) { return a + b; }
minizinc|MiniZinc|.mzn|%|var 1..10: x; constraint x > 2; solve satisfy;
mint|Mint|.mint|//|module Main { fun main() { } }
mirah|Mirah|.druby,.duby,.mirah|#|def add(a: int, b: int): int; a + b; end
mirc-script|mIRC Script|.mrc|;|on *:TEXT:!hello:*: { msg $chan Hello }
mlir|MLIR|.mlir|//|module { func.func @main() { return } }
module-management-system|Module Management System|.mms,.mmk|#|DEMO = "hello"
monkey|Monkey|.monkey,.monkey2|'|Function Main()
monkey-c|Monkey C|.mc|//|function main() { }
moocode|Moocode|.moo|"|@program demo:main() player:tell("hello"); .
moonscript|MoonScript|.moon|--|add = (a, b) -> a + b
motoko|Motoko|.mo|//|actor Main { public func add(a: Nat, b: Nat): async Nat { a + b } }
motorola-68k-assembly|Motorola 68K Assembly|.asm,.i,.inc,.s,.x68|;|move.l #1,d0\nrts
move|Move|.move|//|module 0x1::demo { public fun main() {} }
mql4|MQL4|.mq4,.mqh|//|int OnInit() { return INIT_SUCCEEDED; }
mql5|MQL5|.mq5,.mqh|//|int OnInit() { return INIT_SUCCEEDED; }
muf|MUF|.muf,.m|( |: main "hello" . ;
mupad|mupad|.mu|//|add := (a,b) -> a+b:
myghty|Myghty|.myt|##|<%def name="demo()">hello</%def>
nasal|Nasal|.nas|#|var x = 1;
nasl|NASL|.nasl,.inc|#|display("hello");
ncl|NCL|.ncl|;|begin\n  print(2+2)\nend
nearley|Nearley|.ne,.nearley|#|main -> "a" {% function(d) { return d[0]; } %}
nesc|nesC|.nc|//|module Demo { } implementation { }
netlinx|NetLinx|.axs,.axi|'|PROGRAM_NAME='Demo'
netlinx-erb|NetLinx+ERB|.axs.erb,.axi.erb|'|<%# comment %>
netlogo|NetLogo|.nlogo|;|to setup\n  clear-all\nend
newlisp|NewLisp|.nl,.lisp,.lsp|;;|(define (add a b) (+ a b))
nextflow|Nextflow|.nf|//|process demo { script: "echo hello" }
nix|Nix|.nix|#|{ pkgs ? import <nixpkgs> {} }: pkgs.hello
nmodl|NMODL|.mod|//|NEURON { SUFFIX demo }
nsis|NSIS|.nsi,.nsh|;|Section\n  MessageBox MB_OK "Hello"\nSectionEnd
nu|Nu|.nu|#|def add [a b] { $a + $b }
numpy|NumPy|.numpy,.numpyw,.numsc|#|def add(a, b):\n    return a + b
nwscript|NWScript|.nss|//|void main() { }
objective-j|Objective-J|.j,.sj|//|@implementation Demo : CPObject\n@end
objectscript|ObjectScript|.cls|//|Class Demo { ClassMethod Add(a, b) { Quit a+b } }
ocaml|OCaml|.ml,.mli,.mll,.mly|(*|let add a b = a + b
omgrofl|Omgrofl|.omgrofl|#|lol x is 1
omnet-msg|OMNeT++ MSG|.msg|//|message Demo { int value; }
omnet-ned|OMNeT++ NED|.ned|//|simple Demo {}
opa|Opa|.opa|//|function add(a, b) { a + b }
opal|Opal|.opal|--|MODULE Demo;
open-policy-agent|Open Policy Agent|.rego|#|package demo\nallow { true }
openedge-abl|OpenEdge ABL|.p,.cls,.w|/*|DEFINE VARIABLE x AS INTEGER NO-UNDO.
openrc-runscript|OpenRC runscript||#|#!/sbin/openrc-run\ncommand=/bin/echo
overpassql|OverpassQL|.overpassql|//|[out:json]; node(1); out;
overpy|OverPy|.opy|#|result = api.query("node(1); out;")
ox|Ox|.ox,.oxh,.oxo|//|func add(a, b) { return a + b; }
oxygene|Oxygene|.oxygene|//|namespace Demo;
parrot|Parrot|.parrot|#|.sub main\n  say "hello"\n.end
parrot-assembly|Parrot Assembly|.pasm|#|.sub main\n  print "hello"\n.end
parrot-pir|Parrot Internal Representation|.pir|#|.sub main\n  say "hello"\n.end
pawn|Pawn|.pwn,.inc,.sma|//|main() { print("hello"); }
pddl|PDDL|.pddl|;|(define (domain demo) (:predicates (ready)))
pegjs|PEG.js|.pegjs,.peggy|//|start = "a" { return "a"; }
pep8|Pep8|.pep|;|LDWA 0,i\nSTWA 0,i\nSTOP
pharo|Pharo|.st|"|Object subclass: #Demo
picolisp|PicoLisp|.l|#|(de add (A B) (+ A B))
piglatin|PigLatin|.pig|--|A = LOAD 'data' AS (x:int);
plsql|PLSQL|.pls,.bdy,.pkb,.pks,.prc,.sql,.trg|--|BEGIN NULL; END;
polar|Polar|.polar|#|allow(user, read, doc) if true;
portugol|Portugol|.por|//|algoritmo "Demo" inicio fim
pov-ray-sdl|POV-Ray SDL|.pov,.inc|//|#declare X = 1;
power-query|Power Query|.pq|//|let Source = 1 in Source
powerbuilder|PowerBuilder|.pbt,.sra,.sru,.srw|//|global type demo from object
praat|Praat|.praat|#|writeInfoLine: "hello"
proc|Pro*C|.pc|/*|EXEC SQL SELECT 1;
procfile|Procfile||#|web: node index.js
propeller-spin|Propeller Spin|.spin|'|PUB main
puppet|Puppet|.pp|#|class demo { notify { 'hello': } }
purebasic|PureBasic|.pb,.pbi|;|Procedure Add(a, b)\n  ProcedureReturn a + b\nEndProcedure
pyret|Pyret|.arr|#|fun add(a, b): a + b end
python|Python|.py,.pyi,.pyw|#|def add(a, b):\n    return a + b
python-console|Python console||#|>>> 2 + 2
qmake|QMake|.pro,.pri|#|SOURCES += main.cpp
qtscript|Qt Script|.qs|//|function add(a, b) { return a + b; }
quake|Quake||//|"classname" "worldspawn"
quakec|QuakeC|.qc|//|void() main = {};
quickbasic|QuickBASIC|.bas,.bi|'|PRINT 2 + 2
raku|Raku|.raku,.rakumod,.p6,.pm6|#|sub add($a, $b) { $a + $b }
rascript|RAScript|.rascript|//|function add(a, b) { return a + b }
realbasic|REALbasic|.rbbas,.rbfrm,.rbmnu|'|Sub Main()\nEnd Sub
red|Red|.red,.reds|;|Red [Title: "Demo"]
redcode|Redcode|.cw|;|MOV 0, 1
renpy|Ren'Py|.rpy|#|label start:\n  "Hello"\n  return
renderscript|RenderScript|.rs,.rsh|//|#pragma version(1)\nint root() { return 0; }
rexx|REXX|.rexx,.pprx,.rex|/*|say 2 + 2
rez|Rez|.r|//|resource 'DITL' (128) { };
rocq-prover|Rocq Prover|.v,.coq|(*|Theorem add_0 : forall n, n + 0 = n.
rouge|Rouge|.rg|#|1 0 1
routeros-script|RouterOS Script|.rsc|#|/ip address add address=192.168.1.1/24 interface=ether1
rpc|RPC|.x|//|program DEMO { version V1 { int ADD(int a, int b) = 1; } }
rpgle|RPGLE|.rpgle,.sqlrpgle|//|**free\n dcl-s x int(10);
ruby|Ruby|.rb,.rake,.gemspec|#|def add(a, b); a + b; end
rust|Rust|.rs|//|fn add(a: i32, b: i32) -> i32 { a + b }
sage|Sage|.sage,.sagews|#|def add(a, b): return a + b
sail|Sail|.sail|//|val add : forall 'n, bits('n) -> bits('n) -> bits('n)
salt|Salt|.sls|#|demo:\n  cmd.run:\n    - echo hello
sas|SAS|.sas|*|data demo; x = 2 + 2; run;
scenic|Scenic|.scenic|#|scenario demo:
self|Self|.self|"|(| parent* = traits clonable |)
shellsession|ShellSession|.sh-session|#|$ echo hello
sieve|Sieve|.sieve|#|require "fileinto";
singularity|Singularity||#|# Singularity container
sip|SIP|.sip|//|class Demo : public QObject {};
slash|Slash|.sl|//|model Demo;
slice|Slice|.ice|//|module Demo { interface Add { int add(int a, int b); }; };
smali|Smali|.smali|#|.class public LDemo;\n.method public static add(II)I\n return v0\n.end method
smalltalk|Smalltalk|.st,.cs|"|Object subclass: #Demo
smarty|Smarty|.tpl|{*|{$name}
smpl|SmPL|.cocci|//|@@ expression e; @@
snakemake|Snakemake|.smk,.snakefile|#|rule all:\n  input: "out.txt"
standard-ml|Standard ML|.ml,.fun,.sig,.sml|(*|fun add (a, b) = a + b
supercollider|SuperCollider|.sc,.scd|//|SynthDef(\demo, { SinOsc.ar(440) }).add;
surrealql|SurrealQL|.surql|--|CREATE demo SET name = 'test';
swig|SWIG|.i,.swg,.swig|//|%module demo
talon|Talon|.talon|#|app.hotkey("ctrl-a")
tape|Tape|.tape|#|echo hello
teal|Teal|.tl|--|local function add(a: number, b: number): number return a + b end
ti-program|TI Program|.8xp|//|Disp "HELLO"
tl-verilog|TL-Verilog|.tlv|//|module demo(input clk);
toit|Toit|.toit|//|main: print "hello"
tsrx|TSRX|.tsrx|//|const x = 1;
tsx|TSX|.tsx|//|export const Demo = () => <div />
txl|TXL|.txl|%|%include "demo.Txl"
typescript|TypeScript|.ts,.cts,.mts|//|function add(a: number, b: number): number { return a + b }
ucode|ucode|.uc|//|let x = 1;
unified-parallel-c|Unified Parallel C|.upc|//|#include <upc.h>\nint main() { return 0; }
unix-assembly|Unix Assembly|.s,.ms|#|.globl _start\n_start: ret
uno|Uno|.uno|//|public class Main { }
unrealscript|UnrealScript|.uc|//|class Demo extends Actor;
untyped-plutus-core|Untyped Plutus Core|.uplc|;|(program 1.0.0 (lam x x))
vcl|VCL|.vcl|#|vcl 4.1; backend default { .host = "127.0.0.1"; }
vbnet|Visual Basic .NET|.vb,.vbhtml|'|Module Main\n  Sub Main()\n  End Sub\nEnd Module
vb6|Visual Basic 6.0|.bas,.cls,.frm|'|Private Sub Form_Load()\nEnd Sub
volt|Volt|.volt|//|void main() { }
vyper|Vyper|.vy|#|@external\ndef add(a: uint256, b: uint256) -> uint256:\n    return a + b
wesl|WESL|.wesl|//|fn main() { }
wisp|wisp|.wisp|;|(defn add [a b] (+ a b))
wolfram|Wolfram Language|.wl,.wls,.nb|(*|add[a_, b_] := a + b
xbase|xBase|.prg,.ch,.prw|//|PROCEDURE Main\nRETURN
xc|XC|.xc|//|int main() { return 0; }
xojo|Xojo|.xojo_code,.xojo_script|//|Sub Main()\nEnd Sub
xproc|XProc|.xpl,.xproc|<!--|<p:declare-step xmlns:p="http://www.w3.org/ns/xproc"/>
xquery|XQuery|.xquery,.xq,.xql,.xqm|(:|for $x in 1 to 3 return $x
xs|XS|.xs|//|MODULE = Demo PACKAGE = Demo
xslt|XSLT|.xslt,.xsl|<!--|<xsl:stylesheet version="3.0" xmlns:xsl="http://www.w3.org/1999/XSL/Transform"></xsl:stylesheet>
yacc|Yacc|.y,.yacc,.yy|//|%token NUMBER\n%%\nexpr: NUMBER ;\n%%
zenscript|ZenScript|.zs|//|function add(a, b) { return a + b; }
zephir|Zephir|.zep|//|namespace Demo; class Main { }
zil|ZIL|.zil,.mud|;|<ROUTINE DEMO () <TELL "Hello">>
zimpl|Zimpl|.zimpl,.zmpl,.zpl|#|param n := 3; var x[1..n] binary;
`.trim()

const symbols = [
  { kind: "function", pattern: String.raw`\b(?:function|def|fn|fun|func|proc|procedure|sub|method|class|struct|enum|module|namespace|type|interface|trait|record|object)\s+([A-Za-z_]\w*)` },
  { kind: "function", pattern: String.raw`^\s*(?:[A-Za-z_][\w<>\[\]]*\s+)+([A-Za-z_]\w*)\s*\(` },
  { kind: "value", pattern: String.raw`^([A-Za-z_]\w*)\s*(?::=|=|:)` },
]

function build(row) {
  const [slug, name, ext, comment, sample, runner] = row.split("|")
  const extensions = ext ? ext.split(",") : [".txt"]
  const command = runner ? [{ command: runner.split(" ")[0], args: runner.split(" ").slice(1) }] : undefined
  return makeQuick({
    slug,
    displayName: name,
    extensions,
    comment,
    symbols,
    sample: sample.replace(/\\n/g, "\n") + "\n",
    runner: command,
    refs: [`- Comment: ${comment}`, command ? `- Run: ${runner}` : "- No CLI runner configured"],
  })
}

const parsed = rows.split("\n").map((line) => build(line))
if (parsed.length !== 215) throw new Error(`expected 215 languages, got ${parsed.length}`)
const chunk = (start) => parsed.slice(start, start + 10)
export const batch41 = chunk(0)
export const batch42 = chunk(10)
export const batch43 = chunk(20)
export const batch44 = chunk(30)
export const batch45 = chunk(40)
export const batch46 = chunk(50)
export const batch47 = chunk(60)
export const batch48 = chunk(70)
export const batch49 = chunk(80)
export const batch50 = chunk(90)
export const batch51 = chunk(100)
export const batch52 = chunk(110)
export const batch53 = chunk(120)
export const batch54 = chunk(130)
export const batch55 = chunk(140)
export const batch56 = chunk(150)
export const batch57 = chunk(160)
export const batch58 = chunk(170)
export const batch59 = chunk(180)
export const batch60 = chunk(190)
export const batch61 = chunk(200)
export const batch62 = chunk(210)

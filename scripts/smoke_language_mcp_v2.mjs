import { spawn } from "node:child_process"
import { mkdtemp, readFile, rm, writeFile } from "node:fs/promises"
import { tmpdir } from "node:os"
import { join, resolve } from "node:path"

const ROOT = resolve("vendor/awesome-servers/mcp/servers")

function connect(dir) {
  const child = spawn(process.execPath, ["dist/index.js"], {
    cwd: dir,
    stdio: ["pipe", "pipe", "pipe"],
  })
  let buffer = ""
  let stderr = ""
  const waiters = new Map()
  let nextId = 10
  child.stderr.on("data", (chunk) => {
    stderr += chunk.toString()
  })
  child.stdout.on("data", (chunk) => {
    buffer += chunk.toString()
    let index
    while ((index = buffer.indexOf("\n")) >= 0) {
      const line = buffer.slice(0, index).trim()
      buffer = buffer.slice(index + 1)
      if (!line) continue
      let message
      try {
        message = JSON.parse(line)
      } catch {
        continue
      }
      const waiter = waiters.get(message.id)
      if (waiter) {
        waiters.delete(message.id)
        waiter(message)
      }
    }
  })
  const send = (value) => child.stdin.write(JSON.stringify(value) + "\n")
  const call = (method, params, timeoutMs = 30000) =>
    new Promise((resolvePromise, reject) => {
      const id = nextId++
      const timer = setTimeout(() => {
        waiters.delete(id)
        reject(new Error(`${method} timed out; stderr: ${stderr.slice(-400)}`))
      }, timeoutMs)
      waiters.set(id, (message) => {
        clearTimeout(timer)
        resolvePromise(message)
      })
      send({ jsonrpc: "2.0", id, method, params })
    })
  return { child, send, call }
}

async function open(dir) {
  const client = connect(dir)
  const init = await client.call("initialize", {
    protocolVersion: "2024-11-05",
    capabilities: {},
    clientInfo: { name: "smoke-v2", version: "1" },
  })
  if (init.error) throw new Error(`initialize failed: ${init.error.message}`)
  client.send({ jsonrpc: "2.0", method: "notifications/initialized" })
  const listed = await client.call("tools/list", {})
  return { client, tools: (listed.result?.tools ?? []).map((tool) => tool.name) }
}

async function callTool(client, name, args) {
  const response = await client.call("tools/call", { name, arguments: args }, 60000)
  if (response.error) throw new Error(`${name}: ${response.error.message}`)
  const text = (response.result?.content ?? [])
    .map((part) => part.text ?? "")
    .join("\n")
  if (response.result?.isError) throw new Error(`${name}: ${text}`)
  return text
}

const checks = []
function check(name, actual, expected) {
  const ok = expected === undefined ? actual.length > 0 : actual.includes(expected)
  checks.push({ name, ok, actual: actual.slice(0, 300) })
  console.log(`${ok ? "ok  " : "FAIL"} ${name}${ok ? "" : ` -> ${actual.slice(0, 300)}`}`)
}

const temp = await mkdtemp(join(tmpdir(), "lang-mcp-v2-"))
try {
  {
    const { client, tools } = await open(join(ROOT, "applescript-mcp"))
    check("apple has 20 tools", String(tools.length), "20")
    check(
      "apple run_script_with_args",
      await callTool(client, "run_script_with_args", {
        script: 'on run argv\n  return item 1 of argv & " " & item 2 of argv\nend run',
        args: ["hello", "world"],
      }),
      "hello world",
    )
    const appPath = join(temp, "Test.app")
    check("apple compile_app", await callTool(client, "compile_app", { script: "return 2 + 2", outputPath: appPath }))
    check("apple decompile_script", await callTool(client, "decompile_script", { path: appPath }), "2 + 2")
    check("apple search_app_dictionary", await callTool(client, "search_app_dictionary", { app: "Finder", term: "window" }))
    client.child.kill()
  }

  {
    const { client, tools } = await open(join(ROOT, "awk-mcp"))
    check("awk has 20 tools", String(tools.length), "20")
    check(
      "awk run_with_variables",
      await callTool(client, "run_with_variables", {
        program: "{ print $1 + n }",
        variables: { n: "10" },
        input: "1\n2\n",
      }),
      "11\n12",
    )
    check(
      "awk match_rows",
      await callTool(client, "match_rows", { input: "a\nb\n", pattern: "^a$" }),
      "a",
    )
    check(
      "awk match_rows invert",
      await callTool(client, "match_rows", { input: "a\nb\n", pattern: "^a$", invert: true }),
      "b",
    )
    check(
      "awk replace_text",
      await callTool(client, "replace_text", { input: "abc\n", pattern: "b", replacement: "X" }),
      "aXc",
    )
    check(
      "awk group_count",
      await callTool(client, "group_count", {
        input: "a,1\na,2\nb,3\n",
        column: 1,
        fieldSeparator: ",",
      }),
      "a 2",
    )
    check(
      "awk column_stats",
      await callTool(client, "column_stats", { input: "1\n2\n3\n", column: 1 }),
      "mean=2.000000",
    )
    check(
      "awk distinct_count",
      await callTool(client, "distinct_count", { input: "a\na\nb\n", column: 1 }),
      "2",
    )
    check(
      "awk number_lines",
      await callTool(client, "number_lines", { input: "a\nb\n" }),
      "1\ta",
    )
    check(
      "awk dedupe_lines",
      await callTool(client, "dedupe_lines", { input: "a\nb\na\n" }),
      "a\nb",
    )
    client.child.kill()
  }

  {
    const makeDir = join(temp, "make")
    await import("node:fs/promises").then((fs) => fs.mkdir(makeDir))
    const makefile = [
      ".PHONY: all clean",
      "NAME = world",
      "all: hello",
      "",
      "hello:",
      "\t@echo hello",
      "",
      "clean:",
      "\t@rm -f nothing",
      "",
    ].join("\n")
    await writeFile(join(makeDir, "Makefile"), makefile)
    const { client, tools } = await open(join(ROOT, "makefile-mcp"))
    check("make has 20 tools", String(tools.length), "20")
    check(
      "make show_target_prerequisites",
      await callTool(client, "show_target_prerequisites", { target: "all", cwd: makeDir }),
      "hello",
    )
    check("make show_phony_targets", await callTool(client, "show_phony_targets", { cwd: makeDir }), "clean")
    check("make show_default_goal", await callTool(client, "show_default_goal", { cwd: makeDir }), "all")
    check("make show_variable", await callTool(client, "show_variable", { name: "NAME", cwd: makeDir }), "world")
    check("make check_up_to_date", await callTool(client, "check_up_to_date", { target: "hello", cwd: makeDir }), "Needs rebuild")
    check("make run_with_keep_going", await callTool(client, "run_with_keep_going", { target: "hello", cwd: makeDir }), "hello")
    check("make run_with_always_make", await callTool(client, "run_with_always_make", { target: "hello", cwd: makeDir }), "hello")
    check("make run_quiet", await callTool(client, "run_quiet", { target: "hello", cwd: makeDir }), "hello")
    client.child.kill()
  }

  {
    const macroFile = join(temp, "macro.m4")
    await writeFile(macroFile, "define(`greet', `Hello, $1!')dnl\ngreet(`Bond')\n")
    const m4Out = join(temp, "expanded.txt")
    const { client, tools } = await open(join(ROOT, "m4-mcp"))
    check("m4 has 20 tools", String(tools.length), "20")
    check("m4 check_file", await callTool(client, "check_file", { path: macroFile }), "OK")
    check("m4 trace_file", await callTool(client, "trace_file", { path: macroFile, name: "greet" }), "Hello, Bond!")
    check("m4 run_macro", await callTool(client, "run_macro", { name: "eval", args: ["2+3"] }), "5")
    check("m4 run_macro_file", await callTool(client, "run_macro_file", { path: macroFile, name: "greet", args: ["Bond"] }), "Hello, Bond!")
    check("m4 expand_to_file", await callTool(client, "expand_to_file", { input: "define(`x', `y')x\n", outputPath: m4Out }))
    check("m4 expanded file", await readFile(m4Out, "utf8"), "y")
    check("m4 evaluate", await callTool(client, "evaluate", { expression: "2+3" }), "5")
    check("m4 regex_replace", await callTool(client, "regex_replace", { input: "abc", pattern: "b", replacement: "X" }), "aXc")
    check(
      "m4 change_quotes",
      await callTool(client, "change_quotes", {
        open: "[",
        close: "]",
        input: "define([x], [y])x\n",
      }),
      "y",
    )
    check("m4 macro_exists", await callTool(client, "macro_exists", { name: "define" }), "defined")
    client.child.kill()
  }

  {
    const { client, tools } = await open(join(ROOT, "sed-mcp"))
    check("sed has 20 tools", String(tools.length), "20")
    check("sed insert_line", await callTool(client, "insert_line", { input: "a\nb\n", line: 2, text: "X" }), "a\nX\nb")
    check("sed append_line", await callTool(client, "append_line", { input: "a\nb\n", line: 1, text: "X" }), "a\nX\nb")
    check(
      "sed translate_chars",
      await callTool(client, "translate_chars", { input: "abc\n", source: "abc", target: "xyz" }),
      "xyz",
    )
    check("sed number_lines", await callTool(client, "number_lines", { input: "a\nb\n" }), "1\n2")
    check(
      "sed normalize_whitespace",
      await callTool(client, "normalize_whitespace", { input: "  a   b  \n" }),
      "a b",
    )
    check(
      "sed remove_comments",
      await callTool(client, "remove_comments", { input: "# x\na\n  ; b\n", prefix: "#" }),
      "a\n  ; b",
    )
    check("sed join_lines", await callTool(client, "join_lines", { input: "a\nb\nc\n" }), "a b c")
    check("sed delete_range", await callTool(client, "delete_range", { input: "a\nb\nc\n", start: 2, end: 3 }), "a")
    client.child.kill()
  }
} finally {
  await rm(temp, { recursive: true, force: true })
}

const failed = checks.filter((item) => !item.ok)
console.log(`\n${checks.length - failed.length}/${checks.length} checks passed`)
if (failed.length) {
  for (const item of failed) console.log(`BAD ${item.name}: ${item.actual}`)
  process.exit(1)
}

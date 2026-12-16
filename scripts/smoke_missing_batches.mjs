import { spawn } from "node:child_process"
import { mkdtemp, rm, writeFile } from "node:fs/promises"
import { tmpdir } from "node:os"
import { dirname, join, resolve } from "node:path"
import { fileURLToPath } from "node:url"
import {
  batch63, batch64, batch65, batch66, batch67,
  batch68, batch69, batch70, batch71, batch72,
} from "./language-batches63-72.mjs"

const HERE = dirname(fileURLToPath(import.meta.url))
const ROOT = resolve(HERE, "..", "vendor", "awesome-servers", "mcp", "servers")
const sets = { 63: batch63, 64: batch64, 65: batch65, 66: batch66, 67: batch67, 68: batch68, 69: batch69, 70: batch70, 71: batch71, 72: batch72 }
const batch = sets[process.argv[2] ?? "63"]
if (!batch) throw new Error(`unknown batch ${process.argv[2]}`)

let passed = 0
let failed = 0
function check(name, ok, detail = "") {
  if (ok) {
    passed += 1
    console.log(`ok   ${name}`)
  } else {
    failed += 1
    console.log(`FAIL ${name}${detail ? ` -> ${detail.slice(0, 300)}` : ""}`)
  }
}

function connect(dir) {
  const child = spawn(process.execPath, ["dist/index.js"], { cwd: dir, stdio: ["pipe", "pipe", "pipe"] })
  let buffer = ""
  let stderr = ""
  const waiters = new Map()
  let nextId = 10
  child.stderr.on("data", (chunk) => { stderr += chunk.toString() })
  child.stdout.on("data", (chunk) => {
    buffer += chunk.toString()
    let index
    while ((index = buffer.indexOf("\n")) >= 0) {
      const line = buffer.slice(0, index).trim()
      buffer = buffer.slice(index + 1)
      if (!line) continue
      let message
      try { message = JSON.parse(line) } catch { continue }
      const waiter = waiters.get(message.id)
      if (waiter) { waiters.delete(message.id); waiter(message) }
    }
  })
  const call = (method, params, timeoutMs = 30000) => new Promise((resolvePromise, reject) => {
    const id = nextId++
    const timer = setTimeout(() => { waiters.delete(id); reject(new Error(`${method} timed out; ${stderr.slice(-300)}`)) }, timeoutMs)
    waiters.set(id, (message) => { clearTimeout(timer); resolvePromise(message) })
    child.stdin.write(JSON.stringify({ jsonrpc: "2.0", id, method, params }) + "\n")
  })
  return { child, call }
}

async function open(dir) {
  const client = connect(dir)
  const init = await client.call("initialize", { protocolVersion: "2024-11-05", capabilities: {}, clientInfo: { name: "missing-smoke", version: "1" } })
  if (init.error) throw new Error(`initialize: ${init.error.message}`)
  client.child.stdin.write(JSON.stringify({ jsonrpc: "2.0", method: "notifications/initialized" }) + "\n")
  const listed = await client.call("tools/list", {})
  return { client, tools: (listed.result?.tools ?? []).map((tool) => tool.name) }
}

async function tool(client, name, args) {
  const response = await client.call("tools/call", { name, arguments: args })
  if (response.error) throw new Error(`${name}: ${response.error.message}`)
  return {
    text: (response.result?.content ?? []).map((part) => part.text ?? "").join("\n"),
    isError: Boolean(response.result?.isError),
  }
}
async function ok(client, name, args) {
  const result = await tool(client, name, args)
  if (result.isError) throw new Error(`${name}: ${result.text}`)
  return result.text
}
async function err(client, name, args) {
  const result = await tool(client, name, args)
  if (!result.isError) throw new Error(`${name}: expected error, got ${result.text}`)
  return result.text
}

const temp = await mkdtemp(join(tmpdir(), "missing-batch-"))
for (const config of batch) {
  const dir = join(ROOT, `${config.slug}-mcp`)
  const work = await mkdtemp(join(temp, `${config.slug}-`))
  const samplePath = join(work, config.extensions[0] ? `sample${config.extensions[0]}` : config.markers[0])
  const sample = config.testSample.syntax
  console.log(`\n== ${config.displayName} ==`)
  const { client, tools } = await open(dir)
  try {
    check(`${config.slug}: 20 tools`, tools.length === 20, String(tools.length))
    const ref = await ok(client, "language_reference", {})
    check(`${config.slug}: reference`, ref.includes(config.displayName), ref)
    const status = await ok(client, "toolchain_status", {})
    check(`${config.slug}: toolchain_status`, status.length > 0, status)
    const syntax = await ok(client, "syntax_check", { content: sample })
    check(`${config.slug}: syntax_check`, syntax.includes("Syntax OK"), syntax)
    const symbols = await ok(client, "extract_symbols", { content: sample })
    check(`${config.slug}: symbol ${config.testSample.symbol}`, symbols.includes(config.testSample.symbol), symbols)
    const imports = await ok(client, "list_imports", { content: sample })
    check(`${config.slug}: list_imports`, imports.length > 0, imports)
    const todos = await ok(client, "list_todos", { content: `${config.comment} TODO fix this\n${sample}` })
    check(`${config.slug}: list_todos`, todos.includes("TODO"), todos)
    const formatted = await ok(client, "format_source", { content: "x  \r\n" })
    check(`${config.slug}: format_source`, formatted === "x\n", JSON.stringify(formatted))
    const lint = await ok(client, "lint_source", { content: `${sample.trimEnd()}  \n` })
    check(`${config.slug}: lint_source`, lint.includes("trailing whitespace"), lint)
    const commented = await ok(client, "comment_lines", { content: sample, startLine: 1, endLine: 1 })
    check(`${config.slug}: comment_lines`, commented.startsWith(`${config.comment} `), commented.slice(0, 100))
    const uncommented = await ok(client, "uncomment_lines", { content: commented, startLine: 1, endLine: 1 })
    check(`${config.slug}: uncomment_lines`, uncommented === sample, uncommented.slice(0, 100))
    const wrote = await ok(client, "write_source", { path: samplePath, content: sample })
    check(`${config.slug}: write_source`, wrote.includes("Wrote"), wrote)
    const read = await ok(client, "read_source", { path: samplePath })
    check(`${config.slug}: read_source`, read.includes(config.testSample.symbol), read.slice(0, 100))
    const detected = await ok(client, "detect_project", { path: work })
    const project = JSON.parse(detected)
    check(`${config.slug}: detect_project`, project.files >= 1, detected)
    const refs = await ok(client, "find_references", { path: samplePath, symbol: config.testSample.symbol })
    check(`${config.slug}: find_references`, !refs.startsWith("No references") && refs.includes("reference"), refs)
    const dry = await ok(client, "rename_symbol", { path: samplePath, oldName: config.testSample.symbol, newName: "renamedSymbol", dryRun: true })
    check(`${config.slug}: rename dry run`, dry.includes("Dry run"), dry)
    const scaffold = join(work, "scaffold")
    const made = await ok(client, "scaffold_project", { path: scaffold, projectName: `smoke-${config.slug}` })
    check(`${config.slug}: scaffold_project`, made.includes("Created"), made)
    const noRunner = await err(client, "run_source", { path: samplePath })
    check(`${config.slug}: run_source no runner`, noRunner.includes("No runner is configured"), noRunner)
    const noBuild = await err(client, "build_project", { cwd: work })
    check(`${config.slug}: no build step`, noBuild.includes("No build step"), noBuild)
    const noTests = await err(client, "run_tests", { cwd: work })
    check(`${config.slug}: no test command`, noTests.includes("No test command"), noTests)
  } catch (error) {
    check(`${config.slug}: smoke failure`, false, error instanceof Error ? error.message : String(error))
  } finally {
    client.child.kill()
  }
}
await rm(temp, { recursive: true, force: true })
console.log(`\n${passed} passed, ${failed} failed`)
if (failed > 0) process.exit(1)

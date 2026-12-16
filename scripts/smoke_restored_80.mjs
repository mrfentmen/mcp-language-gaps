import { spawn } from "node:child_process"
import { readFile } from "node:fs/promises"
import { resolve } from "node:path"

const ROOT = resolve("vendor/awesome-servers")
const listPath = process.argv[2]
if (!listPath) {
  console.error("usage: node scripts/smoke_restored_80.mjs <dir-list>")
  process.exit(2)
}

const expected = [
  "detect_project", "read_source", "write_source", "syntax_check", "format_source",
  "lint_source", "extract_symbols", "list_imports", "list_todos", "find_references",
  "rename_symbol", "insert_snippet", "comment_lines", "uncomment_lines", "scaffold_project",
  "run_source", "run_tests", "build_project", "toolchain_status", "language_reference",
]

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
  const call = (method, params, timeoutMs = 30000) =>
    new Promise((resolvePromise, reject) => {
      const id = nextId++
      const timer = setTimeout(() => {
        waiters.delete(id)
        reject(new Error(`${method} timed out; ${stderr.slice(-300)}`))
      }, timeoutMs)
      waiters.set(id, (message) => { clearTimeout(timer); resolvePromise(message) })
      child.stdin.write(JSON.stringify({ jsonrpc: "2.0", id, method, params }) + "\n")
    })
  return { child, call }
}

async function open(dir) {
  const client = connect(dir)
  const init = await client.call("initialize", {
    protocolVersion: "2024-11-05",
    capabilities: {},
    clientInfo: { name: "restored-80-smoke", version: "1" },
  })
  if (init.error) throw new Error(`initialize failed: ${init.error.message}`)
  client.child.stdin.write(JSON.stringify({ jsonrpc: "2.0", method: "notifications/initialized" }) + "\n")
  const listed = await client.call("tools/list", {})
  return { client, tools: (listed.result?.tools ?? []).map((tool) => tool.name) }
}

async function callTool(client, name, args) {
  const response = await client.call("tools/call", { name, arguments: args }, 60000)
  if (response.error) throw new Error(`${name}: ${response.error.message}`)
  const text = (response.result?.content ?? []).map((part) => part.text ?? "").join("\n")
  if (response.result?.isError) throw new Error(`${name}: ${text}`)
  return text
}

const dirs = (await readFile(listPath, "utf8")).trim().split("\n").filter(Boolean)
let passed = 0
let failed = 0
const failures = []
function check(server, name, ok, detail = "") {
  if (ok) { passed += 1; return }
  failed += 1
  failures.push(`${server}: ${name}${detail ? ` -> ${detail.slice(0, 200)}` : ""}`)
}

for (const dir of dirs) {
  const abs = resolve(ROOT, dir)
  const server = dir.split("/").pop()
  let client
  try {
    const opened = await open(abs)
    client = opened.client
    const tools = opened.tools
    check(server, "20 tools", tools.length === 20, String(tools.length))
    for (const name of expected) check(server, `tool ${name}`, tools.includes(name))
    check(server, "toolchain_status", (await callTool(client, "toolchain_status", {})).length > 0)
    check(server, "language_reference", (await callTool(client, "language_reference", {})).length > 20)
    check(server, "detect_project", (await callTool(client, "detect_project", {})).includes("language"))
  } catch (error) {
    check(server, "server error", false, error.message)
  } finally {
    if (client) client.child.kill()
  }
}

console.log(`restored80 passed=${passed} failed=${failed}`)
for (const item of failures) console.log(`FAIL ${item}`)
if (failed) process.exit(1)

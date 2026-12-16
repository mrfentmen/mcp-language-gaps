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
  return { child, send, call, stderr: () => stderr }
}

async function open(dir) {
  const client = connect(dir)
  const init = await client.call("initialize", {
    protocolVersion: "2024-11-05",
    capabilities: {},
    clientInfo: { name: "smoke", version: "1" },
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

const temp = await mkdtemp(join(tmpdir(), "lang-mcp-smoke-"))
try {
  {
    const { client, tools } = await open(join(ROOT, "applescript-mcp"))
    check("applescript tools", String(tools.length), "20")
    check("applescript run_script", await callTool(client, "run_script", { script: "return 2 + 3" }), "5")
    check("applescript check_syntax", await callTool(client, "check_syntax", { script: "return 1" }), "syntax OK")
    check("applescript system_info", await callTool(client, "system_info", {}))
    client.child.kill()
  }

  {
    const { client, tools } = await open(join(ROOT, "awk-mcp"))
    check("awk tools", String(tools.length), "20")
    check(
      "awk run_program",
      await callTool(client, "run_program", { program: "{print $1}", input: "a b\nc d\n" }),
      "a\nc",
    )
    check(
      "awk extract_columns",
      await callTool(client, "extract_columns", {
        input: "a,b,c\n",
        columns: [1, 3],
        fieldSeparator: ",",
        outputSeparator: "|",
      }),
      "a|c",
    )
    check(
      "awk sum_column",
      await callTool(client, "sum_column", { input: "1\n2\n3\n", column: 1 }),
      "6.000000",
    )
    check("awk check_program", await callTool(client, "check_program", { program: "{print $1}" }), "syntax OK")
    const left = join(temp, "left.txt")
    const right = join(temp, "right.txt")
    await writeFile(left, "1,a\n2,b\n")
    await writeFile(right, "1,x\n3,z\n")
    check(
      "awk join_files",
      await callTool(client, "join_files", {
        left,
        right,
        leftKey: 1,
        rightKey: 1,
        fieldSeparator: ",",
      }),
      "1,a 1,x",
    )
    check("awk print_version", await callTool(client, "print_version", {}))
    client.child.kill()
  }

  {
    const dir = join(temp, "make")
    await writeFile(
      join(temp, "Makefile"),
      "all: hello\n\nhello:\n\t@echo hello\n\nsum:\n\t@expr 2 + 3\n",
    )
    const { client, tools } = await open(join(ROOT, "makefile-mcp"))
    check("make tools", String(tools.length), "20")
    check("make list_targets", await callTool(client, "list_targets", { cwd: temp }), "hello")
    check("make show_target_recipe", await callTool(client, "show_target_recipe", { target: "hello", cwd: temp }), "@echo hello")
    check("make dry_run", await callTool(client, "dry_run", { target: "hello", cwd: temp }), "echo hello")
    check("make run_target", await callTool(client, "run_target", { target: "hello", cwd: temp }), "hello")
    check("make check_makefile", await callTool(client, "check_makefile", { cwd: temp }), "parsed")
    check("make print_version", await callTool(client, "print_version", {}))
    client.child.kill()
  }

  {
    const { client, tools } = await open(join(ROOT, "m4-mcp"))
    check("m4 tools", String(tools.length), "20")
    check("m4 expand", await callTool(client, "expand", { input: "define(`foo', `bar')foo\n" }), "bar")
    check("m4 define", await callTool(client, "define", { name: "NAME", value: "Bond", input: "NAME\n" }), "Bond")
    check("m4 check_syntax", await callTool(client, "check_syntax", { input: "define(`x', `y')x\n" }), "OK")
    check("m4 dump_macro", await callTool(client, "dump_macro", { name: "define" }))
    check("m4 print_version", await callTool(client, "print_version", {}))
    client.child.kill()
  }

  {
    const input = join(temp, "input.txt")
    const output = join(temp, "output.txt")
    await writeFile(input, "a\nb\n")
    const { client, tools } = await open(join(ROOT, "sed-mcp"))
    check("sed tools", String(tools.length), "20")
    check(
      "sed substitute",
      await callTool(client, "substitute", {
        input: "hello world\n",
        pattern: "world",
        replacement: "Bond",
      }),
      "hello Bond",
    )
    check(
      "sed extract_range",
      await callTool(client, "extract_range", { input: "a\nb\nc\n", start: 2, end: 3 }),
      "b\nc",
    )
    check(
      "sed count_matches",
      await callTool(client, "count_matches", { input: "a\nb\na\n", pattern: "a" }),
      "2",
    )
    check(
      "sed transform_file",
      await callTool(client, "transform_file", {
        path: input,
        outputPath: output,
        script: "s/b/B/",
      }),
      output,
    )
    check("sed output file", await readFile(output, "utf8"), "a\nB\n")
    check("sed print_version", await callTool(client, "print_version", {}))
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

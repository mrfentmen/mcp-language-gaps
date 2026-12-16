import { spawn, spawnSync } from "node:child_process"
import { mkdtemp, readFile, readdir, rm, writeFile } from "node:fs/promises"
import { tmpdir } from "node:os"
import { dirname, join, resolve } from "node:path"
import { batch1 } from "./language-batch1.mjs"
import { batch2 } from "./language-batch2.mjs"
import { batch3 } from "./language-batch3.mjs"
import { batch4 } from "./language-batch4.mjs"
import { batch5 } from "./language-batch5.mjs"
import { batch6 } from "./language-batch6.mjs"
import { batch7 } from "./language-batch7.mjs"
import { batch8 } from "./language-batch8.mjs"
import { batch9 } from "./language-batch9.mjs"
import { batch10 } from "./language-batch10.mjs"
import { batch11 } from "./language-batch11.mjs"
import { batch12 } from "./language-batch12.mjs"
import { batch13 } from "./language-batch13.mjs"
import { batch14 } from "./language-batch14.mjs"
import { batch15 } from "./language-batch15.mjs"
import { batch16 } from "./language-batch16.mjs"
import { batch17 } from "./language-batch17.mjs"
import { batch18 } from "./language-batch18.mjs"
import { batch19 } from "./language-batch19.mjs"
import { batch20 } from "./language-batch20.mjs"
import { batch21 } from "./language-batch21.mjs"
import { batch22 } from "./language-batch22.mjs"
import { batch23 } from "./language-batch23.mjs"
import { batch24 } from "./language-batch24.mjs"
import { batch25 } from "./language-batch25.mjs"
import { batch26 } from "./language-batch26.mjs"
import { batch27, batch28, batch29, batch30 } from "./language-batches27-30.mjs"

const HERE = dirname(new URL(import.meta.url).pathname)
const ROOT = resolve(HERE, "..", "vendor", "awesome-servers", "mcp", "servers")
const TEMP = await mkdtemp(join(tmpdir(), "language-batch-"))
const sets = { 1: batch1, 2: batch2, 3: batch3, 4: batch4, 5: batch5, 6: batch6, 7: batch7, 8: batch8, 9: batch9, 10: batch10, 11: batch11, 12: batch12, 13: batch13, 14: batch14, 15: batch15, 16: batch16, 17: batch17, 18: batch18, 19: batch19, 20: batch20, 21: batch21, 22: batch22, 23: batch23, 24: batch24, 25: batch25, 26: batch26, 27: batch27, 28: batch28, 29: batch29, 30: batch30 }
const languages = sets[process.argv[2] ?? "1"]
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

function hasCommand(command) {
  return spawnSync("which", [command], { encoding: "utf8" }).status === 0
}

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

  const call = (method, params, timeoutMs = 120000) =>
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
      child.stdin.write(JSON.stringify({ jsonrpc: "2.0", id, method, params }) + "\n")
    })

  return { child, call }
}

async function open(dir) {
  const client = connect(dir)
  const init = await client.call("initialize", {
    protocolVersion: "2024-11-05",
    capabilities: {},
    clientInfo: { name: "batch1-smoke", version: "1" },
  })
  if (init.error) throw new Error(`initialize failed: ${init.error.message}`)
  client.child.stdin.write(
    JSON.stringify({ jsonrpc: "2.0", method: "notifications/initialized" }) + "\n",
  )
  const listed = await client.call("tools/list", {})
  return { client, tools: (listed.result?.tools ?? []).map((tool) => tool.name) }
}

async function callTool(client, name, args) {
  const response = await client.call("tools/call", { name, arguments: args })
  if (response.error) throw new Error(`${name}: ${response.error.message}`)
  const text = (response.result?.content ?? []).map((part) => part.text ?? "").join("\n")
  return { text, isError: Boolean(response.result?.isError) }
}

async function callOk(client, name, args) {
  const result = await callTool(client, name, args)
  if (result.isError) throw new Error(`${name}: ${result.text}`)
  return result.text
}

async function callError(client, name, args) {
  const result = await callTool(client, name, args)
  if (!result.isError) throw new Error(`${name}: expected an error, got ${result.text}`)
  return result.text
}

for (const language of languages) {
  const dir = join(ROOT, `${language.slug}-mcp`)
  const work = await mkdtemp(join(TEMP, `${language.slug}-`))
  const samplePath = join(
    work,
    language.extensions[0] ? `sample${language.extensions[0]}` : language.markers[0],
  )
  const sample = language.testSample.syntax
  const runnable = language.testSample.content
  const snippetKey = Object.keys(language.snippets)[0]
  console.log(`\n== ${language.displayName} ==`)
  const { client, tools } = await open(dir)
  try {
    check(`${language.slug}: 20 tools`, tools.length === 20, String(tools.length))

    const reference = await callOk(client, "language_reference", {})
    check(`${language.slug}: language_reference`, reference.includes(language.displayName), reference)

    const status = await callOk(client, "toolchain_status", {})
    check(`${language.slug}: toolchain_status`, status.length > 0, status)

    const syntax = await callOk(client, "syntax_check", { content: sample })
    check(`${language.slug}: syntax_check`, syntax.includes("Syntax OK"), syntax)

    const symbols = await callOk(client, "extract_symbols", { content: sample })
    check(`${language.slug}: extract_symbols`, symbols.includes(language.testSample.symbol), symbols)

    const imports = await callOk(client, "list_imports", { content: sample })
    check(`${language.slug}: list_imports`, imports.length > 0, imports)

    const todos = await callOk(client, "list_todos", {
      content: `${language.comment} TODO fix this\n${sample}`,
    })
    check(`${language.slug}: list_todos`, todos.includes("TODO"), todos)

    const formatted = await callOk(client, "format_source", { content: "x  \r\n" })
    check(`${language.slug}: format_source`, formatted === "x\n", JSON.stringify(formatted))

    const lint = await callOk(client, "lint_source", { content: `${sample.trimEnd()}  \n` })
    check(`${language.slug}: lint_source`, lint.includes("trailing whitespace"), lint)

    const commented = await callOk(client, "comment_lines", {
      content: sample,
      startLine: 1,
      endLine: 1,
    })
    check(
      `${language.slug}: comment_lines`,
      commented.startsWith(`${language.comment} `),
      commented.slice(0, 100),
    )

    const uncommented = await callOk(client, "uncomment_lines", {
      content: commented,
      startLine: 1,
      endLine: 1,
    })
    check(`${language.slug}: uncomment_lines`, uncommented === sample, uncommented.slice(0, 100))

    const wrote = await callOk(client, "write_source", {
      path: samplePath,
      content: runnable,
    })
    check(`${language.slug}: write_source`, wrote.includes("Wrote"), wrote)

    const read = await callOk(client, "read_source", { path: samplePath })
    check(`${language.slug}: read_source`, read.includes(language.testSample.symbol), read.slice(0, 100))

    const runner = language.runner?.[0]?.command
    if (runner && hasCommand(runner)) {
      const output = await callOk(client, "run_source", { path: samplePath })
      check(`${language.slug}: run_source`, output.length > 0, output)
    } else {
      const missing = await callError(client, "run_source", { path: samplePath })
      check(
        `${language.slug}: run_source missing toolchain`,
        missing.includes("not installed") ||
          missing.includes("could not start") ||
          missing.includes("No runner is configured"),
        missing,
      )
    }

    const build = language.build
    if (build) {
      const output = await callTool(client, "build_project", { cwd: work })
      if (language.slug === "objective-c") {
        check(`${language.slug}: build_project`, !output.isError, output.text)
      } else {
        check(
          `${language.slug}: build_project error path`,
          output.isError && output.text.length > 0,
          output.text,
        )
      }
    } else {
      const noBuild = await callError(client, "build_project", { cwd: work })
      check(`${language.slug}: no build step`, noBuild.includes("No build step"), noBuild)
    }

    const detected = await callOk(client, "detect_project", { path: work })
    const project = JSON.parse(detected)
    check(`${language.slug}: detect_project`, project.files >= 1, detected)

    const refs = await callOk(client, "find_references", {
      path: samplePath,
      symbol: language.testSample.symbol,
    })
    check(`${language.slug}: find_references`, refs.includes("reference"), refs)

    const dry = await callOk(client, "rename_symbol", {
      path: samplePath,
      oldName: language.testSample.symbol,
      newName: "renamedSymbol",
      dryRun: true,
    })
    check(`${language.slug}: rename dry run`, dry.includes("Dry run"), dry)

    const renamed = await callOk(client, "rename_symbol", {
      path: samplePath,
      oldName: language.testSample.symbol,
      newName: "renamedSymbol",
      dryRun: false,
    })
    check(`${language.slug}: rename_symbol`, renamed.includes("Renamed"), renamed)

    const inserted = await callOk(client, "insert_snippet", {
      path: samplePath,
      snippet: snippetKey,
      line: 1,
      dryRun: false,
    })
    check(`${language.slug}: insert_snippet`, inserted.includes("Inserted"), inserted)

    const scaffold = join(work, "scaffold")
    const made = await callOk(client, "scaffold_project", {
      path: scaffold,
      projectName: `smoke-${language.slug}`,
    })
    check(`${language.slug}: scaffold_project`, made.includes("Created"), made)
    const scaffoldEntries = await readdir(scaffold)
    check(`${language.slug}: scaffold files`, scaffoldEntries.length > 0, scaffoldEntries.join(","))

    const testRunner = language.test?.[0]?.command
    if (
      testRunner &&
      hasCommand(testRunner) &&
      ["tcl", "vim-script", "objective-c", "tcsh", "shell", "sql", "perl", "lua", "swift"].includes(language.slug)
    ) {
      const output = await callOk(client, "run_tests", { cwd: scaffold })
      check(`${language.slug}: run_tests`, output.length > 0, output)
    } else if (language.test) {
      const output = await callTool(client, "run_tests", { cwd: scaffold })
      check(
        `${language.slug}: run_tests error path`,
        output.isError && output.text.length > 0,
        output.text,
      )
    } else {
      const noTests = await callError(client, "run_tests", { cwd: work })
      check(`${language.slug}: no test command`, noTests.includes("No test command"), noTests)
    }

    check(`${language.slug}: source file still readable`, (await readFile(samplePath, "utf8")).length > 0)
  } catch (error) {
    check(`${language.slug}: smoke failure`, false, error instanceof Error ? error.message : String(error))
  } finally {
    client.child.kill()
  }
}

await rm(TEMP, { recursive: true, force: true })
console.log(`\n${passed} passed, ${failed} failed`)
if (failed > 0) process.exit(1)

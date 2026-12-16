import { mkdir, readFile, writeFile } from "node:fs/promises"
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
import { batch31, batch32, batch33, batch34, batch35, batch36, batch37, batch38, batch39, batch40 } from "./language-batches31-40.mjs"
import { batch41, batch42, batch43, batch44, batch45, batch46, batch47, batch48, batch49, batch50, batch51, batch52, batch53, batch54, batch55, batch56, batch57, batch58, batch59, batch60, batch61, batch62 } from "./language-batches41-62.mjs"
import { batch63, batch64, batch65, batch66, batch67, batch68, batch69, batch70, batch71, batch72 } from "./language-batches63-72.mjs"

const HERE = dirname(new URL(import.meta.url).pathname)
const TEMPLATE = join(HERE, "language-template")
const SERVERS = resolve(HERE, "..", "vendor", "awesome-servers", "mcp", "servers")

const COPY = [
  "src/types.ts",
  "src/run.ts",
  "src/index.ts",
  "src/server.ts",
  "src/core.ts",
  "tests/tools.test.mjs",
]

const TOOL_DOCS = [
  ["detect_project", "Find language files, project markers and layout in a directory."],
  ["read_source", "Read a source file or a line range."],
  ["write_source", "Write a source file, with overwrite protection."],
  ["syntax_check", "Check brackets, strings and comments; run the parser when configured."],
  ["format_source", "Trim whitespace, normalize line endings and add a final newline."],
  ["lint_source", "Find trailing whitespace, tabs, long lines and unbalanced structure."],
  ["extract_symbols", "List functions, classes, types and other definitions."],
  ["list_imports", "List imports, includes and dependencies."],
  ["list_todos", "Find TODO, FIXME, HACK and XXX comments."],
  ["find_references", "Find every mention of a symbol in one file."],
  ["rename_symbol", "Rename a symbol in one file, with a dry-run default."],
  ["insert_snippet", "Insert a language-specific starter snippet."],
  ["comment_lines", "Comment a line range using the language marker."],
  ["uncomment_lines", "Remove the comment marker from a line range."],
  ["scaffold_project", "Create a small runnable starter project."],
  ["run_source", "Run a file with the installed interpreter or compiler."],
  ["run_tests", "Run the configured test command."],
  ["build_project", "Build a project with the configured compiler command."],
  ["toolchain_status", "Show which local compilers and tools are installed."],
  ["language_reference", "Return a compact syntax and toolchain reference."],
]

function description(language) {
  return `${language.displayName} MCP: 20 real tools to read, check, lint, scaffold, build and run ${language.displayName} code.`
}

function readme(language) {
  const runner = language.runner?.[0]?.command ?? "the language toolchain"
  const rows = TOOL_DOCS.map(([name, text]) => `| \`${name}\` | ${text} |`).join("\n")
  return `# ${language.displayName} MCP

${language.displayName} had no dedicated MCP in the checked catalogs. This server gives agents 20 real tools instead of a stub.

Requires \`${runner}\` for execution. The source, lint, symbol and scaffold tools work without it.

## Install

\`\`\`bash
npx -y ${language.packageName}
\`\`\`

Or in an MCP client:

\`\`\`json
{
  "mcpServers": {
    "${language.slug}-mcp": {
      "command": "npx",
      "args": ["-y", "${language.packageName}"]
    }
  }
}
\`\`\`

## Tools

| Tool | What it does |
|---|---|
${rows}

## Safety

This server reads and writes local source files and runs local compiler commands. Treat project files and commands as trusted input.

## Run locally

\`\`\`bash
npm install
npm run build
node dist/index.js
\`\`\`
`
}

function packageJson(language) {
  return {
    name: language.packageName,
    version: language.version,
    description: description(language),
    type: "module",
    mcpName: `io.github.mrfentmen/${language.slug}-mcp`,
    repository: {
      type: "git",
      url: "git+https://github.com/mrfentmen/awesome-servers.git",
    },
    bin: { [`${language.slug}-mcp`]: "./dist/index.js" },
    main: "./dist/index.js",
    files: ["dist", "server.json", "README.md"],
    scripts: {
      build: "tsc -p tsconfig.json",
      start: "node dist/index.js",
      test: "npm run build && node --test tests/tools.test.mjs",
    },
    keywords: ["mcp", "model-context-protocol", language.slug, "language", "toolchain"],
    license: "MIT",
    dependencies: {
      "@modelcontextprotocol/sdk": "^1.0.4",
      zod: "^3.23.8",
    },
    devDependencies: {
      "@types/node": "^22.0.0",
      typescript: "^5.6.0",
    },
    engines: { node: ">=20" },
  }
}

function serverJson(language) {
  return {
    $schema: "https://static.modelcontextprotocol.io/schemas/2025-12-11/server.schema.json",
    name: `io.github.mrfentmen/${language.slug}-mcp`,
    description: `${language.displayName} MCP: read, check, lint, scaffold and run code.`,
    repository: {
      url: "https://github.com/mrfentmen/awesome-servers",
      source: "github",
    },
    version: language.version,
    packages: [
      {
        registryType: "npm",
        identifier: language.packageName,
        version: language.version,
        transport: { type: "stdio" },
      },
    ],
  }
}

const tsconfig = {
  compilerOptions: {
    target: "ES2022",
    module: "Node16",
    moduleResolution: "Node16",
    outDir: "dist",
    rootDir: "src",
    strict: true,
    esModuleInterop: true,
    skipLibCheck: true,
    declaration: true,
    sourceMap: false,
  },
  include: ["src"],
}

const BATCHES = [batch1, batch2, batch3, batch4, batch5, batch6, batch7, batch8, batch9, batch10, batch11, batch12, batch13, batch14, batch15, batch16, batch17, batch18, batch19, batch20, batch21, batch22, batch23, batch24, batch25, batch26, batch27, batch28, batch29, batch30, batch31, batch32, batch33, batch34, batch35, batch36, batch37, batch38, batch39, batch40, batch41, batch42, batch43, batch44, batch45, batch46, batch47, batch48, batch49, batch50, batch51, batch52, batch53, batch54, batch55, batch56, batch57, batch58, batch59, batch60, batch61, batch62, batch63, batch64, batch65, batch66, batch67, batch68, batch69, batch70, batch71, batch72]
const onlyBatch = process.env.ONLY_BATCH ? Number(process.env.ONLY_BATCH) : null
const selected = onlyBatch ? BATCHES[onlyBatch - 1] : BATCHES.flat()
if (!selected) throw new Error(`unknown ONLY_BATCH: ${process.env.ONLY_BATCH}`)

for (const language of selected) {
  const target = join(SERVERS, `${language.slug}-mcp`)
  await mkdir(join(target, "src"), { recursive: true })
  await mkdir(join(target, "tests"), { recursive: true })

  for (const relative of COPY) {
    const source = await readFile(join(TEMPLATE, relative), "utf8")
    await writeFile(join(target, relative), source, "utf8")
  }

  const runtime = { ...language }
  delete runtime.testSample
  delete runtime.packageName
  const configText = `import type { LanguageConfig } from "./types.js"\n\nexport const config: LanguageConfig = ${JSON.stringify(runtime, null, 2)}\n`
  await writeFile(join(target, "src", "config.ts"), configText, "utf8")
  await writeFile(join(target, "package.json"), JSON.stringify(packageJson(language), null, 2) + "\n", "utf8")
  await writeFile(join(target, "server.json"), JSON.stringify(serverJson(language), null, 2) + "\n", "utf8")
  await writeFile(join(target, "tsconfig.json"), JSON.stringify(tsconfig, null, 2) + "\n", "utf8")
  await writeFile(join(target, "README.md"), readme(language), "utf8")
  console.log(`generated ${language.slug}-mcp`)
}

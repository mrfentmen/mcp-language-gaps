import { mkdir, readFile, writeFile } from "node:fs/promises"
import { dirname, join, resolve } from "node:path"
import { formats as batch1 } from "./formats-batch1.mjs"
import { formats as batch2 } from "./formats-batch2.mjs"
import { formats as batch3 } from "./formats-batch3.mjs"
import { formats as batch4 } from "./formats-batch4.mjs"
import { formats as batch5 } from "./formats-batch5.mjs"
import { formats as batch6 } from "./formats-batch6.mjs"
import { formats as batch7 } from "./formats-batch7.mjs"
import { formats as batch8 } from "./formats-batch8.mjs"
import { formats as batch9 } from "./formats-batch9.mjs"
import { formats as batch10 } from "./formats-batch10.mjs"
import { formats as batch11 } from "./formats-batch11.mjs"
import { formats as batch12 } from "./formats-batch12.mjs"
import { formats as batch13 } from "./formats-batch13.mjs"
import { formats as batch14 } from "./formats-batch14.mjs"
import { formats as batch15 } from "./formats-batch15.mjs"

const HERE = dirname(new URL(import.meta.url).pathname)
const TEMPLATE = join(HERE, "format-template")
const PARSERS = join(HERE, "format-parsers")
const SERVERS = resolve(HERE, "..", "vendor", "awesome-servers", "mcp", "servers")

const COPY = ["src/types.ts", "src/run.ts", "src/core.ts", "src/server.ts", "src/index.ts", "tests/tools.test.mjs"]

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

function packageJson(format) {
  return {
    name: format.packageName,
    version: format.version,
    description: format.description,
    type: "module",
    mcpName: `io.github.mrfentmen/${format.slug}-mcp`,
    repository: { type: "git", url: "git+https://github.com/mrfentmen/awesome-servers.git" },
    bin: { [`${format.slug}-mcp`]: "./dist/index.js" },
    main: "./dist/index.js",
    files: ["dist", "server.json", "README.md"],
    scripts: {
      build: "tsc -p tsconfig.json",
      start: "node dist/index.js",
      test: "npm run build && node --test tests/tools.test.mjs",
    },
    keywords: ["mcp", "model-context-protocol", ...format.keywords],
    license: "MIT",
    dependencies: { "@modelcontextprotocol/sdk": "^1.0.4", zod: "^3.23.8" },
    devDependencies: { "@types/node": "^22.0.0", typescript: "^5.6.0" },
    engines: { node: ">=20" },
  }
}

function serverJson(format) {
  return {
    $schema: "https://static.modelcontextprotocol.io/schemas/2025-12-11/server.schema.json",
    name: `io.github.mrfentmen/${format.slug}-mcp`,
    description: format.description,
    repository: { url: "https://github.com/mrfentmen/awesome-servers", source: "github" },
    version: format.version,
    packages: [
      {
        registryType: "npm",
        identifier: format.packageName,
        version: format.version,
        transport: { type: "stdio" },
      },
    ],
  }
}

function readme(format) {
  return `# ${format.displayName} MCP

${format.description}

No network calls. Files are parsed locally and nothing leaves the machine.

## Install

\`\`\`bash
npx -y ${format.packageName}
\`\`\`

Or in an MCP client:

\`\`\`json
{
  "mcpServers": {
    "${format.slug}-mcp": {
      "command": "npx",
      "args": ["-y", "${format.packageName}"]
    }
  }
}
\`\`\`

## Tools

| Tool | What it does |
|---|---|
| \`detect_files\` | Find ${format.displayName} files in a directory tree. |
| \`read_file\` | Read a file or line range. |
| \`write_file\` | Write a file, with overwrite protection. |
| \`parse\` | Parse into records, fields and metadata. |
| \`validate\` | Check structural rules and report issues by line. |
| \`summarize\` | Record counts, kinds and document metadata. |
| \`list_records\` | List record ids and kinds. |
| \`get_record\` | Full fields for one record. |
| \`search\` | Plain text or regex search across records. |
| \`stats\` | Numeric min/max/mean per field. |
| \`format_reference\` | Compact spec reference. |
| \`sample\` | A small valid example document. |
| \`diff\` | Compare two documents. |
| \`to_json\` | Export every record as JSON. |

## Safety

This server reads and writes local files. Treat file paths as trusted input.
Invalid documents are reported, never silently repaired.

## Run locally

\`\`\`bash
npm install
npm run build
node dist/index.js
\`\`\`
`
}

const BATCHES = [batch1, batch2, batch3, batch4, batch5, batch6, batch7, batch8, batch9, batch10, batch11, batch12, batch13, batch14, batch15]
const only = process.env.BATCH ? Number(process.env.BATCH) : 0
const selected = only ? BATCHES[only - 1] : BATCHES.flat()
if (!selected) throw new Error(`unknown BATCH: ${process.env.BATCH}`)

for (const format of selected) {
  const target = join(SERVERS, `${format.slug}-mcp`)
  await mkdir(join(target, "src"), { recursive: true })
  await mkdir(join(target, "tests"), { recursive: true })

  for (const relative of COPY) {
    const source = await readFile(join(TEMPLATE, relative), "utf8")
    await writeFile(join(target, relative), source, "utf8")
  }

  const parser = await readFile(join(PARSERS, `${format.slug}.ts`), "utf8")
  await writeFile(join(target, "src", "format.ts"), parser, "utf8")

  // Copy local helper modules the parser imports, so each package is self contained.
  const copied = new Set()
  async function copyLocalDeps(file) {
    const source = await readFile(join(PARSERS, file), "utf8")
    for (const match of source.matchAll(/from\s+"\.\/([\w.-]+)\.js"/g)) {
      const dep = `${match[1]}.ts`
      if (copied.has(dep) || dep === `${format.slug}.ts` || dep === "types.ts") continue
      copied.add(dep)
      await writeFile(join(target, "src", dep), await readFile(join(PARSERS, dep), "utf8"), "utf8")
      await copyLocalDeps(dep)
    }
  }
  await copyLocalDeps(`${format.slug}.ts`)
  await writeFile(join(target, "package.json"), JSON.stringify(packageJson(format), null, 2) + "\n", "utf8")
  await writeFile(join(target, "server.json"), JSON.stringify(serverJson(format), null, 2) + "\n", "utf8")
  await writeFile(join(target, "tsconfig.json"), JSON.stringify(tsconfig, null, 2) + "\n", "utf8")
  await writeFile(join(target, "README.md"), readme(format), "utf8")
  console.log(`generated ${format.slug}-mcp`)
}

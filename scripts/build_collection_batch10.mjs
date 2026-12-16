import { execFileSync } from "node:child_process"
import { readFileSync } from "node:fs"
import { dirname, resolve } from "node:path"
import { fileURLToPath } from "node:url"
import { generateServers, servers as legacyServers } from "./build_collection_batch.mjs"
import { nextTwentyChecks } from "../data/next-20-check-configs.mjs"
import { secondTwentyChecks } from "../data/next-20-check-configs-2.mjs"
import { nextTenFullChecks } from "../data/next-10-full-check-configs.mjs"
import { nextFifteenFullChecks } from "../data/final-15-full-check-configs.mjs"

const here = dirname(fileURLToPath(import.meta.url))
const root = resolve(here, "..")
const repo = resolve(root, "vendor/awesome-servers")
const catalog = JSON.parse(readFileSync(resolve(root, "data/mcp-1200-catalog.json"), "utf8"))

const technology = [
  {
    audit: "technology-api-spec-check-mcp",
    title: "API Spec Audit",
    prefix: "api_spec",
    entity: "API contract element",
    summary: "Audit API endpoints, schemas, authentication, errors and examples before a contract ships.",
    categories: [["Endpoints", 3], ["Schemas", 2], ["Authentication", 2], ["Errors", 2], ["Examples", 1]],
    metric: ["spec_coverage", "Spec coverage", "%", 80, "higher"],
    samples: [
      ["GET /accounts", 0, 92, 4, "good", ["read", "json"]],
      ["POST /transfers", 0, 65, 6, "fair", ["write", "json"]],
      ["Account schema", 1, 86, 3, "good", ["object", "money"]],
      ["Pagination schema", 1, 58, 2, "fair", ["cursor"]],
      ["OAuth scope matrix", 2, 74, 5, "good", ["oauth", "scope"]],
      ["Error envelope", 3, 42, 3, "fair", ["problem-json"]],
      ["Rate limit example", 3, 50, 1, "good", ["429"]],
      ["Transfer request example", 4, 95, 2, "good", ["curl"]],
    ],
    budget: [
      ["Spec linting", 0, 0],
      ["Schema review", 1, 120],
      ["Auth review", 2, 80],
      ["Error examples", 3, 60],
      ["Example tests", 4, 40],
    ],
    keywords: ["api", "openapi", "contract", "schema", "developer-tools"],
  },
  {
    audit: "technology-dependency-tree-check-mcp",
    title: "Dependency Tree Audit",
    prefix: "dependency_tree",
    entity: "dependency",
    summary: "Audit runtime, development, peer and transitive dependencies for age, licence and upgrade gaps.",
    categories: [["Runtime", 4], ["Development", 3], ["Peer", 2], ["Transitive", 3]],
    metric: ["outdated_days", "Outdated days", "days", 90, "lower"],
    samples: [
      ["react", 0, 31, 0, "good", ["runtime", "ui"]],
      ["zod", 0, 12, 0, "good", ["runtime", "schema"]],
      ["vite", 1, 48, 0, "good", ["build"]],
      ["typescript", 1, 17, 0, "good", ["build"]],
      ["eslint-plugin-react", 1, 140, 0, "fair", ["lint"]],
      ["react-dom", 2, 31, 0, "good", ["peer", "ui"]],
      ["@types/node", 2, 95, 0, "fair", ["peer", "types"]],
      ["minimist", 3, 420, 12, "worn", ["transitive", "cli"]],
      ["postcss", 3, 75, 0, "good", ["transitive", "css"]],
      ["braces", 3, 260, 0, "fair", ["transitive", "glob"]],
    ],
    budget: [
      ["Runtime upgrades", 0, 200],
      ["Build tooling", 1, 100],
      ["Peer alignment", 2, 80],
      ["Licence review", 3, 50],
    ],
    keywords: ["dependencies", "packages", "supply-chain", "licence", "developer-tools"],
  },
  {
    audit: "technology-log-anomaly-check-mcp",
    title: "Log Anomaly Audit",
    prefix: "log_anomaly",
    entity: "log signal",
    summary: "Audit error, warning, latency and authentication signals for repeat anomalies and response gaps.",
    categories: [["Errors", 3], ["Warnings", 2], ["Latency", 2], ["Authentication", 2]],
    metric: ["occurrences", "Occurrences", "events", 5, "lower"],
    samples: [
      ["checkout timeout", 0, 12, 4, "fair", ["error", "checkout"]],
      ["payment gateway 502", 0, 8, 6, "worn", ["error", "payments"]],
      ["retry storm", 1, 4, 3, "fair", ["warning", "retry"]],
      ["deprecated endpoint", 1, 2, 1, "good", ["warning", "api"]],
      ["p95 checkout latency", 2, 7, 5, "fair", ["latency", "checkout"]],
      ["database pool wait", 2, 3, 4, "fair", ["latency", "database"]],
      ["failed login burst", 3, 9, 2, "worn", ["auth", "login"]],
      ["token refresh failure", 3, 2, 2, "good", ["auth", "token"]],
    ],
    budget: [
      ["Error cleanup", 0, 180],
      ["Warning review", 1, 40],
      ["Latency tracing", 2, 80],
      ["Auth audit", 3, 60],
    ],
    keywords: ["logs", "observability", "anomaly", "latency", "developer-tools"],
  },
  {
    audit: "technology-runbook-gap-check-mcp",
    title: "Runbook Gap Audit",
    prefix: "runbook_gap",
    entity: "runbook step",
    summary: "Audit detection, diagnosis, remediation, rollback and verification steps for operational gaps.",
    categories: [["Detection", 2], ["Diagnosis", 2], ["Remediation", 3], ["Rollback", 2], ["Verification", 1]],
    metric: ["gap_count", "Gap count", "gaps", 0, "lower"],
    samples: [
      ["High error rate alert", 0, 0, 1, "new", ["alert", "errors"]],
      ["Queue backlog alert", 0, 1, 1, "fair", ["alert", "queue"]],
      ["Trace lookup", 1, 0, 2, "good", ["trace", "diagnosis"]],
      ["Dependency health check", 1, 1, 1, "fair", ["dependency"]],
      ["Restart worker", 2, 0, 3, "good", ["restart", "worker"]],
      ["Scale queue consumers", 2, 2, 2, "worn", ["scale", "queue"]],
      ["Purge poison message", 2, 1, 1, "fair", ["queue", "poison"]],
      ["Rollback deployment", 3, 0, 2, "good", ["deploy", "rollback"]],
      ["Restore previous config", 3, 1, 1, "fair", ["config", "rollback"]],
      ["Verify error budget", 4, 0, 1, "good", ["slo"]],
    ],
    budget: [
      ["Alert coverage", 0, 0],
      ["Diagnosis tools", 1, 120],
      ["Remediation scripts", 2, 180],
      ["Rollback rehearsal", 3, 100],
      ["Verification checklist", 4, 0],
    ],
    keywords: ["runbook", "incident", "operations", "rollback", "sre"],
  },
  {
    audit: "technology-architecture-decision-check-mcp",
    title: "Architecture Decision Audit",
    prefix: "architecture_decision",
    entity: "architecture decision",
    summary: "Audit ADR context, decisions, consequences, alternatives and status for open questions and stale records.",
    categories: [["Context", 2], ["Decision", 2], ["Consequences", 2], ["Alternatives", 2], ["Status", 1]],
    metric: ["open_questions", "Open questions", "questions", 0, "lower"],
    samples: [
      ["Payments service boundary", 0, 0, 4, "good", ["context", "payments"]],
      ["Event bus ownership", 0, 2, 3, "fair", ["context", "events"]],
      ["Adopt PostgreSQL", 1, 0, 0, "good", ["decision", "database"]],
      ["Use async jobs", 1, 1, 2, "fair", ["decision", "jobs"]],
      ["PostgreSQL operating cost", 2, 0, 2, "good", ["consequence", "database"]],
      ["Async retry complexity", 2, 2, 3, "fair", ["consequence", "jobs"]],
      ["Managed queue alternative", 3, 1, 2, "good", ["alternative", "queue"]],
      ["Single database alternative", 3, 0, 1, "good", ["alternative", "database"]],
      ["ADR-001 status", 4, 0, 0, "new", ["accepted"]],
    ],
    budget: [
      ["Context interviews", 0, 120],
      ["Decision workshop", 1, 180],
      ["Consequence review", 2, 100],
      ["Alternative spike", 3, 240],
      ["ADR maintenance", 4, 0],
    ],
    keywords: ["adr", "architecture", "decisions", "documentation", "developer-tools"],
  },
]

const education = [
  {
    audit: "education-lesson-plan-check-mcp",
    title: "Lesson Plan Audit",
    prefix: "lesson_plan",
    entity: "lesson component",
    summary: "Audit lesson objectives, activities, assessments, materials and differentiation against standards coverage.",
    categories: [["Objectives", 2], ["Activities", 3], ["Assessment", 2], ["Materials", 2], ["Differentiation", 2]],
    metric: ["standards_coverage", "Standards coverage", "%", 80, "higher"],
    samples: [
      ["Fractions objective", 0, 94, 0, "new", ["math", "fractions"]],
      ["Reading objective", 0, 76, 0, "fair", ["reading", "vocabulary"]],
      ["Fraction circles activity", 1, 88, 18, "good", ["math", "hands-on"]],
      ["Partner reading", 1, 82, 0, "good", ["reading", "peer"]],
      ["Exit ticket", 2, 90, 2, "new", ["formative"]],
      ["Short quiz", 2, 72, 0, "fair", ["assessment"]],
      ["Fraction circle set", 3, 85, 24, "good", ["manipulative"]],
      ["Leveled readers", 3, 78, 30, "good", ["reading", "leveled"]],
      ["Language support", 4, 68, 0, "fair", ["ell", "support"]],
      ["Extension task", 4, 74, 0, "good", ["gifted", "extension"]],
    ],
    budget: [
      ["Objectives planning", 0, 0],
      ["Activity prep", 1, 35],
      ["Assessment printing", 2, 10],
      ["Materials", 3, 54],
      ["Differentiation prep", 4, 20],
    ],
    keywords: ["education", "lesson-plan", "teaching", "standards", "classroom"],
  },
  {
    audit: "education-reading-level-check-mcp",
    title: "Reading Level Audit",
    prefix: "reading_level",
    entity: "reading resource",
    summary: "Audit phonics, vocabulary, fluency and comprehension resources for level fit and coverage gaps.",
    categories: [["Phonics", 2], ["Vocabulary", 2], ["Fluency", 2], ["Comprehension", 3]],
    metric: ["comprehension_pct", "Comprehension", "%", 80, "higher"],
    samples: [
      ["Short vowel decodable", 0, 86, 6, "good", ["phonics", "k-1"]],
      ["Blends decodable", 0, 78, 6, "fair", ["phonics", "grade-1"]],
      ["Tier 2 word cards", 1, 82, 12, "good", ["vocabulary", "tier-2"]],
      ["Context clue set", 1, 72, 8, "fair", ["vocabulary", "context"]],
      ["Repeated reading passage", 2, 90, 4, "good", ["fluency", "timed"]],
      ["Partner reading script", 2, 76, 0, "good", ["fluency", "peer"]],
      ["Story retell cards", 3, 88, 10, "good", ["comprehension", "retell"]],
      ["Inference practice", 3, 68, 7, "fair", ["comprehension", "inference"]],
      ["Main idea passage", 3, 74, 5, "good", ["comprehension", "main-idea"]],
    ],
    budget: [
      ["Phonics readers", 0, 18],
      ["Vocabulary cards", 1, 12],
      ["Fluency passages", 2, 8],
      ["Comprehension sets", 3, 24],
    ],
    keywords: ["education", "reading", "literacy", "phonics", "comprehension"],
  },
  {
    audit: "education-homework-help-check-mcp",
    title: "Homework Help Audit",
    prefix: "homework_help",
    entity: "homework support resource",
    summary: "Audit math, science, language and study-skill support for coverage, time cost and missing help paths.",
    categories: [["Math", 2], ["Science", 2], ["Language", 2], ["Study skills", 2]],
    metric: ["help_minutes", "Help minutes", "min", 30, "lower"],
    samples: [
      ["Fraction worked example", 0, 20, 0, "good", ["math", "example"]],
      ["Algebra hint card", 0, 35, 0, "fair", ["math", "hint"]],
      ["Lab report template", 1, 25, 0, "good", ["science", "template"]],
      ["Science vocabulary sheet", 1, 18, 0, "good", ["science", "vocabulary"]],
      ["Paragraph outline", 2, 28, 0, "good", ["writing", "outline"]],
      ["Grammar checklist", 2, 16, 0, "good", ["language", "checklist"]],
      ["Weekly planner", 3, 12, 5, "new", ["study-skills", "planner"]],
      ["Flashcard routine", 3, 22, 0, "good", ["study-skills", "memory"]],
    ],
    budget: [
      ["Math support", 0, 0],
      ["Science support", 1, 0],
      ["Language support", 2, 0],
      ["Study skills", 3, 5],
    ],
    keywords: ["education", "homework", "tutoring", "study", "learning"],
  },
  {
    audit: "education-science-fair-check-mcp",
    title: "Science Fair Audit",
    prefix: "science_fair",
    entity: "science fair project part",
    summary: "Audit science fair questions, methods, data, displays and safety checks against a project rubric.",
    categories: [["Question", 1], ["Method", 2], ["Data", 2], ["Display", 2], ["Safety", 1]],
    metric: ["rubric_score", "Rubric score", "%", 80, "higher"],
    samples: [
      ["Plant light question", 0, 88, 0, "new", ["question", "biology"]],
      ["Paper bridge method", 1, 84, 12, "good", ["method", "engineering"]],
      ["Variables table", 1, 76, 0, "fair", ["method", "variables"]],
      ["Growth measurements", 2, 90, 0, "good", ["data", "biology"]],
      ["Bridge load trials", 2, 70, 0, "fair", ["data", "engineering"]],
      ["Tri-fold layout", 3, 86, 18, "good", ["display", "poster"]],
      ["Graph labels", 3, 72, 0, "fair", ["display", "chart"]],
      ["Safety checklist", 4, 95, 0, "new", ["safety"]],
    ],
    budget: [
      ["Question research", 0, 0],
      ["Method materials", 1, 40],
      ["Data tools", 2, 20],
      ["Display board", 3, 18],
      ["Safety supplies", 4, 12],
    ],
    keywords: ["education", "science-fair", "stem", "projects", "rubric"],
  },
  {
    audit: "education-study-break-check-mcp",
    title: "Study Break Audit",
    prefix: "study_break",
    entity: "study break option",
    summary: "Audit movement, snack, rest and social break options for duration, cost and coverage.",
    categories: [["Movement", 2], ["Snack", 2], ["Rest", 2], ["Social", 1]],
    metric: ["break_minutes", "Break minutes", "min", 10, "higher"],
    samples: [
      ["Walk around block", 0, 12, 0, "new", ["movement", "outdoor"]],
      ["Desk stretch", 0, 5, 0, "good", ["movement", "indoor"]],
      ["Apple and peanut butter", 1, 8, 2, "good", ["snack", "protein"]],
      ["Trail mix", 1, 6, 3, "good", ["snack", "nuts"]],
      ["Quiet reset", 2, 10, 0, "new", ["rest", "quiet"]],
      ["Short nap", 2, 20, 0, "good", ["rest", "sleep"]],
      ["Call a friend", 3, 15, 0, "good", ["social", "phone"]],
      ["Study group check-in", 3, 12, 0, "good", ["social", "study"]],
    ],
    budget: [
      ["Movement", 0, 0],
      ["Snacks", 1, 5],
      ["Rest", 2, 0],
      ["Social", 3, 0],
    ],
    keywords: ["education", "study-break", "wellbeing", "focus", "students"],
  },
]

function slug(value) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")
}

function categoriesFor(rows) {
  return rows.map(([label, baseline]) => ({ id: slug(label), label, baseline }))
}

function dependenciesFor(categories) {
  return categories.map((category) => ({
    id: category.id,
    label: category.label,
    categories: [category.id],
  }))
}

function sampleFor(prefix, rows, categories) {
  return rows.map(([name, categoryIndex, quantity, cost, condition, tags]) => ({
    id: `${prefix}-${slug(name)}`,
    name,
    category: categories[categoryIndex].id,
    tags,
    cost,
    quantity,
    acquired: "2026-08-01",
    lastUsed: "2026-11-10",
    condition,
  }))
}

function budgetSampleFor(prefix, rows, categories) {
  return rows.map(([name, categoryIndex, cost]) => ({
    id: `${prefix}_budget-${slug(name)}`,
    name,
    category: categories[categoryIndex].id,
    tags: ["budget"],
    cost,
    quantity: cost,
    acquired: "2026-08-01",
    condition: "new",
  }))
}

function budgetCap(rows) {
  const total = rows.reduce((sum, [, , cost]) => sum + cost, 0)
  return total === 0 ? 100 : Math.ceil((total * 1.2) / 50) * 50
}

function baseServers(bases) {
  const servers = []
  for (const base of bases) {
    const categories = categoriesFor(base.categories)
    const dependencies = dependenciesFor(categories)
    const cleanTitle = base.title.replace(/\s+Audit$/, "")
    const metric = {
      id: base.metric[0],
      label: base.metric[1],
      unit: base.metric[2],
      target: base.metric[3],
      direction: base.metric[4],
    }
    const check = {
      name: base.audit,
      title: base.title,
      description: `${base.summary} Real local JSON analysis, 25 MCP tools, no paywall.`,
      prefix: base.prefix,
      entity: base.entity,
      categories,
      metric,
      target: { maxItems: 30, budget: budgetCap(base.budget), coverage: 0.75, expiryDays: 0 },
      dependencies,
      sample: sampleFor(base.prefix, base.samples, categories),
    }
    servers.push({ config: check, keywords: base.keywords })
    servers.push({
      config: {
        name: base.audit.replace(/-check-mcp$/, "-cost-mcp"),
        title: `${cleanTitle} Budget Audit`,
        description: `Audit ${cleanTitle.toLowerCase()} budget lines by category, cost and coverage. Real local JSON analysis, 25 MCP tools, no paywall.`,
        prefix: `${base.prefix}_budget`,
        entity: `${base.entity} budget line`,
        categories,
        metric: { id: "line_cost", label: "Line cost", unit: "USD", target: 200, direction: "lower" },
        target: { maxItems: 20, budget: budgetCap(base.budget), coverage: 0.75, expiryDays: 0 },
        dependencies,
        sample: budgetSampleFor(base.prefix, base.budget, categories),
      },
      keywords: [...base.keywords, "budget", "cost"],
    })
    for (const angle of ["plan", "match", "index", "sim"]) {
      const label = { plan: "Planning", match: "Match", index: "Archive", sim: "Simulator" }[angle]
      const verb = { plan: "Plan", match: "Match", index: "Archive", sim: "Simulate" }[angle]
      servers.push({
        config: {
          ...check,
          name: base.audit.replace(/-check-mcp$/, `-${angle}-mcp`),
          title: angle === "plan" || angle === "match" ? `${cleanTitle} ${label} Audit` : `${cleanTitle} ${label}`,
          description: `${verb} ${cleanTitle.toLowerCase()} by category, cost, coverage and dependency gaps. Real local JSON analysis, 25 MCP tools, no paywall.`,
          prefix: `${base.prefix}_${angle}`,
          entity: `${base.entity} ${angle === "index" ? "archive" : angle === "sim" ? "simulation" : angle}`,
          sample: check.sample.map((item) => ({
            ...item,
            id: item.id.replace(base.prefix, `${base.prefix}_${angle}`),
          })),
        },
        keywords: [
          ...base.keywords,
          { plan: "planning", match: "matching", index: "archive", sim: "simulation" }[angle],
        ],
      })
    }
  }
  return servers
}

function show(path) {
  return execFileSync("git", ["-C", repo, "show", `HEAD:${path}`], { encoding: "utf8" })
}

function hasCheckConfig(id) {
  try {
    execFileSync("git", ["-C", repo, "cat-file", "-e", `HEAD:mcp/servers/${id}/src/config.ts`], {
      stdio: "ignore",
    })
    return true
  } catch {
    return false
  }
}

function costServer(record, config, pkg) {
  const cleanTitle = config.title.replace(/\s+Audit$/, "")
  const seen = new Map()
  const sample = config.sample.map((item) => {
    if (typeof item.cost !== "number") {
      throw new Error(`${record.id}: ${item.name} has no cost for the budget variant`)
    }
    const baseId = `${config.prefix}_budget-${slug(item.name)}`
    const count = (seen.get(baseId) ?? 0) + 1
    seen.set(baseId, count)
    return {
      id: count === 1 ? baseId : `${baseId}-${count}`,
      name: item.name,
      category: item.category,
      tags: ["budget"],
      cost: item.cost,
      quantity: item.cost,
      condition: item.condition ?? "new",
    }
  })
  const total = sample.reduce((sum, item) => sum + item.cost, 0)
  const budget = total === 0 ? 100 : Math.ceil((total * 1.2) / 50) * 50
  return {
    config: {
      name: record.id.replace(/-check-mcp$/, "-cost-mcp"),
      title: `${cleanTitle} Budget Audit`,
      description: `Audit ${cleanTitle.toLowerCase()} budget lines by category, cost and coverage. Real local JSON analysis, 25 MCP tools, no paywall.`,
      prefix: `${config.prefix}_budget`,
      entity: `${config.entity} budget line`,
      categories: config.categories,
      metric: { id: "line_cost", label: "Line cost", unit: "USD", target: 200, direction: "lower" },
      target: { maxItems: 20, budget, coverage: config.target.coverage, expiryDays: 0 },
      dependencies: config.dependencies,
      sample,
    },
    keywords: [
      ...pkg.keywords.filter((word) => !["mcp", "model-context-protocol", "audit"].includes(word)),
      "budget",
      "cost",
    ],
  }
}

function buildServerVariants(record, config, pkg, angles) {
  const servers = []
  const cleanTitle = config.title.replace(/\s+Audit$/, "")
  if (angles.includes("cost")) servers.push(costServer(record, config, pkg))
  for (const angle of angles) {
    if (angle === "cost") continue
    const label = { plan: "Planning", match: "Match", index: "Archive", sim: "Simulator" }[angle]
    const verb = { plan: "Plan", match: "Match", index: "Archive", sim: "Simulate" }[angle]
    const noun = angle === "index" ? "archive" : angle === "sim" ? "simulation" : angle
    servers.push({
      config: {
        ...config,
        name: record.id.replace(/-check-mcp$/, `-${angle}-mcp`),
        title: angle === "plan" || angle === "match" ? `${cleanTitle} ${label} Audit` : `${cleanTitle} ${label}`,
        description: `${verb} ${cleanTitle.toLowerCase()} by category, cost, coverage and dependency gaps. Real local JSON analysis, 25 MCP tools, no paywall.`,
        prefix: `${config.prefix}_${angle}`,
        entity: `${config.entity} ${noun}`,
        sample: config.sample.map((item) => ({
          ...item,
          id: item.id.replace(config.prefix, `${config.prefix}_${angle}`),
        })),
      },
      keywords: [
        ...pkg.keywords.filter(
          (word) => !["mcp", "model-context-protocol", "audit"].includes(word),
        ),
        { plan: "planning", match: "matching", index: "archive", sim: "simulation" }[angle],
      ],
    })
  }
  return servers
}

function variantServers(lane, angles, maxChecks, skipChecks = [], checkIds = []) {
  let checks = catalog.records.filter(
    (record) =>
      record.lane === lane &&
      record.id.endsWith("-check-mcp") &&
      !skipChecks.includes(record.id) &&
      (checkIds.length === 0 || checkIds.includes(record.id)) &&
      hasCheckConfig(record.id),
  )
  if (maxChecks) {
    checks = [...checks].sort((left, right) => left.id.localeCompare(right.id)).slice(0, maxChecks)
  }
  const servers = []
  for (const record of checks) {
    const configText = show(`mcp/servers/${record.id}/src/config.ts`)
    const config = JSON.parse(configText.slice(configText.indexOf("= ") + 2).trim())
    const pkg = JSON.parse(show(`mcp/servers/${record.id}/package.json`))
    servers.push(...buildServerVariants(record, config, pkg, angles))
  }
  return servers
}

const nextCoreFive = ["animals", "california", "la", "food", "travel"]
const allAngles = ["plan", "match", "index", "sim", "cost"]
const nextHundred = [
  { lane: "food", angles: ["cost"] },
  { lane: "travel", angles: ["cost"] },
  { lane: "fashion", angles: allAngles, skipChecks: ["fashion-capsule-wardrobe-check-mcp"] },
  { lane: "home-diy", angles: allAngles },
  { lane: "cars", angles: allAngles },
  { lane: "disaster", angles: allAngles },
  { lane: "fitness", angles: allAngles, maxChecks: 2 },
  { lane: "sports", angles: allAngles },
]

const compatibleChecks = [
  "wardrobe-closet-inventory-check-mcp",
  "makeup-makeup-expiry-check-mcp",
  "skincare-ingredient-stack-check-mcp",
  "landscaping-yard-drainage-check-mcp",
  "landscaping-native-planting-check-mcp",
  "gardening-soil-health-check-mcp",
  "electronics-phone-battery-check-mcp",
  "electronics-repair-parts-check-mcp",
  "smart-home-device-compat-check-mcp",
  "dogs-dog-enrichment-check-mcp",
  "cats-litter-box-check-mcp",
  "petco-pet-food-shelf-life-check-mcp",
  "petco-store-stock-check-mcp",
  "auto-diagnostics-obd-codes-check-mcp",
  "car-buying-used-listing-check-mcp",
  "transit-bus-reliability-check-mcp",
  "fitness-sleep-debt-check-mcp",
  "music-sample-clearance-check-mcp",
  "music-vinyl-care-check-mcp",
]

const capsuleWardrobeConfig = {
  name: "fashion-capsule-wardrobe-check-mcp",
  title: "Capsule Wardrobe Audit",
  description: "Audit a capsule wardrobe by category, cost per wear, condition, coverage and dependency gaps. Real local JSON analysis, 25 MCP tools, no paywall.",
  prefix: "capsule_wardrobe",
  entity: "wardrobe item",
  categories: [
    { id: "top", label: "Tops", baseline: 6 },
    { id: "bottom", label: "Bottoms", baseline: 4 },
    { id: "dress", label: "Dresses", baseline: 2 },
    { id: "outerwear", label: "Outerwear", baseline: 2 },
    { id: "shoes", label: "Shoes", baseline: 3 },
    { id: "accessory", label: "Accessories", baseline: 3 },
    { id: "underwear", label: "Underwear", baseline: 7 },
    { id: "activewear", label: "Activewear", baseline: 3 },
  ],
  metric: { id: "cost_per_use", label: "Cost per use", unit: "USD", target: 10, direction: "lower" },
  target: { maxItems: 30, budget: 1500, coverage: 0.8, expiryDays: 0 },
  dependencies: [
    { id: "top-bottom", label: "Top and bottom pairing", categories: ["top", "bottom"] },
    { id: "dress", label: "Dress option", categories: ["dress"] },
    { id: "shoes", label: "Footwear", categories: ["shoes"] },
    { id: "outerwear", label: "Outer layer", categories: ["outerwear"] },
  ],
  sample: [
    { id: "capsule_wardrobe-tee", name: "White tee", category: "top", tags: ["cotton", "basic"], cost: 20, quantity: 20, acquired: "2025-03-01", lastUsed: "2026-11-01", condition: "good" },
    { id: "capsule_wardrobe-shirt", name: "Blue shirt", category: "top", tags: ["cotton", "business"], cost: 60, quantity: 6, acquired: "2025-02-01", lastUsed: "2026-10-20", condition: "good" },
    { id: "capsule_wardrobe-jeans", name: "Jeans", category: "bottom", tags: ["denim", "casual"], cost: 80, quantity: 4, acquired: "2024-09-01", lastUsed: "2026-11-02", condition: "good" },
    { id: "capsule_wardrobe-trousers", name: "Black trousers", category: "bottom", tags: ["wool", "business"], cost: 90, quantity: 9, acquired: "2024-10-01", lastUsed: "2026-10-30", condition: "good" },
    { id: "capsule_wardrobe-sneakers", name: "Sneakers", category: "shoes", tags: ["leather", "casual"], cost: 100, quantity: 10, acquired: "2025-04-01", lastUsed: "2026-11-03", condition: "good" },
    { id: "capsule_wardrobe-trench", name: "Trench", category: "outerwear", tags: ["rain", "layer"], cost: 200, quantity: 5, acquired: "2024-10-01", lastUsed: "2026-10-25", condition: "good" },
    { id: "capsule_wardrobe-underwear", name: "Underwear", category: "underwear", tags: ["cotton", "daily"], cost: 0, quantity: 100, acquired: "2026-01-01", lastUsed: "2026-11-03", condition: "good" },
    { id: "capsule_wardrobe-belt", name: "Belt", category: "accessory", tags: ["leather", "casual"], cost: 30, quantity: 15, acquired: "2024-01-01", lastUsed: "2026-11-01", condition: "good" },
    { id: "capsule_wardrobe-dress", name: "Wrap dress", category: "dress", tags: ["formal", "wrap"], cost: 120, quantity: 2, acquired: "2023-12-01", lastUsed: "2026-09-01", condition: "good" },
    { id: "capsule_wardrobe-hoodie", name: "Old hoodie", category: "top", tags: ["cotton", "lounge"], cost: 40, quantity: 1, acquired: "2023-01-01", lastUsed: "2026-01-01", condition: "worn" },
  ],
}

function configVariantServers(id, config, angles) {
  const record = catalog.records.find((row) => row.id === id)
  if (!record) throw new Error(`missing catalog check ${id}`)
  const pkg = JSON.parse(show(`mcp/servers/${id}/package.json`))
  return buildServerVariants(record, config, pkg, angles)
}

const mode = process.argv[2]
let servers
if (mode === "technology-nasa") {
  servers = [...baseServers(technology), ...variantServers("nasa", ["plan", "match", "index", "sim"])]
} else if (mode === "education-ibm") {
  servers = [...baseServers(education), ...variantServers("ibm", ["plan", "match", "index", "sim"])]
} else if (mode === "core-five") {
  servers = ["earth", "weather", "air-quality", "earthquake", "nyc"].flatMap((lane) =>
    variantServers(lane, ["plan", "match", "index", "sim"]),
  )
} else if (mode === "core-five-next") {
  servers = nextCoreFive.flatMap((lane) =>
    variantServers(lane, ["plan", "match", "index", "sim"]),
  )
} else if (mode === "next-hundred") {
  servers = nextHundred.flatMap(({ lane, angles, maxChecks, skipChecks }) =>
    variantServers(lane, angles, maxChecks, skipChecks),
  )
} else if (mode === "compatible-hundred") {
  servers = [
    ...compatibleChecks.flatMap((id) => {
      const record = catalog.records.find((row) => row.id === id)
      if (!record) throw new Error(`missing catalog check ${id}`)
      return variantServers(record.lane, allAngles, undefined, [], [id])
    }),
    ...configVariantServers("fashion-capsule-wardrobe-check-mcp", capsuleWardrobeConfig, allAngles),
  ]  } else if (mode === "next-twenty-checks" || mode === "next-twenty-checks-2") {
  const checks = mode === "next-twenty-checks" ? nextTwentyChecks : secondTwentyChecks
  servers = checks.flatMap(({ recordId, keywords, config }) => {
    const record = catalog.records.find((row) => row.id === recordId)
    if (!record) throw new Error(`missing catalog check ${recordId}`)
    if (config.name !== recordId) throw new Error(`config name mismatch for ${recordId}`)
    return buildServerVariants(record, config, { keywords }, allAngles)
  })
} else if (mode === "remaining-bases-full") {
  const missingBases = [...nextTwentyChecks, ...secondTwentyChecks]
  const basePackages = missingBases.map(({ recordId, keywords, config }) => {
    const record = catalog.records.find((row) => row.id === recordId)
    if (!record) throw new Error(`missing catalog check ${recordId}`)
    if (config.name !== recordId) throw new Error(`config name mismatch for ${recordId}`)
    return { config, keywords }
  })
  const fullPackages = nextTenFullChecks.flatMap(({ recordId, keywords, config }) => {
    const record = catalog.records.find((row) => row.id === recordId)
    if (!record) throw new Error(`missing catalog check ${recordId}`)
    if (config.name !== recordId) throw new Error(`config name mismatch for ${recordId}`)
    return [
      { config, keywords },
      ...buildServerVariants(record, config, { keywords }, allAngles),
    ]
  })
  servers = [...basePackages, ...fullPackages]
} else if (mode === "final-hundred") {
  const fullPackages = nextFifteenFullChecks.flatMap(({ recordId, keywords, config }) => {
    const record = catalog.records.find((row) => row.id === recordId)
    if (!record) throw new Error(`missing catalog check ${recordId}`)
    if (config.name !== recordId) throw new Error(`config name mismatch for ${recordId}`)
    return [
      { config, keywords },
      ...buildServerVariants(record, config, { keywords }, allAngles),
    ]
  })

  const seedPlan = legacyServers.find((entry) => entry.config.name === "gardening-seed-starting-plan-mcp")
  if (!seedPlan) throw new Error("missing seed starting plan config")
  const seedRecord = catalog.records.find((row) => row.id === "gardening-seed-starting-check-mcp")
  if (!seedRecord) throw new Error("missing seed starting check record")
  const seedConfig = {
    ...seedPlan.config,
    name: "gardening-seed-starting-check-mcp",
    title: "Seed Starting Audit",
    description:
      "Audit seed starting by germination rate, category coverage, expiry windows and dependency gaps. Real local JSON analysis, 25 MCP tools, no paywall.",
    prefix: "seed_starting",
    entity: "seed packet",
  }
  const seedPackages = [
    { config: seedConfig, keywords: seedPlan.keywords },
    ...buildServerVariants(seedRecord, seedConfig, { keywords: seedPlan.keywords }, ["match", "index", "cost", "sim"]),
  ]

  const contrastBase = legacyServers.find(
    (entry) => entry.config.name === "accessibility-contrast-audit-check-mcp",
  )
  if (!contrastBase) throw new Error("missing contrast audit config")
  const contrastRecord = catalog.records.find((row) => row.id === "accessibility-contrast-audit-check-mcp")
  if (!contrastRecord) throw new Error("missing contrast audit record")
  const remediationCosts = [10, 10, 20, 15, 25, 12]
  const contrastConfig = {
    ...contrastBase.config,
    sample: contrastBase.config.sample.map((sampleItem, index) => ({
      ...sampleItem,
      cost: remediationCosts[index],
    })),
  }
  const contrastPackages = buildServerVariants(
    contrastRecord,
    contrastConfig,
    { keywords: contrastBase.keywords },
    allAngles,
  )

  servers = [...fullPackages, ...seedPackages, ...contrastPackages]
} else {
  throw new Error(
    "usage: node build_collection_batch10.mjs technology-nasa|education-ibm|core-five|core-five-next|next-hundred|compatible-hundred|next-twenty-checks|next-twenty-checks-2|remaining-bases-full|final-hundred",
  )
}

const expected =
  mode === "core-five" ||
  mode === "core-five-next" ||
  mode === "next-hundred" ||
  mode === "compatible-hundred" ||
  mode === "next-twenty-checks" ||
  mode === "next-twenty-checks-2" ||
  mode === "remaining-bases-full" ||
  mode === "final-hundred"
    ? 100
    : 50
if (servers.length !== expected) throw new Error(`expected ${expected} servers, got ${servers.length}`)
generateServers(servers)

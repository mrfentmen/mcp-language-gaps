import { existsSync, readFileSync } from "node:fs"
import { resolve } from "node:path"
import { generateServers } from "./build_collection_batch.mjs"

const lanes = [
  {
    id: "caregiving",
    title: "Caregiving",
    keywords: ["caregiving", "caregiver", "family-care"],
    metric: { id: "service_gap", label: "Days since review", unit: "days", target: 7, direction: "lower" },
    bases: [
      ["medication-schedule", "Medication Schedule", ["Morning doses", "Midday doses", "Evening doses", "Refill plan"]],
      ["caregiver-task-calendar", "Caregiver Task Calendar", ["Daily tasks", "Weekly tasks", "Appointments", "Backup coverage"]],
      ["home-safety-audit", "Home Safety Audit", ["Bathroom", "Stairs", "Kitchen", "Emergency access"]],
      ["respite-care-finder", "Respite Care Finder", ["Short breaks", "Overnight care", "Weekend care", "Backup plan"]],
      ["care-plan-summary", "Care Plan Summary", ["Diagnosis", "Medications", "Daily needs", "Emergency contacts"]],
      ["emergency-contact-folder", "Emergency Contact Folder", ["Family", "Doctors", "Pharmacy", "Neighbors"]],
      ["doctor-visit-prep", "Doctor Visit Prep", ["Questions", "Medication list", "Symptoms", "Test results"]],
      ["mobility-equipment-fit", "Mobility Equipment Fit", ["Walker", "Wheelchair", "Bed rails", "Bath aids"]],
      ["caregiver-burnout-check", "Caregiver Burnout Check", ["Sleep", "Support", "Respite", "Health"]],
      ["family-care-coordination", "Family Care Coordination", ["Schedule", "Tasks", "Costs", "Updates"]],
    ],
  },
  {
    id: "eldercare",
    title: "Elder Care",
    keywords: ["eldercare", "senior-care", "aging"],
    metric: { id: "service_gap", label: "Days since review", unit: "days", target: 14, direction: "lower" },
    bases: [
      ["assisted-living-compare", "Assisted Living Compare", ["Care level", "Cost", "Location", "Waitlist"]],
      ["in-home-care-compare", "In-Home Care Compare", ["Hours", "Rate", "Services", "Backup"]],
      ["fall-risk-audit", "Fall Risk Audit", ["Bathroom", "Lighting", "Stairs", "Mobility"]],
      ["long-term-cost-estimate", "Long-Term Cost Estimate", ["Housing", "Care", "Medical", "Supplies"]],
      ["senior-housing-waitlist", "Senior Housing Waitlist", ["Applications", "Deposits", "Preferences", "Backup"]],
      ["transportation-plan", "Transportation Plan", ["Medical trips", "Errands", "Social trips", "Backup"]],
      ["meal-support-plan", "Meal Support Plan", ["Meals", "Groceries", "Supplements", "Diet"]],
      ["social-isolation-check", "Social Isolation Check", ["Visits", "Calls", "Activities", "Transport"]],
      ["benefits-eligibility", "Benefits Eligibility", ["Income", "Assets", "Health", "Housing"]],
      ["end-of-life-documents", "End-of-Life Documents", ["Will", "Directives", "Beneficiaries", "Contacts"]],
    ],
  },
  {
    id: "estate",
    title: "Estate and Probate",
    keywords: ["estate", "probate", "inheritance"],
    metric: { id: "days_to_expiry", label: "Days to deadline", unit: "days", target: 90, direction: "higher" },
    bases: [
      ["asset-inventory", "Asset Inventory", ["Accounts", "Property", "Vehicles", "Personal items"]],
      ["beneficiary-gap-check", "Beneficiary Gap Check", ["Retirement", "Insurance", "Bank", "Property"]],
      ["will-readiness", "Will Readiness", ["Executor", "Guardians", "Bequests", "Signatures"]],
      ["executor-checklist", "Executor Checklist", ["Documents", "Accounts", "Taxes", "Notifications"]],
      ["probate-document-pack", "Probate Document Pack", ["Court forms", "Death certificate", "Will", "Asset list"]],
      ["digital-legacy", "Digital Legacy", ["Passwords", "Accounts", "Photos", "Devices"]],
      ["trust-funding-check", "Trust Funding Check", ["Title", "Beneficiaries", "Accounts", "Property"]],
      ["inheritance-tax-estimate", "Inheritance Tax Estimate", ["Estate value", "Exemptions", "Rates", "Filings"]],
      ["funeral-cost-compare", "Funeral Cost Compare", ["Service", "Burial", "Cremation", "Extras"]],
      ["family-property-split", "Family Property Split", ["Valuation", "Ownership", "Offers", "Agreement"]],
    ],
  },
  {
    id: "medical-bills",
    title: "Medical Bills and Claims",
    keywords: ["medical-bills", "insurance-claims", "healthcare"],
    metric: { id: "clearance_risk", label: "Claim risk", unit: "score", target: 0, direction: "lower" },
    bases: [
      ["bill-audit", "Medical Bill Audit", ["Charges", "Codes", "Insurance", "Payments"]],
      ["eob-reconciliation", "EOB Reconciliation", ["Claim", "Allowed", "Paid", "Patient"]],
      ["prior-auth-tracker", "Prior Authorization Tracker", ["Request", "Documents", "Status", "Appeal"]],
      ["insurance-appeal-letter", "Insurance Appeal Letter", ["Denial", "Evidence", "Deadline", "Delivery"]],
      ["payment-plan-compare", "Payment Plan Compare", ["Balance", "Months", "Interest", "Missed payment"]],
      ["coding-error-check", "Coding Error Check", ["CPT", "ICD", "Modifiers", "Units"]],
      ["provider-price-compare", "Provider Price Compare", ["Procedure", "Cash price", "Insurance price", "Distance"]],
      ["denial-triage", "Denial Triage", ["Reason", "Deadline", "Records", "Next step"]],
      ["hsa-fsa-check", "HSA and FSA Check", ["Eligibility", "Receipts", "Contribution", "Deadline"]],
      ["medical-debt-negotiation", "Medical Debt Negotiation", ["Balance", "Offer", "Agreement", "Payment"]],
    ],
  },
  {
    id: "benefits",
    title: "Benefits and Retirement",
    keywords: ["benefits", "medicare", "retirement"],
    metric: { id: "days_to_expiry", label: "Days to deadline", unit: "days", target: 30, direction: "higher" },
    bases: [
      ["eligibility-screener", "Benefits Eligibility Screener", ["Income", "Household", "Assets", "Residency"]],
      ["medicare-plan-compare", "Medicare Plan Compare", ["Premium", "Deductible", "Drugs", "Network"]],
      ["social-security-timing", "Social Security Timing", ["Age", "Benefit", "Earnings", "Spouse"]],
      ["medicaid-application", "Medicaid Application", ["Income", "Assets", "Medical", "Documents"]],
      ["snap-budget", "SNAP Budget", ["Household", "Income", "Deductions", "Benefit"]],
      ["unemployment-claim", "Unemployment Claim", ["Separation", "Wages", "Work search", "Weekly"]],
      ["disability-claim", "Disability Claim", ["Medical", "Work history", "Function", "Appeal"]],
      ["open-enrollment", "Open Enrollment", ["Plan", "Doctors", "Drugs", "Deadline"]],
      ["prescription-assistance", "Prescription Assistance", ["Drug", "Income", "Program", "Renewal"]],
      ["benefits-renewal-calendar", "Benefits Renewal Calendar", ["Annual", "Quarterly", "Documents", "Deadline"]],
    ],
  },
  {
    id: "job",
    title: "Job Search and Salary",
    keywords: ["jobs", "career", "salary"],
    metric: { id: "service_gap", label: "Days since last action", unit: "days", target: 14, direction: "lower" },
    bases: [
      ["resume-match", "Resume Match", ["Skills", "Experience", "Keywords", "Gaps"]],
      ["application-tracker", "Application Tracker", ["Applied", "Interview", "Offer", "Follow-up"]],
      ["interview-prep", "Interview Prep", ["Company", "Role", "Stories", "Questions"]],
      ["offer-compare", "Offer Compare", ["Base", "Bonus", "Equity", "Benefits"]],
      ["salary-benchmark", "Salary Benchmark", ["Title", "Location", "Experience", "Range"]],
      ["skills-gap", "Skills Gap", ["Current", "Target", "Course", "Practice"]],
      ["relocation-cost", "Relocation Cost", ["Housing", "Moving", "Commute", "Tax"]],
      ["freelance-rate", "Freelance Rate", ["Hours", "Costs", "Market", "Tax"]],
      ["layoff-plan", "Layoff Plan", ["Budget", "Insurance", "Network", "Timeline"]],
      ["onboarding-plan", "Onboarding Plan", ["People", "Tools", "Goals", "Check-ins"]],
    ],
  },
  {
    id: "college",
    title: "College and Student Aid",
    keywords: ["college", "fafsa", "student-aid"],
    metric: { id: "days_to_expiry", label: "Days to deadline", unit: "days", target: 30, direction: "higher" },
    bases: [
      ["fafsa-checklist", "FAFSA Checklist", ["Student", "Parent", "Income", "Deadline"]],
      ["scholarship-fit", "Scholarship Fit", ["Eligibility", "Essay", "Deadline", "Amount"]],
      ["loan-repayment", "Student Loan Repayment", ["Balance", "Rate", "Term", "Plan"]],
      ["school-compare", "School Compare", ["Cost", "Program", "Location", "Outcomes"]],
      ["major-roi", "Major ROI", ["Tuition", "Salary", "Debt", "Years"]],
      ["dorm-budget", "Dorm Budget", ["Housing", "Food", "Supplies", "Transport"]],
      ["transfer-credit", "Transfer Credit", ["Course", "Accreditation", "Equivalency", "Appeal"]],
      ["study-abroad-budget", "Study Abroad Budget", ["Tuition", "Travel", "Housing", "Insurance"]],
      ["internship-search", "Internship Search", ["Role", "Location", "Deadline", "Application"]],
      ["graduation-audit", "Graduation Audit", ["Credits", "Major", "Gen eds", "Application"]],
    ],
  },
  {
    id: "debt",
    title: "Debt and Bankruptcy",
    keywords: ["debt", "bankruptcy", "credit"],
    metric: { id: "service_gap", label: "Days since review", unit: "days", target: 30, direction: "lower" },
    bases: [
      ["debt-inventory", "Debt Inventory", ["Creditor", "Balance", "Rate", "Due date"]],
      ["payoff-order", "Debt Payoff Order", ["Balance", "Rate", "Minimum", "Extra"]],
      ["settlement-offer", "Debt Settlement Offer", ["Balance", "Offer", "Letter", "Payment"]],
      ["credit-report-dispute", "Credit Report Dispute", ["Item", "Reason", "Evidence", "Status"]],
      ["bankruptcy-prep", "Bankruptcy Prep", ["Assets", "Debts", "Income", "Counsel"]],
      ["student-loan-forgiveness", "Student Loan Forgiveness", ["Loan", "Program", "Payment", "Application"]],
      ["medical-debt-relief", "Medical Debt Relief", ["Bill", "Charity", "Payment", "Appeal"]],
      ["auto-loan-refinance", "Auto Loan Refinance", ["Balance", "Rate", "Term", "Value"]],
      ["collection-response", "Collection Response", ["Letter", "Validation", "Deadline", "Payment"]],
      ["emergency-budget", "Emergency Budget", ["Housing", "Food", "Transport", "Cash"]],
    ],
  },
  {
    id: "small-business",
    title: "Small-Business Compliance",
    keywords: ["small-business", "compliance", "operations"],
    metric: { id: "days_to_expiry", label: "Days to deadline", unit: "days", target: 30, direction: "higher" },
    bases: [
      ["license-permit", "License and Permit", ["Federal", "State", "Local", "Renewal"]],
      ["insurance", "Business Insurance", ["Liability", "Property", "Workers", "Cyber"]],
      ["payroll-setup", "Payroll Setup", ["Employees", "Tax", "Benefits", "Provider"]],
      ["contract-review", "Contract Review", ["Parties", "Scope", "Payment", "Termination"]],
      ["tax-calendar", "Tax Calendar", ["Federal", "State", "Payroll", "Deadline"]],
      ["pricing", "Pricing", ["Cost", "Margin", "Market", "Discount"]],
      ["hiring-compliance", "Hiring Compliance", ["Posting", "I-9", "Policy", "Training"]],
      ["vendor-risk", "Vendor Risk", ["Contract", "Security", "Insurance", "Backup"]],
      ["lease-review", "Business Lease Review", ["Rent", "Term", "Repairs", "Exit"]],
      ["disaster-recovery", "Disaster Recovery", ["Data", "Power", "Suppliers", "Plan"]],
    ],
  },
  {
    id: "tenant",
    title: "Tenant Rights and Renting",
    keywords: ["tenant", "renting", "lease"],
    metric: { id: "days_to_expiry", label: "Days to deadline", unit: "days", target: 30, direction: "higher" },
    bases: [
      ["lease-audit", "Lease Audit", ["Rent", "Term", "Fees", "Repairs"]],
      ["deposit-recovery", "Deposit Recovery", ["Amount", "Photos", "Notice", "Deductions"]],
      ["repair-request", "Repair Request", ["Issue", "Notice", "Access", "Follow-up"]],
      ["rent-affordability", "Rent Affordability", ["Income", "Rent", "Utilities", "Buffer"]],
      ["move-out-checklist", "Move-Out Checklist", ["Cleaning", "Photos", "Keys", "Forwarding"]],
      ["eviction-risk", "Eviction Risk", ["Notice", "Rent", "Defense", "Deadline"]],
      ["roommate-agreement", "Roommate Agreement", ["Rent", "Chores", "Guests", "Exit"]],
      ["renters-insurance", "Renters Insurance", ["Coverage", "Deductible", "Property", "Liability"]],
      ["utility-setup", "Utility Setup", ["Electric", "Water", "Internet", "Trash"]],
      ["neighborhood-fit", "Neighborhood Fit", ["Commute", "Noise", "Safety", "Services"]],
    ],
  },
]

const slug = (value) => value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")
const serverRoot = resolve("vendor/awesome-servers/mcp/servers")

function makeConfig(lane, [baseSlug, title, labels]) {
  const categories = labels.map((label) => ({ id: slug(label), label, baseline: 2 }))
  const prefix = `${lane.id.replace(/-/g, "_")}_${baseSlug.replace(/-/g, "_")}`
  const total = categories.length * 2
  const samples = []
  for (let index = 0; index < total; index += 1) {
    const category = categories[index % categories.length]
    const expires = new Date(Date.UTC(2026, 11, 15 + index * 14)).toISOString().slice(0, 10)
    const status = ["cleared", "pending", "denied", "cleared"][index % 4]
    samples.push({
      id: `${prefix}-${category.id}-${index + 1}`,
      name: `${category.label} ${index < categories.length ? "primary" : "backup"}`,
      category: category.id,
      tags: [...lane.keywords, ...(lane.metric.id === "clearance_risk" ? [status] : [])],
      cost: 20 + index * 15,
      quantity:
        lane.metric.id === "service_gap"
          ? 2 + index * 5
          : lane.metric.id === "days_to_expiry"
            ? 1 + (index % 4)
            : 1 + (index % 4),
      acquired: "2026-01-15",
      lastUsed: "2026-10-15",
      expires,
      condition: ["good", "good", "fair", "new"][index % 4],
      notes: "Baseline entry; replace with your own data.",
    })
  }
  const budget = Math.ceil((samples.reduce((sum, item) => sum + item.cost, 0) * 1.2) / 50) * 50
  return {
    config: {
      name: `${lane.id}-${baseSlug}-check-mcp`,
      title: `${title} Audit`,
      description: `Audit ${title.toLowerCase()} by ${labels.map((label) => label.toLowerCase()).join(", ")} coverage, cost, deadlines and dependency gaps. Real local JSON analysis, 25 MCP tools, no paywall.`,
      prefix,
      entity: `${title.toLowerCase()} item`,
      categories,
      metric: { ...lane.metric },
      target: { maxItems: 30, budget, coverage: 0.75, expiryDays: 45 },
      dependencies: [
        { id: "core", label: "Core records", categories: [categories[0].id] },
        { id: "backup", label: "Backup coverage", categories: [categories[3].id] },
      ],
      sample: samples,
    },
    keywords: [...new Set([...lane.keywords, ...baseSlug.split("-")])],
  }
}

const servers = lanes.flatMap((lane) => lane.bases.map((base) => makeConfig(lane, base)))
const names = new Set()
const force = process.argv.includes("--force")
for (const entry of servers) {
  const name = entry.config.name
  if (names.has(name)) throw new Error(`duplicate name: ${name}`)
  names.add(name)
  if (existsSync(resolve(serverRoot, name))) {
    if (!force) throw new Error(`refusing to overwrite existing server: ${name}`)
    const pkg = JSON.parse(readFileSync(resolve(serverRoot, name, "package.json"), "utf8"))
    if (pkg.name !== `@mrfentmen/${name}` || pkg.version !== "1.0.0") {
      throw new Error(`refusing to overwrite non-batch package: ${name}`)
    }
  }
}
if (servers.length !== 100) throw new Error(`expected 100 servers, got ${servers.length}`)

generateServers(servers)
console.log(`generated ${servers.length} consumer base servers`)

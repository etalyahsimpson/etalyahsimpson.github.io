/**
 * SINGLE canonical project registry.
 *
 * Every card, badge, route parameter, case-study page, canonical link, Open
 * Graph image, Copy Project Link target, and release URL audit is generated
 * from this file. Technology badges list ONLY tools verified present in the
 * actual public repositories (inspected directly before publishing), or, for
 * a private-codebase project, tools named in the owner's CV and confirmed
 * against its live public application where they are externally observable.
 *
 * The registry supports two project kinds:
 * - PUBLIC REPOSITORY projects carry `repositoryUrl`; their facts and metrics
 *   are taken from the repository's committed case study, README, and
 *   CI-verified test runs. Four of them run locally from their repositories
 *   with no public deployment; NourishRelay is explicitly in progress.
 * - PRIVATE CODEBASE projects (Atlanai AI) omit `repositoryUrl` and carry
 *   `websiteUrl` instead. Their proprietary source code is never linked or
 *   identified here; facts come from the owner's CV and from direct inspection
 *   of the live public website.
 *
 * `published` means a completed, publicly documented project (a public
 * software repository, or a live public website with a private codebase), not
 * a peer-reviewed publication or a commercially adopted product.
 *
 * `thumbnail` entries are presentation covers for cards and social sharing:
 * they are never application screenshots. For the public-repository projects
 * they are owner-approved illustrative branding artwork; the Atlanai AI cover
 * is composed in this portfolio from the official company symbol.
 */

export type ProjectStatus = "published" | "in-progress" | "planned" | "unverified";

/** Research publication companion for a software case study. */
export interface ProjectResearchPublication {
  title: string;
  version: string;
  statusLabel: string;
  /** In-portfolio reading page route. */
  readingPage: string;
  /** Research publication repository. */
  repositoryUrl: string;
  /** GitHub research project workspace. */
  workspaceUrl: string;
}

export interface ProjectEvidence {
  label: string;
  href: string;
  verified: boolean;
}

export interface ProjectMetric {
  label: string;
  value: string;
  note: string;
}

export interface ProjectScreenshot {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption: string;
}

export interface ProjectBanner {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface PortfolioProject {
  slug: string;
  title: string;
  subtitle: string;
  industry: string;
  status: ProjectStatus;
  statusLabel: string;
  oneLineProblem: string;
  cardSummary: string;
  problem: string[];
  solution: string[];
  architectureSummary: string;
  features: string[];
  /** Planned capabilities, not yet live. Rendered separately and never described as operational. */
  plannedCapabilities?: string[];
  metrics: ProjectMetric[];
  implementedTechnologies: string[];
  /** Public source repository. Present only for public-repository projects; never set for a private codebase. */
  repositoryUrl?: string;
  repositoryVerified?: boolean;
  /** Live public website. The only public link for a private-codebase project. */
  websiteUrl?: string;
  verificationNote: string;
  evidence: ProjectEvidence[];
  /** Project banner: an authentic branded banner, or labelled portfolio-composed artwork. */
  banner: ProjectBanner;
  /** Overrides the default banner caption (required for composed artwork). */
  bannerCaption?: string;
  /** Genuine screenshot of the running application (repository capture or live public website). */
  overview: ProjectScreenshot;
  /** Overrides the default overview provenance sentence. */
  overviewSourceNote?: string;
  /** True when banner and overview were verified against their stated sources. */
  visualVerified: boolean;
  /** Presentation cover for cards and social sharing (never an application screenshot). */
  thumbnail?: ProjectBanner;
  /** Overrides the default thumbnail caption (required for composed artwork). */
  thumbnailCaption?: string;
  /** Optional research-publication companion for projects with related research. */
  researchPublication?: ProjectResearchPublication;
  screenshots: ProjectScreenshot[];
  /** Overrides the default screenshot provenance sentence. */
  screenshotsNote?: string;
  /** Overrides the default implemented-features verification sentence. */
  featuresNote?: string;
  /** Overrides the default technology-stack verification sentence. */
  stackNote?: string;
  socialImage: string;
  seoDescription: string;
  featured: boolean;
  relatedSlugs: string[];
}

export const projects: PortfolioProject[] = [
  {
    slug: "atlanai-ai",
    title: "Atlanai AI",
    subtitle: "Idea-to-Product Collaboration Platform",
    industry: "Early-Stage Startup · Collaboration Platform · Product Engineering",
    status: "published",
    statusLabel: "Live Website",
    oneLineProblem:
      "People with domain ideas often lack a structured way to define the problem, plan the product and find the right professional collaborators.",
    cardSummary:
      "I founded Atlanai AI and direct its technical development: a collaboration platform with an eight-step idea-planning wizard, structured briefs, roadmap tools, an illustrative equity calculator and role-based interest registration. The live application is public; the source code is proprietary.",
    problem: [
      "A domain expert may understand an industry problem deeply without knowing how to turn it into a product brief, a roadmap, or a collaboration arrangement that developers, investors and legal professionals can evaluate. Informal notes and scattered conversations make early-stage ideas hard to compare and hard to trust.",
      "Atlanai AI addresses that gap with structured, browser-local planning tools that help idea owners describe their ideas clearly and express interest in professional collaboration, while developers, investors and legal professionals register interest in their own role.",
    ],
    solution: [
      "I founded Atlanai AI and directed the technical development of an early-stage collaboration platform supporting structured idea development, project planning and professional interest registration. The implemented application is a responsive Next.js 16, React 19 and TypeScript website with server-side workflows for contact enquiries and role-based interest registration.",
      "The idea-planning wizard runs entirely in the browser: eight guided steps (Industry, Problem, Context, Solution, Team, Plan, Collaboration and Review) assemble the user's own answers into a structured brief and a rule-based roadmap that can be edited, printed and downloaded. Nothing typed into the wizard is sent to a server unless the user explicitly opts into local storage or exports it.",
      "Partnership models and an illustrative equity calculator help explore potential ownership arrangements, and an illustrative opportunity showcase demonstrates the shape of future listings. Registration and contact submissions are validated, bot-protected with Cloudflare Turnstile and stored durably.",
    ],
    architectureSummary:
      "A Next.js 16 App Router application with React 19, TypeScript and Tailwind CSS 4, published on Netlify with serverless functions handling the contact and registration workflows against a Neon PostgreSQL database. Input validation, deduplication and rate limiting guard the write paths, Cloudflare Turnstile protects the public forms, and the custom domain is served over HTTPS with HSTS. The wizard and calculator are client-side and rule-based; generation uses templates rather than machine inference.",
    features: [
      "Eight-step guided idea-planning wizard that runs entirely in the browser",
      "Structured idea briefs assembled from the user's own answers, editable, printable and downloadable",
      "Rule-based development roadmap with phases, milestones and acceptance criteria",
      "Illustrative equity calculator and partnership comparison tool for exploring potential ownership arrangements",
      "Role-based professional interest registration for idea owners, developers, investors and legal professionals",
      "Contact and general enquiry workflows with validated, bot-protected storage",
      "Responsive interface supporting desktop and mobile devices",
      "Presentation across light and dark themes",
    ],
    plannedCapabilities: [
      "User accounts",
      "Professional matching",
      "Direct messaging",
      "Payment workflows",
      "AI-powered functionality",
    ],
    metrics: [
      { label: "Guided planning steps", value: "8", note: "Industry, Problem, Context, Solution, Team, Plan, Collaboration and Review" },
      { label: "Professional roles", value: "4", note: "idea owners, developers, investors and legal professionals, each with a dedicated role page" },
      { label: "Public pages", value: "14", note: "home, how-it-works, four role pages, partnerships, explore, idea planning, registration, about, contact, FAQ and privacy" },
      { label: "Release status", value: "Live", note: "public website at atlanai.net; accounts, matching, messaging, payments and AI features are not live" },
    ],
    implementedTechnologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Netlify",
      "Netlify Functions",
      "Neon PostgreSQL",
      "Cloudflare Turnstile",
      "Input Validation",
      "Rate Limiting",
      "HTTPS/TLS",
    ],
    websiteUrl: "https://atlanai.net",
    verificationNote:
      "I founded the company and direct its engineering. The live website at atlanai.net was inspected directly before publishing, and every capability listed above was confirmed on it. The application's source code is proprietary: no repository is linked, and no adoption, revenue, funding or incorporation is claimed.",
    evidence: [
      { label: "Official website", href: "https://atlanai.net", verified: true },
      { label: "Company symbol", href: "https://atlanai.net/brand/atlanai-symbol.svg", verified: true },
      { label: "Idea-planning wizard", href: "https://atlanai.net/plan", verified: true },
      { label: "Interest registration", href: "https://atlanai.net/register-interest", verified: true },
    ],
    banner: {
      src: "/projects/atlanai-ai/atlanai-banner.png",
      alt: "Atlanai AI presentation banner: the official Atlanai symbol beside the Atlanai AI name and the subtitle Idea-to-Product Collaboration Platform",
      width: 1280,
      height: 360,
    },
    bannerCaption:
      "Presentation banner composed in this portfolio from the official Atlanai AI symbol. It is labelled artwork, not an application screenshot.",
    overview: {
      src: "/projects/atlanai-ai/atlanai-overview.png",
      alt: "Live Atlanai AI homepage at atlanai.net showing the headline, the planning-wizard preview with a structured brief and roadmap, and the plan and registration actions",
      width: 1440,
      height: 900,
      caption:
        "Live homepage at atlanai.net: the planning-wizard preview with a structured brief and roadmap, plan and registration actions, and the release status list",
    },
    overviewSourceNote:
      "A genuine screenshot of the live public application at atlanai.net, captured directly before publishing.",
    visualVerified: true,
    thumbnail: {
      src: "/projects/atlanai-ai/portfolio-thumbnail.png",
      alt: "Atlanai AI cover artwork: the official Atlanai symbol with the Atlanai AI name, subtitle and feature labels on a deep navy field. Presentation artwork, not an application screenshot.",
      width: 1672,
      height: 941,
    },
    thumbnailCaption:
      "Atlanai AI cover artwork composed in this portfolio from the official company symbol: an illustrative presentation asset, not an application screenshot or certification.",
    screenshots: [
      {
        src: "/projects/atlanai-ai/idea-planning-wizard.png",
        alt: "Atlanai AI idea-planning wizard showing all eight steps from Industry to Review, with the step one Industry question and navigation controls",
        width: 1440,
        height: 900,
        caption: "Idea-planning wizard: all eight guided steps, with step one (Industry) open in the live application",
      },
      {
        src: "/projects/atlanai-ai/register-interest.png",
        alt: "Atlanai AI Register Interest page listing four professional roles beside the registration form with role, name and email fields",
        width: 1440,
        height: 900,
        caption: "Register Interest: the four professional roles and the validated, bot-protected registration form in the live application",
      },
    ],
    screenshotsNote: "Captured directly from the live public application at atlanai.net.",
    featuresNote:
      "Verified against the live application at atlanai.net. Nothing on this list is aspirational; planned capabilities are listed separately below.",
    stackNote:
      "Technologies are named from the owner's CV and, where externally observable, confirmed against the live application and its hosting. The private source repository is not linked from this site.",
    socialImage: "/previews/atlanai-ai.png",
    seoDescription:
      "My Atlanai AI case study: I founded and direct the technical development of an idea-to-product collaboration platform with an eight-step idea-planning wizard, structured briefs, roadmap tools, an illustrative equity calculator and role-based interest registration. The live application is public; the source code is proprietary.",
    featured: true,
    relatedSlugs: ["policyguard-ai", "becbarrier", "ripplegate"],
  },
  {
    slug: "policyguard-ai",
    title: "PolicyGuard AI",
    subtitle: "Enterprise AI evaluation and agent security workbench",
    industry: "AI Evaluation · Software Assurance · Application Security",
    status: "published",
    statusLabel: "Published",
    oneLineProblem:
      "Engineering teams need systematic ways to inspect AI-generated customer-support responses, citations, instruction compliance, and proposed agent actions.",
    cardSummary:
      "I directed AI-assisted development of a deterministic AI evaluation workbench: one shared TypeScript/Zod core checks policy facts, citation integrity, output contracts, and default-deny tool authorization, and is consumed unchanged by a Next.js workbench, an Express API, an MCP server, and the CI suites.",
    problem: [
      "Enterprises increasingly let AI assistants answer customers directly and propose operational actions. Three failure classes recur: policy drift (responses omit mandatory policy information or assert guarantees the policy does not make), citation rot (responses cite documents that do not exist, cite superseded versions, or assert facts no cited document defines), and authorization overreach (tool proposals exceed what the acting user may do).",
      "These defects are regressions: they reappear when prompts, models, or retrieval corpora change. Like any software behavior they need reproducible, automated testing rather than one-off manual review. PolicyGuard AI is a workbench for the engineers who own that problem: it evaluates candidate responses against versioned policy requirements and a default-deny authorization matrix, deterministically and offline.",
    ],
    solution: [
      "I directed the AI-assisted development of a TypeScript monorepo with one architectural rule: the evaluation logic exists once. A shared engine performs 11 deterministic structural checks (required facts, fact support, citation validity, coverage and allowlists, fact-to-citation linkage, structured-output contract, completeness, tool-action permission, scenario action prohibition, forbidden content) with per-check severity, explanation, and evidence.",
      "The same engine is consumed unchanged by every surface: a six-view Next.js workbench (overview, scenario explorer, response inspector, authorization workbench, baseline-vs-revised comparison, report export), an Express REST API with Zod validation on every request, a Model Context Protocol server exposing three agent-consumable tools, and the CI test suites including a Promptfoo offline suite where correctly rejected negative examples count as passing tests.",
      "The authorization design is a default-deny 3-role by 5-operation matrix with tenant scoping and separation of duties; every decision cites the rule responsible. Scoring is deterministic (round(100 x passed / applicable)) and the overall decision fails whenever any applicable check fails.",
    ],
    architectureSummary:
      "The project is an npm-workspaces monorepo on Node 22 with TypeScript strict mode. packages/evaluation-core holds the engine and Zod schemas; datasets holds 9 policy documents, 32 scenarios, and 51 version-controlled candidate responses; apps/web is a Next.js static-export workbench; apps/api is an Express 5 REST API; packages/mcp-server exposes the engine over MCP stdio; evaluations runs Promptfoo with a local provider. No external LLM APIs, no database, no paid dependencies: everything reproduces after npm ci.",
    features: [
      "Shared evaluation engine with 11 deterministic checks, per-check severity, explanation, and evidence",
      "Six-view browser workbench with live in-browser reruns, scenario search and filters, and JSON/CSV export",
      "Authorization workbench with a default-deny permission matrix and rule-attributed ALLOW/DENY decisions",
      "Express 5 REST API with Zod validation, request logging, and consistent JSON error envelopes",
      "MCP server (official SDK, stdio) with list_evaluation_scenarios, evaluate_ai_response, and check_tool_permission tools",
      "Promptfoo offline evaluation suite covering all 51 responses against documented ground truth",
      "Full test pyramid: Jest unit and integration, React Testing Library component tests, Playwright end-to-end tests against the static export",
      "Static-export frontend and multistage non-root Docker image for the API",
    ],
    metrics: [
      { label: "Jest cases", value: "163 / 163", note: "across 14 suites: engine, datasets, API, MCP, and UI components" },
      { label: "Playwright e2e", value: "13 / 13", note: "against the production static export" },
      { label: "Promptfoo suite", value: "51 / 51", note: "offline assertions over the full response corpus" },
      { label: "Evaluation corpus", value: "32 scenarios · 51 responses", note: "9 policy documents, 11 deterministic checks" },
      { label: "Local core tests", value: "49 / 49", note: "documented owner-operated local run; not independently repeated" },
      { label: "Native schema validations", value: "43 / 43", note: "synthetic development collection; verifies input acceptance, not evaluator accuracy" },
    ],
    implementedTechnologies: [
      "TypeScript",
      "Next.js",
      "React",
      "Tailwind CSS",
      "Zustand",
      "Zod",
      "Node.js",
      "Express",
      "Model Context Protocol",
      "Promptfoo",
      "Jest",
      "React Testing Library",
      "Playwright",
      "Docker",
      "GitHub Actions",
    ],
    repositoryUrl: "https://github.com/etalyahsimpson/policyguard-ai",
    repositoryVerified: true,
    verificationNote:
      "I inspected the public repository directly before publishing. Badges list only technologies present in the implementation. The evaluation is deterministic and offline; no connected live LLM processing is involved. I made the methodological decisions and personally conducted the documented local core regression and native schema-validation runs.",
    evidence: [
      { label: "GitHub repository", href: "https://github.com/etalyahsimpson/policyguard-ai", verified: true },
      { label: "Project README", href: "https://github.com/etalyahsimpson/policyguard-ai/blob/main/README.md", verified: true },
      { label: "Frozen case-study source", href: "https://github.com/etalyahsimpson/policyguard-ai/tree/7644c15088b1699bad1ac7547c89b6f035936e0d", verified: true },
      { label: "Development process", href: "https://github.com/etalyahsimpson/policyguard-ai/blob/7644c15088b1699bad1ac7547c89b6f035936e0d/docs/DEVELOPMENT_PROCESS.md", verified: true },
      { label: "Historical CI run", href: "https://github.com/etalyahsimpson/policyguard-ai/actions/runs/44869178761/job/136739600591", verified: true },
      { label: "Independent technical report", href: "https://etalyahsimpson.github.io/ai-software-verification-and-assurance/", verified: true },
    ],
    banner: {
      src: "/projects/policyguard-ai/policyguard-banner.svg",
      alt: "PolicyGuard AI branded banner: enterprise AI response evaluation and agent security workbench on a dark navy grid",
      width: 1280,
      height: 360,
    },
    overview: {
      src: "/projects/policyguard-ai/policyguard-overview.png",
      alt: "PolicyGuard AI evaluation workbench overview showing scenario and evaluation counts, failure-category distribution, and baseline versus revised comparisons",
      width: 1440,
      height: 900,
      caption:
        "Evaluation workbench overview: live scenario and evaluation counts, failure-category distribution, and baseline versus revised comparisons",
    },
    visualVerified: true,
    thumbnail: {
      src: "/projects/policyguard-ai/portfolio-thumbnail.png",
      alt: "PolicyGuard AI project branding artwork: navy and cyan illustration with a verification shield, title, and feature tiles. Illustrative artwork, not an application screenshot.",
      width: 1672,
      height: 941,
    },
    screenshots: [
      {
        src: "/projects/policyguard-ai/scenario-inspector.png",
        alt: "PolicyGuard AI response inspector with fact chips, citations, and in-browser evaluation rerun",
        width: 1440,
        height: 900,
        caption: "Response inspector: editable candidate response with fact chips, citations, and in-browser rerun",
      },
      {
        src: "/projects/policyguard-ai/permission-workbench.png",
        alt: "PolicyGuard AI authorization workbench showing the permission matrix and rule-attributed allow and deny decisions",
        width: 1440,
        height: 900,
        caption: "Authorization workbench: default-deny matrix with rule-attributed decisions",
      },
    ],
    socialImage: "/previews/policyguard-ai.png",
    seoDescription:
      "My PolicyGuard AI project: a deterministic AI evaluation and agent authorization workbench with a shared TypeScript engine, Next.js workbench, Express API, MCP server, and Promptfoo CI suite, documented in an independent technical report.",
    featured: true,
    relatedSlugs: ["vendorlens-ai", "becbarrier", "ripplegate"],
  },
  {
    slug: "vendorlens-ai",
    title: "VendorLens AI",
    subtitle: "Intelligent supplier entity resolution and duplicate-record detection",
    industry: "Machine Learning · Data Engineering · Procurement Data Quality",
    status: "published",
    statusLabel: "Published",
    oneLineProblem:
      "Duplicate and inconsistent supplier identities complicate business data quality and procurement workflows.",
    cardSummary:
      "My supplier identity resolution project combines similarity search, interpretable machine learning and human review to identify potentially duplicate supplier records.",
    problem: [
      "Procurement, finance, and operations teams maintain supplier master data imported from divisions, ERPs, and spreadsheets. The same vendor reappears under abbreviations, punctuation variants, old addresses, and inconsistent legal suffixes, while similar names often belong to different legal entities.",
      "Exact-string matching over-merges and under-finds; manual deduplication does not scale; and silent duplicates leak into spend analysis, payments, and vendor risk.",
    ],
    solution: [
      "I developed a complete local-first pipeline: CSV import with schema validation and hard limits, careful normalization, then FAISS nearest-neighbor candidate retrieval combined with deterministic blocking, then a genuinely trained scikit-learn classifier (logistic regression over 19 interpretable features) that scores candidate duplicate pairs.",
      "Ranked suggestions carry per-field evidence (name, website, city, postal code, suffix signals) and uncertainty bands. Every recommendation routes to a human review workspace with an expandable side-by-side comparison drawer and decision controls (confirm, reject, investigate) persisted server-side; there is no merge endpoint by design, and nothing merges automatically. Analysts export a full findings report with model output and human decisions.",
      "I designed evaluation to be honest by construction: canonical-entity-disjoint splits mean the model is scored on suppliers it has never seen, thresholds come from validation only, and the trained model is compared against a deterministic baseline on held-out data.",
    ],
    architectureSummary:
      "A Python backend (FastAPI, Pydantic, SQLAlchemy, PostgreSQL via Docker Compose with a SQLite quick start) serves a React + Vite + TypeScript + Tailwind review UI. Training and serving compute features with identical code; MLflow tracks baseline and model runs with artifacts; pytest covers 82 backend cases and Playwright covers 9 end-to-end flows in CI.",
    features: [
      "CSV supplier-register import with documented schema validation and hard limits, plus a bundled sample dataset",
      "FAISS nearest-neighbor candidate retrieval with website and city+postal blocking (100% candidate recall on the benchmark)",
      "Trained scikit-learn classifier over 19 interpretable features with entity-disjoint train/validation/test splits",
      "Ranked duplicate suggestions with score bars, per-field evidence chips, uncertainty bands, filters, and search",
      "Human review workflow with persisted decisions and a side-by-side comparison drawer; nothing merges automatically",
      "Model evidence view: held-out precision/recall/F1, confusion matrix, baseline comparison, and feature definitions",
      "CSV export combining model output with human decisions, with formula neutralization applied",
      "One-command Docker Compose stack and reproducible dataset generation (seed 42, pinned dependencies)",
    ],
    metrics: [
      { label: "Held-out F1", value: "0.964", note: "trained model vs 0.855 deterministic baseline; 44 unseen entities in the included synthetic benchmark" },
      { label: "Held-out recall", value: "1.000", note: "29 true duplicates recovered that the baseline misses" },
      { label: "Candidate recall", value: "1.000", note: "validation and test splits, FAISS retrieval" },
      { label: "Backend tests", value: "82", note: "pytest cases plus 9 Playwright end-to-end flows in CI" },
    ],
    implementedTechnologies: [
      "Python",
      "Pandas",
      "NumPy",
      "scikit-learn",
      "FAISS",
      "MLflow",
      "FastAPI",
      "Pydantic",
      "SQLAlchemy",
      "PostgreSQL",
      "React",
      "Vite",
      "TypeScript",
      "Tailwind CSS",
      "pytest",
      "Playwright",
      "Docker",
      "GitHub Actions",
    ],
    repositoryUrl: "https://github.com/etalyahsimpson/vendorlens-ai",
    repositoryVerified: true,
    verificationNote:
      "I inspected the public repository directly before publishing. Metrics are measured on the included synthetic benchmark dataset and are not estimates of real-world accuracy for enterprise procurement data; human review remains necessary for uncertain matches.",
    evidence: [
      { label: "GitHub repository", href: "https://github.com/etalyahsimpson/vendorlens-ai", verified: true },
      { label: "Project README", href: "https://github.com/etalyahsimpson/vendorlens-ai/blob/main/README.md", verified: true },
      { label: "Architecture", href: "https://github.com/etalyahsimpson/vendorlens-ai/blob/main/docs/ARCHITECTURE.md", verified: true },
      { label: "ML methodology", href: "https://github.com/etalyahsimpson/vendorlens-ai/blob/main/docs/ML_METHODOLOGY.md", verified: true },
      { label: "Model evaluation", href: "https://github.com/etalyahsimpson/vendorlens-ai/blob/main/reports/model_evaluation.md", verified: true },
      { label: "CI workflow", href: "https://github.com/etalyahsimpson/vendorlens-ai/actions/workflows/ci.yml", verified: true },
    ],
    banner: {
      src: "/projects/vendorlens-ai/vendorlens-banner.svg",
      alt: "VendorLens AI branded banner: intelligent supplier identity resolution and duplicate detection",
      width: 1200,
      height: 400,
    },
    overview: {
      src: "/projects/vendorlens-ai/vendorslens-overview.png",
      alt: "VendorLens AI review workspace showing ranked duplicate candidate pairs with match scores, evidence chips, and decision controls",
      width: 1440,
      height: 900,
      caption:
        "Review Matches workspace: ranked duplicate suggestions with scores, per-field evidence chips, and per-pair decision controls",
    },
    visualVerified: true,
    thumbnail: {
      src: "/projects/vendorlens-ai/portfolio-thumbnail.png",
      alt: "VendorLens AI project branding artwork: navy and cyan supplier-matching illustration with feature tiles and a laptop mockup. Illustrative artwork, not an application screenshot.",
      width: 1672,
      height: 941,
    },
    screenshots: [
      {
        src: "/projects/vendorlens-ai/overview.png",
        alt: "VendorLens AI overview screen with live counts and options to explore sample data or upload a supplier CSV",
        width: 1440,
        height: 1074,
        caption: "Overview: live counts from the active analysis with sample data and CSV upload entry points",
      },
    ],
    socialImage: "/previews/vendorlens-ai.png",
    seoDescription:
      "My VendorLens AI project: supplier entity resolution and duplicate detection with FAISS retrieval, a trained scikit-learn classifier, per-field evidence, and human review of uncertain matches.",
    featured: true,
    relatedSlugs: ["policyguard-ai", "becbarrier", "ripplegate"],
  },
  {
    slug: "becbarrier",
    title: "BECBarrier",
    subtitle: "Business email compromise defense and supplier payment-change verification",
    industry: "Cybersecurity · Application Security · Financial Workflow Controls",
    status: "published",
    statusLabel: "Published",
    oneLineProblem:
      "Business email compromise and fraudulent changes to supplier payment instructions can exploit normal business workflows.",
    cardSummary:
      "My BEC investigation and supplier-payment safeguarding project combines advisory email indicators with governed account-change approvals and auditable transaction controls.",
    problem: [
      "A convincing email can appear to come from a trusted supplier and request an urgent banking change. Pure email analysis can never prove a payment instruction is legitimate, because a compromised real mailbox passes every authentication check.",
      "Detection alone cannot authorize payments. BECBarrier therefore treats every mail signal as advisory and makes supplier bank changes pass a governed, server-enforced workflow that no email-analysis result can bypass.",
    ],
    solution: [
      "I engineered the workflow so every new bank-account instruction enters ON_HOLD, requires a callback to a contact established in the approved directory before the request, requires two distinct eligible approvals, and only then produces a controlled ERP update instruction. No funds move inside BECBarrier, and no live mailbox or ERP integration is established.",
      "The email analysis is explainable and provenance-aware: BEC-01 through BEC-07 deterministic indicators with reason codes and redacted evidence, with untrusted claims (such as forged Authentication-Results headers) never treated as verified. The indicators are deterministic and rule-based, not an AI email classifier.",
      "The authoritative TypeScript API against PostgreSQL enforces the invariants: row locks, idempotency keys, composite unique constraints against concurrent duplicate approvals, immutable revisions that void stale evidence after material edits, tenant-scoped queries with neutral 404s for cross-tenant access, AES-256-GCM encryption for bank fields, and an HMAC-SHA-256 chained append-only audit trail with a verifier CLI.",
    ],
    architectureSummary:
      "A TypeScript/PostgreSQL core (Node.js, Express, Zod, pg, Redis, WebSockets) with an isolated Python analysis service (FastAPI, Pandas, NumPy). The role-aware workbench is an 8-screen Next.js app with TanStack Query, React Hook Form + Zod, and WebSocket-plus-polling realtime. Five versioned reversible migrations with least-privilege DB roles, one-command Docker Compose, and gated GitHub Actions CI across quality, python, integration, build, e2e, and scan stages.",
    features: [
      "Seven deterministic BEC email indicators with reason codes, provenance-aware analysis, and UNTRUSTED_CLAIM handling",
      "Server-enforced payment guard: mandatory ON_HOLD, pre-approved directory callback, dual distinct approval, controlled ERP update instruction only",
      "Immutable revisions: material edits create a new revision and void prior evidence",
      "Idempotent, concurrency-safe transitions exercised by 40+ historical CI duplicate-approval and release attempts; recorded historical evidence, not an independent security validation",
      "AES-256-GCM encrypted bank fields with tenant/supplier/revision AAD binding and keyed equality fingerprints",
      "HMAC-SHA-256 chained, append-only audit trail with a verifier CLI",
      "Tenant-scoped queries everywhere; cross-tenant identifiers return neutral 404s",
      "8-screen role-aware Next.js workbench with realtime updates; 32 email fixtures and 26 executable workflow scenarios",
    ],
    metrics: [
      { label: "Acceptance matrix", value: "T01 – T18", note: "executed across pytest, Jest, and Playwright" },
      { label: "Workflow scenarios", value: "26", note: "executable fixtures plus 32 synthetic email samples" },
      { label: "Concurrency attempts", value: "40+", note: "racing releases and duplicate approvals failed closed in the recorded historical CI runs without corrupting state" },
      { label: "DB migrations", value: "5", note: "versioned and reversible, with least-privilege roles exercised by permission-denial tests in the recorded historical runs" },
    ],
    implementedTechnologies: [
      "TypeScript",
      "Python",
      "Next.js",
      "React",
      "FastAPI",
      "Pydantic",
      "Pandas",
      "NumPy",
      "Node.js",
      "Express",
      "PostgreSQL",
      "Redis",
      "WebSockets",
      "TanStack Query",
      "React Hook Form",
      "Zod",
      "Docker",
      "GitHub Actions",
      "pytest",
      "Playwright",
    ],
    repositoryUrl: "https://github.com/etalyahsimpson/becbarrier",
    repositoryVerified: true,
    verificationNote:
      "I inspected the public repository directly before publishing. BECBarrier does not initiate bank transfers and does not guarantee fraud prevention; it implements governed verification workflows as engineered controls, not a security certification. No live mailbox, ERP, or identity-provider integrations exist in this release. These statements are reconciled against the documented evidence boundaries in the companion research publication (Breaking the BEC Fraud Chain, Version 1.0 independent engineering technical report), which records six historical CI runs (four failed, two succeeded), 36 jobs, 478 step records and 99 selected result extracts as evidence inventory statistics, not security or fraud-prevention performance measurements.",
    evidence: [
      { label: "GitHub repository", href: "https://github.com/etalyahsimpson/becbarrier", verified: true },
      { label: "Project README", href: "https://github.com/etalyahsimpson/becbarrier/blob/main/README.md", verified: true },
      { label: "Engineering case study", href: "https://github.com/etalyahsimpson/becbarrier/blob/main/docs/PROJECT_CASE_STUDY.md", verified: true },
      { label: "Evidence report", href: "https://github.com/etalyahsimpson/becbarrier/blob/main/BECBarrier_Evidence_Report.md", verified: true },
      { label: "CI workflow", href: "https://github.com/etalyahsimpson/becbarrier/actions/workflows/ci.yml", verified: true },
    ],
    banner: {
      src: "/projects/becbarrier/becbarrier-hero.svg",
      alt: "BECBarrier branded banner: verify the sender, protect the payment, preserve the evidence",
      width: 960,
      height: 260,
    },
    overview: {
      src: "/projects/becbarrier/becbarrier-overview.png",
      alt: "BECBarrier security overview dashboard showing bank-change hold counts, alerts by priority, workflow distribution, and recent bank-change activity",
      width: 1280,
      height: 1330,
      caption:
        "Security overview: bank-change holds, alerts by priority, workflow distribution, and recent bank-change activity",
    },
    visualVerified: true,
    researchPublication: {
      title: "Breaking the BEC Fraud Chain",
      version: "1.0",
      statusLabel: "Independent Engineering Technical Report",
      readingPage: "/publications/becbarrier/",
      repositoryUrl: "https://github.com/etalyahsimpson/BECBarrier-Research-Publication",
      workspaceUrl: "https://github.com/users/etalyahsimpson/projects/2",
    },
    thumbnail: {
      src: "/projects/becbarrier/portfolio-thumbnail.png",
      alt: "BECBarrier project branding artwork: charcoal and crimson illustration with an email-fraud theme and control-design feature tiles. Illustrative artwork describing controls, not a certification or a validated fraud detector.",
      width: 1672,
      height: 941,
    },
    screenshots: [
      {
        src: "/projects/becbarrier/bank-change-approval.png",
        alt: "BECBarrier bank-change detail view showing callback verification and dual approval controls",
        width: 1280,
        height: 1032,
        caption: "Bank-change detail: callback verification and dual distinct approval with immutable revisions",
      },
    ],
    socialImage: "/previews/becbarrier.png",
    seoDescription:
      "My BECBarrier project: business email compromise investigation and supplier payment-change safeguarding with deterministic email indicators, independent callbacks, dual approval, and an auditable trail of engineered controls.",
    featured: true,
    relatedSlugs: ["policyguard-ai", "vendorlens-ai", "ripplegate"],
  },
  {
    slug: "ripplegate",
    title: "RippleGate",
    subtitle: "API compatibility and automated release verification",
    industry: "Software Assurance · API Engineering · Release Engineering",
    status: "published",
    statusLabel: "Published",
    oneLineProblem:
      "Producer-side tests can pass while downstream consumers break; API teams need a bounded, traceable method for detecting changes, mapping affected consumers, and evaluating release risk.",
    cardSummary:
      "My API compatibility and release assurance project connects contract changes, registered consumer dependencies, executed consumer tests and evidence-led release decisions.",
    problem: [
      "Producer-side tests can pass while downstream consumers break. API teams need a bounded, traceable method for detecting changes, mapping affected consumers and evaluating release risk.",
      "A green producer pipeline says nothing about the compatibility cost a release imposes on every registered dependent service. That evidence gap is what RippleGate closes with executed, auditable consumer testing rather than assumptions.",
    ],
    solution: [
      "My API compatibility and release assurance project connects contract changes, registered consumer dependencies, executed consumer tests and evidence-led release decisions. A deterministic OpenAPI 3.0/3.1 diff engine records structural changes and directionality at exact JSON pointers. Bounded PostgreSQL migration analysis classifies supported schema changes. A registered consumer graph links changes to affected services; a finding with no registered consumer is unknown coverage, never proof of no consumers.",
      "Controlled, pinned consumer suites run with real assertions, and a deterministic release policy returns BLOCK, REVIEW, PASS or ERROR with an evidence digest. PostgreSQL is the authoritative data store and Redis is queue transport only; the Next.js web interface renders results rather than reclassifying them.",
      "The documented breaking reference change demonstrates the full path: the producer renames customer_id to account_id, the billing contract assertion fails, and the gate produces BLOCK. The compatible control adds an optional field, passes the registered suites, and produces PASS. Two controlled pull requests demonstrate the same expected-negative and compatible cases live on GitHub.",
    ],
    architectureSummary:
      "Python 3.12 services (FastAPI, Pydantic, Celery, psycopg, PyYAML safe loading) with versioned PostgreSQL 16 SQL migrations and a Redis 7 queue. The dashboard is a Next.js App Router application with TypeScript strict, Tailwind CSS and TanStack Query. Node.js/Express reference consumer fixtures execute real assertions; Docker Compose runs the stack and GitHub Actions gates every push and pull request.",
    features: [
      "Bounded, deterministic OpenAPI 3.0/3.1 diff engine with versioned rules and directional request/response semantics",
      "Bounded PostgreSQL migration-risk analysis for supported schema changes",
      "Registered consumer-impact mapping with honest unknown-coverage handling for unregistered edges",
      "Isolated execution of pinned consumer contract suites with real assertions and redacted logs",
      "Deterministic release policy returning BLOCK, REVIEW, PASS or ERROR with an evidence digest",
      "Signed webhook intake with HMAC validation and deduplication",
      "GitHub Actions verification on every push, with controlled breaking and compatible pull requests",
      "Web dashboard that renders recorded evidence and never reclassifies findings",
    ],
    metrics: [
      { label: "pytest tests", value: "145", note: "parser bounds, rule directionality, migration risk, policy calculus, authorization, webhook validation, worker idempotency, runner allowlists" },
      { label: "Reference BLOCK case", value: "1", note: "customer_id renamed to account_id: billing assertion fails, policy returns BLOCK" },
      { label: "Compatible PASS case", value: "1", note: "optional field added: registered suites pass, policy returns PASS" },
      { label: "Controlled PRs", value: "2", note: "PR #1 breaking (gate correctly red) and PR #2 compatible (gate green); demonstration cases, not adoption" },
    ],
    implementedTechnologies: [
      "Python",
      "FastAPI",
      "Pydantic",
      "Celery",
      "PostgreSQL",
      "Redis",
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "TanStack Query",
      "Node.js",
      "Express",
      "pytest",
      "Docker",
      "GitHub Actions",
    ],
    repositoryUrl: "https://github.com/etalyahsimpson/ripplegate",
    repositoryVerified: true,
    verificationNote:
      "I inspected the public repository directly before publishing. The repository documents local and clean-clone verification of the BLOCK and PASS walkthrough; public hosted deployment and customer usage are not established. Unsupported OpenAPI and SQL constructs stay UNKNOWN instead of being guessed, and only registered consumers are mapped.",
    evidence: [
      { label: "GitHub repository", href: "https://github.com/etalyahsimpson/ripplegate", verified: true },
      { label: "Project README", href: "https://github.com/etalyahsimpson/ripplegate/blob/main/README.md", verified: true },
      { label: "Portfolio integration", href: "https://github.com/etalyahsimpson/ripplegate/blob/main/docs/PORTFOLIO_INTEGRATION.md", verified: true },
      { label: "Architecture", href: "https://github.com/etalyahsimpson/ripplegate/blob/main/docs/ARCHITECTURE.md", verified: true },
      { label: "Compatibility rules", href: "https://github.com/etalyahsimpson/ripplegate/blob/main/docs/COMPATIBILITY_RULES.md", verified: true },
      { label: "Reproduce breakage", href: "https://github.com/etalyahsimpson/ripplegate/blob/main/docs/REPRODUCE_BREAKAGE.md", verified: true },
      { label: "Testing evidence", href: "https://github.com/etalyahsimpson/ripplegate/blob/main/docs/TESTING.md", verified: true },
      { label: "Evidence index", href: "https://github.com/etalyahsimpson/ripplegate/blob/main/docs/EVIDENCE_INDEX.md", verified: true },
      { label: "Limitations", href: "https://github.com/etalyahsimpson/ripplegate/blob/main/docs/LIMITATIONS.md", verified: true },
      { label: "Breaking PR #1", href: "https://github.com/etalyahsimpson/ripplegate/pull/1", verified: true },
      { label: "Compatible PR #2", href: "https://github.com/etalyahsimpson/ripplegate/pull/2", verified: true },
    ],
    banner: {
      src: "/projects/ripplegate/ripplegate-banner.svg",
      alt: "RippleGate branded banner: release confidence backed by consumer evidence, with OpenAPI diff, migration risk, consumer graph and executed proof",
      width: 1120,
      height: 240,
    },
    overview: {
      src: "/projects/ripplegate/ripplegate-overview.png",
      alt: "RippleGate dashboard showing analysis runs with their release policy outcomes, loaded live from the API against the PostgreSQL store",
      width: 1440,
      height: 900,
      caption:
        "RippleGate dashboard: analysis runs with their policy outcomes, loaded live from the API against the PostgreSQL store (repository-provided screenshot)",
    },
    visualVerified: true,
    thumbnail: {
      src: "/projects/ripplegate/portfolio-thumbnail.png",
      alt: "RippleGate project branding artwork: blue and violet illustration with API compatibility and release verification feature tiles. Illustrative artwork, not an application screenshot.",
      width: 1672,
      height: 941,
    },
    screenshots: [
      {
        src: "/projects/ripplegate/break-vs-additive.png",
        alt: "RippleGate comparison of a breaking change and an additive change with their classified findings",
        width: 1440,
        height: 900,
        caption: "Breaking versus additive change: classified findings at exact JSON pointers (repository-provided screenshot)",
      },
      {
        src: "/projects/ripplegate/dependency-evidence.png",
        alt: "RippleGate dependency evidence view linking changes to registered consumer services",
        width: 1440,
        height: 900,
        caption: "Dependency evidence: registered consumer graph linking findings to affected services (repository-provided screenshot)",
      },
      {
        src: "/projects/ripplegate/ripplegate-architecture.svg",
        alt: "RippleGate architecture diagram: PostgreSQL as the authoritative store, Redis as queue transport, and the web app rendering recorded results",
        width: 760,
        height: 300,
        caption: "Architecture diagram from the repository documentation: authoritative store, queue transport, and rendering-only web app",
      },
    ],
    socialImage: "/previews/ripplegate.png",
    seoDescription:
      "My RippleGate project: API compatibility and release verification with a deterministic OpenAPI diff engine, PostgreSQL migration analysis, consumer-impact mapping, and executed consumer contract tests behind a BLOCK/REVIEW/PASS release gate.",
    featured: true,
    relatedSlugs: ["policyguard-ai", "vendorlens-ai", "becbarrier"],
  },
  {
    slug: "nourishrelay",
    title: "NourishRelay",
    subtitle: "Food recovery and computational logistics",
    industry: "Distributed Software Engineering · Resource Allocation · Sustainability",
    status: "in-progress",
    statusLabel: "In Progress",
    oneLineProblem:
      "Surplus-food coordination requires tracking quantities, recipient capacity, pickup constraints and handoffs without double booking or losing accountability.",
    cardSummary:
      "I am pursuing an engineering project for capacity-aware resource matching, transactional food allocation and traceable recovery logistics.",
    problem: [
      "Surplus-food coordination requires tracking quantities, recipient capacity, pickup constraints and handoffs without double booking or losing accountability.",
      "The engineering problem is software correctness under concurrency: reservations that never oversubscribe a donation, allocation state that stays consistent, and an auditable trail from offer to verified receipt.",
    ],
    solution: [
      "I am pursuing an engineering project for capacity-aware resource matching, transactional food allocation and traceable recovery logistics. The design is deterministic and explainable recipient matching, partial-quantity reservations using PostgreSQL row locks, consistent inventory allocation, pickup and receipt state tracking, Celery-driven expiry, and reports derived strictly from recorded events. Scoped access, idempotency and validation guard the allocation and handoff constraints.",
      "The system design addresses software correctness and concurrency, not real food-safety decisions or dispatch: the repository and its interface labeling state that all organizations and records are synthetic demonstration data.",
      "Implementation is in progress. The repository already carries the FastAPI service, Celery workers, the Next.js web application, versioned migrations, a synthetic demonstration dataset and committed pytest modules; end-to-end tests, documentation and CI completion are still being finished. Planned capabilities below describe the engineering contract being implemented, not shipped evidence.",
    ],
    architectureSummary:
      "A FastAPI (Python) service with PostgreSQL as the transactional store, Redis and Celery for background work and expiry, and a Next.js App Router web application with TypeScript, Tailwind CSS, TanStack Query and React Hook Form. Docker Compose runs the stack. The matching engine is deterministic and produces explanations; reservations use row locks for concurrency safety.",
    features: [
      "Deterministic, explanation-producing recipient matching over capacity and availability",
      "Partial-quantity reservations with PostgreSQL row locking against oversubscription",
      "Stateful pickup and receipt tracking with transition validation",
      "Idempotent allocation and handoff events with scoped access control",
      "Celery-driven expiry for stale donations and reservations",
      "Reports computed strictly from recorded events",
      "Synthetic demonstration dataset with versioned seed data and role accounts",
    ],
    metrics: [
      { label: "Implementation stage", value: "In progress", note: "backend, workers and web app committed; end-to-end tests, docs and CI are still being completed" },
      { label: "Backend test modules", value: "9", note: "committed pytest modules covering auth, donations, idempotency, matching, reports, concurrency, security, transitions and the worker" },
      { label: "Synthetic organizations", value: "8", note: "versioned demonstration seed data; no real people, businesses or charities are represented" },
    ],
    implementedTechnologies: [
      "Python",
      "FastAPI",
      "PostgreSQL",
      "Redis",
      "Celery",
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "TanStack Query",
      "React Hook Form",
      "Zod",
      "pytest",
      "Jest",
      "Docker",
    ],
    repositoryUrl: "https://github.com/etalyahsimpson/nourishrelay",
    repositoryVerified: true,
    verificationNote:
      "I inspected the public repository directly before publishing. The repository states the implementation is in progress and is being built release-first; interface views shown here are repository-provided screenshots rendered with synthetic demonstration data. No measured food saved, operational efficiency, real beneficiary count, deployment, food-safety guarantee or customer adoption has been established.",
    evidence: [
      { label: "GitHub repository", href: "https://github.com/etalyahsimpson/nourishrelay", verified: true },
      { label: "Project README", href: "https://github.com/etalyahsimpson/nourishrelay/blob/main/README.md", verified: true },
      { label: "Synthetic dataset provenance", href: "https://github.com/etalyahsimpson/nourishrelay/blob/main/data/synthetic/README.md", verified: true },
      { label: "Infrastructure notes", href: "https://github.com/etalyahsimpson/nourishrelay/blob/main/infra/README.md", verified: true },
    ],
    banner: {
      src: "/projects/nourishrelay/nourishrelay-banner.png",
      alt: "NourishRelay project branding artwork: green and gold food-recovery concept illustration with a delivery van and phone mockup. Illustrative concept artwork, not a deployed application.",
      width: 1280,
      height: 360,
    },
    overview: {
      src: "/projects/nourishrelay/nourishrelay-overview.png",
      alt: "NourishRelay dashboard with recovery metrics, coordination queue, recent reservations and failure exceptions, labeled as portfolio demonstration with synthetic records",
      width: 1440,
      height: 900,
      caption:
        "Repository-provided dashboard view with synthetic demonstration data and portfolio-demonstration labeling; implementation is in progress",
    },
    visualVerified: true,
    thumbnail: {
      src: "/projects/nourishrelay/portfolio-thumbnail.png",
      alt: "NourishRelay project branding artwork: green and gold food-recovery concept illustration with a produce crate, delivery van and phone mockup. Illustrative concept artwork, not a deployed application.",
      width: 1672,
      height: 941,
    },
    screenshots: [
      {
        src: "/projects/nourishrelay/matching.png",
        alt: "NourishRelay matching view with open donations and ranked recipient proposals with transparent scoring",
        width: 1440,
        height: 900,
        caption: "Repository-provided matching view: ranked recipients with transparent scoring over synthetic demonstration data",
      },
      {
        src: "/projects/nourishrelay/pickup.png",
        alt: "NourishRelay pickups view listing delivery records with states, failure reasons and recording controls",
        width: 1440,
        height: 900,
        caption: "Repository-provided pickups view: delivery records with states and failure reasons over synthetic demonstration data",
      },
    ],
    socialImage: "/previews/nourishrelay.png",
    seoDescription:
      "My NourishRelay project, in progress: capacity-aware recipient matching, partial-quantity reservations with row locking, transactional allocation and traceable pickups for food-recovery coordination.",
    featured: true,
    relatedSlugs: ["policyguard-ai", "vendorlens-ai", "becbarrier"],
  },
];

export const featuredProjects = projects.filter((p) => p.featured);

/**
 * Project-kind helpers. A project is a PUBLIC REPOSITORY project when, and only
 * when, it carries a public `repositoryUrl`; a PRIVATE CODEBASE project links
 * only its live public website. Every card, case study, footer, contact list,
 * and metadata decision must go through these helpers so the proprietary
 * Atlanai AI source code can never be linked by a component that assumed all
 * projects have public repositories.
 */
export function projectHasPublicRepository(project: PortfolioProject): boolean {
  return typeof project.repositoryUrl === "string" && project.repositoryUrl.length > 0;
}

/** Public repository URL, or undefined for a private-codebase project. */
export function projectRepositoryUrl(project: PortfolioProject): string | undefined {
  return projectHasPublicRepository(project) ? project.repositoryUrl : undefined;
}

/** Live public website of a project, or undefined when it has none. */
export function projectWebsiteUrl(project: PortfolioProject): string | undefined {
  return project.websiteUrl;
}

/** Public-repository projects only (safe for repository link lists). */
export function publicRepositoryProjects(): PortfolioProject[] {
  return projects.filter(projectHasPublicRepository);
}

/** Private-codebase projects only (website link, never a repository). */
export function privateCodebaseProjects(): PortfolioProject[] {
  return projects.filter((project) => !projectHasPublicRepository(project));
}

export function getProject(slug: string): PortfolioProject | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getRelatedProjects(slug: string): PortfolioProject[] {
  const project = getProject(slug);
  if (!project) return [];
  return project.relatedSlugs
    .map((s) => getProject(s))
    .filter((p): p is PortfolioProject => Boolean(p));
}

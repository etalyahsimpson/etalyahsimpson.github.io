/**
 * Work experience registry. Role titles, employers, arrangements, and dates
 * follow the corrected CV exactly. No title inflation, no date adjustments.
 * The Founder role at Atlanai AI is the first entry (October 2026 to present).
 * The two Handshake AI entries are separate role records under the same
 * employer: the first contract (Oct-Nov 2026) ended before the current
 * repository-level benchmark assignment began in December 2026.
 */

export interface ExperienceRole {
  company: string;
  location: string;
  title: string;
  startDate: string;
  endDate: string;
  arrangement: string;
  current: boolean;
  summary: string;
  highlights: string[];
  tags: string[];
}

export const experience: ExperienceRole[] = [
  {
    company: "Atlanai AI",
    location: "Philadelphia, PA",
    title: "Founder",
    startDate: "Oct 2026",
    endDate: "Present",
    arrangement: "Remote",
    current: true,
    summary:
      "I founded Atlanai AI, a technology startup developing an idea-to-product collaboration platform that brings together idea owners, developers, investors and legal professionals.",
    highlights: [
      "Lead product strategy, roadmap development and engineering priorities, translating the startup's vision into actionable product requirements and delivery milestones.",
      "Coordinate technical planning, development responsibilities, architectural decisions and implementation activities.",
      "Oversee product development, implementation reviews, software quality, security considerations and production deployment.",
      "Guide the platform's long-term technical direction, balancing product usability, architectural reliability, scalability and future development priorities.",
    ],
    tags: [
      "Technical Leadership",
      "Product Strategy",
      "Software Project Management",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "PostgreSQL",
      "Netlify",
    ],
  },
  {
    company: "Handshake AI",
    location: "Remote",
    title: "Software Engineer: Repository-Level AI Evaluation & Benchmark Development",
    startDate: "Dec 2026",
    endDate: "Present",
    arrangement: "Contract",
    current: true,
    summary:
      "I work on repository-level AI coding benchmarks, realistic software requirements and evaluation of code changes against maintainer expectations.",
    highlights: [
      "Develop repository-level coding benchmarks for open-source software changes, applying realistic requirements and maintainer expectations.",
      "Analyze existing codebases, dependencies and API contracts to identify compatibility risks and appropriate change boundaries.",
      "Define implementation-independent specifications and automated tests for functional behavior, regression risks and edge cases.",
      "Assess AI-generated changes for pull-request merge readiness, maintainability, repository conventions and scope compliance.",
      "Use Git-based workflows, quality checks and technical rubrics to evaluate engineering quality beyond test outcomes.",
    ],
    tags: [
      "Software Engineering",
      "AI Evaluation",
      "Benchmarking",
      "Repository Analysis",
      "Code Review",
      "Automated Testing",
      "API Compatibility",
      "Git",
    ],
  },
  {
    company: "Handshake AI",
    location: "Remote",
    title: "AI Trainer & Software Engineering Evaluation Specialist",
    startDate: "Oct 2026",
    endDate: "Nov 2026",
    arrangement: "Contract",
    current: false,
    summary:
      "I evaluated AI-generated code and multi-step coding agent workflows, identifying implementation defects and giving structured technical feedback.",
    highlights: [
      "Evaluated AI-generated code for functional correctness, maintainability, security and adherence to technical requirements.",
      "Assessed AI coding agents on realistic tasks, identifying implementation errors, edge cases and deviations from expected outcomes.",
      "Evaluated multi-step agent workflows for reasoning quality, instruction adherence, tool-use accuracy and task completion.",
      "Applied Python, API development, testing and Git-based workflows to provide structured, evidence-based technical feedback.",
    ],
    tags: [
      "AI Evaluation",
      "LLM Evaluation",
      "Python",
      "Software Testing",
      "API Development",
      "Git",
    ],
  },
  {
    company: "9series Inc",
    location: "Seattle, WA",
    title: "Full-Stack / AI Engineer",
    startDate: "Mar 2026",
    endDate: "Present",
    arrangement: "Part-Time · Remote",
    current: true,
    summary:
      "I work on full-stack AI applications, retrieval pipelines, tool-using agents and evaluation-driven software release quality.",
    highlights: [
      "Build full-stack AI applications with Next.js, FastAPI, PostgreSQL and Redis, exposing model-backed features through validated REST APIs.",
      "Design RAG pipelines using LangChain, Pinecone and OpenAI/Anthropic APIs; develop tool-using agents and MCP integrations with permission checks and logging.",
      "Use Claude Code, Cursor, GitHub Copilot and OpenAI Codex to specify changes, review diffs and define test-based acceptance criteria.",
      "Evaluate accuracy, groundedness and instruction adherence with Promptfoo, OpenAI Evals, LangSmith and Inspect in regression workflows.",
      "Collect human feedback in Argilla, classify hallucinations and incomplete or inconsistent outputs, and document corrective recommendations.",
    ],
    tags: [
      "Next.js",
      "FastAPI",
      "LangChain",
      "Pinecone",
      "MCP",
      "Promptfoo",
      "LangSmith",
      "Argilla",
    ],
  },
  {
    company: "Altana AI",
    location: "Brooklyn, NY",
    title: "Machine Learning Engineer",
    startDate: "May 2024",
    endDate: "Feb 2026",
    arrangement: "Hybrid",
    current: false,
    summary:
      "I developed and evaluated machine learning models, NLP workflows and model-backed services, with experiment tracking and reproducibility.",
    highlights: [
      "Developed classical and neural models using Python, scikit-learn and PyTorch; prepared features and training data with Pandas, NumPy and Label Studio.",
      "Fine-tuned Hugging Face Transformers for text classification and named-entity recognition; integrated OpenAI and Anthropic APIs for extraction and summarization.",
      "Built semantic search and RAG prototypes with sentence embeddings, FAISS and LangChain.",
      "Tracked experiments with MLflow and Weights & Biases; evaluated precision, recall, F1, confusion matrices and RAG quality using Ragas and DeepEval.",
      "Packaged models as Dockerized FastAPI services on AWS and reviewed AI-assisted code before merging.",
    ],
    tags: [
      "Python",
      "PyTorch",
      "scikit-learn",
      "Hugging Face",
      "FAISS",
      "LangChain",
      "MLflow",
      "FastAPI",
    ],
  },
  {
    company: "InductEV",
    location: "King of Prussia, PA",
    title: "Full-Stack Developer",
    startDate: "Jan 2024",
    endDate: "Mar 2024",
    arrangement: "Contract",
    current: false,
    summary:
      "I developed customer-facing applications, validated APIs, real-time features and background-processing workflows.",
    highlights: [
      "Developed React/Next.js applications using TypeScript, Tailwind CSS, TanStack Query, React Hook Form and Zod.",
      "Built FastAPI and Node.js/Express REST APIs with Pydantic validation, JWT/OAuth2 authentication and authorization.",
      "Delivered WebSocket live tracking and notifications, plus Celery/Redis background jobs for reports, imports and email.",
      "Modeled PostgreSQL schemas and SQL queries, integrated MongoDB, and deployed Dockerized services to AWS/Linux using Bash automation.",
      "Implemented pytest, Jest and Playwright tests, exercised APIs in Postman and participated in GitHub pull-request reviews.",
    ],
    tags: [
      "React",
      "Next.js",
      "TypeScript",
      "FastAPI",
      "WebSockets",
      "Celery",
      "PostgreSQL",
      "Playwright",
    ],
  },
  {
    company: "Hertz",
    location: "Philadelphia, PA",
    title: "Full-Stack Developer, CRM System",
    startDate: "Jan 2022",
    endDate: "Nov 2023",
    arrangement: "Hybrid",
    current: false,
    summary:
      "I supported Salesforce Marketing Cloud CRM development, enterprise integrations and customer-facing functionality under senior-engineer review.",
    highlights: [
      "Supported CRM development under senior-engineer review, implementing scoped features and maintaining existing functionality.",
      "Built Salesforce Marketing Cloud components, email templates and landing pages using HTML, CSS, JavaScript and AMPscript.",
      "Developed and tested Apex and Java components; reconciled customer data using SQL and SOQL to identify inconsistencies.",
      "Supported REST/SOAP integrations, AWS S3/Lambda processing and defect triage; documented failures and escalated complex issues.",
      "Participated in Git-based code reviews, performance checks and business user acceptance testing (UAT), recording results and technical updates.",
    ],
    tags: [
      "Salesforce Marketing Cloud",
      "AMPscript",
      "SOQL",
      "Apex",
      "REST/SOAP",
      "AWS S3",
      "AWS Lambda",
    ],
  },
];

/**
 * Derived counts. Every displayed role and employer total must come from the
 * registry so no hardcoded figure can go stale when a role is added.
 */
export const roleCount = experience.length;
export const employerCount = new Set(experience.map((role) => role.company)).size;

/** "7 role records" / "1 role record": plural-aware record count. */
export function roleRecordLabel(count: number): string {
  return `${count} role record${count === 1 ? "" : "s"}`;
}

/** "7 employers" / "1 employer": plural-aware employer count. */
export function employerLabel(count: number): string {
  return `${count} employer${count === 1 ? "" : "s"}`;
}

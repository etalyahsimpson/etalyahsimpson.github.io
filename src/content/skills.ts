/**
 * Skills registry, grouped by engineering purpose. Categories and entries come
 * from the corrected CV. These are CV-level capabilities, not a claim that each
 * named tool appears in every portfolio repository. Project-specific badges are
 * independently verified from repository evidence in projects.ts.
 */

export interface SkillGroup {
  id: string;
  title: string;
  context: string;
  skills: string[];
  homecard: boolean;
}

export const skillGroups: SkillGroup[] = [
  {
    id: "software-engineering-assurance",
    title: "Software Engineering & Assurance",
    context:
      "How I specify, verify and review engineering work with reproducible evidence.",
    skills: [
      "System architecture",
      "Requirements engineering",
      "Repository analysis",
      "Specification-based verification",
      "Deterministic evaluation",
      "Pull-request review",
      "Change-scope control",
      "Reproducibility",
      "Technical Leadership",
      "Product Strategy",
      "Software Project Management",
    ],
    homecard: true,
  },
  {
    id: "languages",
    title: "Languages",
    context:
      "The languages I work in daily across product code, data processing, and automation scripts.",
    skills: ["TypeScript", "JavaScript", "Python", "Java", "Apex", "SQL", "HTML", "CSS", "Bash"],
    homecard: true,
  },
  {
    id: "frontend",
    title: "Frontend",
    context:
      "Component-driven interfaces I build with typed state management and validated forms.",
    skills: [
      "React",
      "Next.js",
      "Tailwind CSS",
      "TanStack Query",
      "React Hook Form",
      "Zod",
      "Accessible UI Development",
    ],
    homecard: true,
  },
  {
    id: "backend",
    title: "Backend & APIs",
    context:
      "Service boundaries I design with validated contracts, authentication, and asynchronous work.",
    skills: [
      "FastAPI",
      "Node.js",
      "Express.js",
      "Pydantic",
      "Celery",
      "REST APIs",
      "SOAP",
      "WebSockets",
      "JWT/OAuth2",
      "OpenAPI",
      "Backward compatibility",
      "Input Validation",
    ],
    homecard: true,
  },
  {
    id: "ai-ml",
    title: "AI & Machine Learning",
    context:
      "How I build classical and neural models, retrieval pipelines, and production LLM integrations.",
    skills: [
      "PyTorch",
      "scikit-learn",
      "Pandas",
      "NumPy",
      "Hugging Face Transformers",
      "LangChain",
      "MLflow",
      "FAISS",
      "Pinecone",
      "OpenAI APIs",
      "Anthropic APIs",
    ],
    homecard: true,
  },
  {
    id: "ai-evaluation",
    title: "AI Evaluation",
    context:
      "How I score accuracy, groundedness, and agent safety with reproducible regression evidence. LLM and coding agent evaluation are specializations within this group.",
    skills: [
      "Coding benchmark development",
      "Technical rubrics",
      "Promptfoo",
      "DeepEval",
      "Ragas",
      "OpenAI Evals",
      "LangSmith",
      "Weights & Biases",
      "Label Studio",
      "Argilla",
      "Inspect (UK AISI)",
    ],
    homecard: true,
  },
  {
    id: "agentic",
    title: "Agentic Coding",
    context:
      "How I specify, review, and gate AI-generated code with test-based acceptance criteria.",
    skills: [
      "Claude Code",
      "MCP",
      "GitHub Copilot",
      "Cursor",
      "OpenAI Codex",
    ],
    homecard: true,
  },
  {
    id: "testing",
    title: "Testing",
    context: "Unit, integration, and end-to-end coverage I treat as a release gate, not an afterthought.",
    skills: [
      "Automated test design",
      "Regression and schema validation",
      "pytest",
      "Jest",
      "React Testing Library",
      "Playwright",
      "Postman",
    ],
    homecard: true,
  },
  {
    id: "secure-systems",
    title: "Secure Systems & Application Controls",
    context:
      "Secure-systems and transaction-control design concepts documented across my independent engineering projects. These are engineering capabilities and documented project design concepts, not cybersecurity certifications or specialist credentials.",
    skills: [
      "Secure API design",
      "Tenant-scoped access controls",
      "Tenant-scoped RBAC",
      "CSRF protection",
      "MIME/.eml parsing",
      "AES-256-GCM",
      "HMAC",
      "Audit trails",
      "Idempotency",
      "Transactional integrity",
      "Concurrent transaction handling",
      "Approval workflow design",
      "Separation of duties",
      "Auditability",
      "Evidence and authorization boundaries",
      "Advisory-only AI architectures",
      "Cloudflare Turnstile",
      "Rate Limiting",
    ],
    homecard: true,
  },
  {
    id: "infrastructure",
    title: "Infrastructure & Data",
    context: "The deployment and data infrastructure I work with: containers, cloud services, serverless deployment, and operational data stores.",
    skills: [
      "Git/GitHub",
      "Linux",
      "Docker",
      "AWS (S3, Lambda)",
      "PostgreSQL",
      "Neon PostgreSQL",
      "MongoDB",
      "Redis",
      "Netlify",
      "Serverless Functions",
      "GitHub Actions",
      "DNS and TLS Configuration",
    ],
    homecard: false,
  },
  {
    id: "crm",
    title: "CRM & Integrations",
    context: "Enterprise marketing platform development and system-to-system data flows I've delivered.",
    skills: ["Salesforce Marketing Cloud", "AMPscript", "SOQL"],
    homecard: false,
  },
];

/** Compact hero/summary selection. */
export const heroSkills = [
  "Next.js",
  "TypeScript",
  "FastAPI",
  "Python",
  "LangChain",
  "Promptfoo",
  "PyTorch",
  "PostgreSQL",
];

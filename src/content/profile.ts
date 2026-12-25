/**
 * Professional identity, permitted public facts only.
 *
 * Privacy contract (see docs/CONTENT_PROVENANCE.md):
 * - Gmail (pre-addressed compose) is the public direct-contact channel for
 *   software engineering, AI engineering, employment, consulting and technical
 *   collaboration enquiries; a separate Atlanai AI enquiries channel reaches the
 *   company mailbox (etalyahsimpson@atlanai.net) for company, platform and
 *   collaboration questions. Raw addresses are never rendered as visible text.
 *   The current LinkedIn profile is the sole approved professional profile
 *   link, and the ORCID iD is a public research identifier, not an
 *   additional direct-contact method.
 * - No phone number, messaging handle, or social-messaging profile is published.
 * - Facts are derived from the owner's private CV but re-authored as portfolio copy.
 */

export interface Profile {
  name: string;
  firstName: string;
  lastName: string;
  /** One-line identity used for listings and previews. */
  identityLine: string;
  /** Hero secondary heading (professional title). */
  heroTitle: string;
  /** Hero third-level competencies, one inner array per rendered line. */
  heroCompetencies: string[][];
  location: string;
  email: string;
  yearsBadge: string;
  githubProfile: string;
  portfolioUrl: string;
  heroValue: string;
  aboutParagraphs: string[];
  aboutPositioning: string[];
  focusAreas: { title: string; description: string }[];
}

export const profile: Profile = {
  name: "Etalyah Simpson",
  firstName: "Etalyah",
  lastName: "Simpson",
  identityLine: "Software & AI Engineering | Agentic Coding | Software Security | AI Evaluation | Full-Stack",
  heroTitle: "Software & AI Engineering",
  heroCompetencies: [
    ["Agentic Coding", "Software Security"],
    ["AI Evaluation", "Full-Stack"],
  ],
  location: "Philadelphia, PA",
  email: "etalyahsimpson.tech@gmail.com",
  yearsBadge: "4+ years professional experience",
  githubProfile: "https://github.com/etalyahsimpson",
  portfolioUrl: "https://etalyahsimpson.github.io/",

  heroValue:
    "I am a software and AI engineer with over four years of professional experience in full-stack development, machine learning, enterprise integrations, and AI evaluation. My work focuses on building reliable, secure software systems through agentic coding, backend architecture, automated verification, and evidence-based engineering.",

  aboutParagraphs: [
    "I am a software and AI engineer with over four years of professional experience in full-stack applications, machine learning, model-backed services and enterprise integrations.",
    "My work focuses on reliable software systems and evaluating AI-generated solutions against real engineering requirements. I work with agentic coding, repository-level benchmark development, automated test design, API compatibility and specification-based verification. My technical experience includes Python, TypeScript, Next.js, React, FastAPI, Node.js, PostgreSQL and Redis, together with retrieval-augmented generation (RAG), Model Context Protocol (MCP), and LLM evaluation.",
    "I am also the Founder of Atlanai AI, a technology startup developing an idea-to-product collaboration platform. In this role, I provide technical direction, coordinate software development, manage product priorities and oversee engineering delivery. This work draws on my experience in software architecture, technical leadership, project management and translating product requirements into functional applications.",
    "Beyond my professional engagements, I pursue independent engineering projects in AI system assurance, supplier entity resolution, cybersecurity, resource allocation and API release verification. I treat secure systems, governed backend workflows and transactional integrity as complementary focus areas within my software engineering work, rather than a separate specialization. I direct AI-assisted development workflows, with an emphasis on clear specifications, code review, reproducible tests and transparent engineering evidence. My independent technical report, Specification-Based Verification and Assurance of AI-Enabled Software Systems, documents a practical engineering case study and the boundaries of its verification mechanisms, and my research publication Breaking the BEC Fraud Chain (Version 1.0 independent engineering technical report) examines Business Email Compromise and supplier-payment safeguarding through governed transaction workflows and historical engineering verification evidence.",
    "I am currently a PhD student in Machine Learning and AI at Carnegie Mellon University, with a research focus on deep learning. I am interested in connecting software engineering, artificial intelligence, automated verification and practical research to solve meaningful technical problems.",
  ],

  aboutPositioning: [
    "Software and AI engineering across product, service and integration work",
    "Reliable systems: validated APIs, secure data flows, reproducible testing",
    "Evidence-based evaluation of AI-generated solutions",
    "Founder of Atlanai AI: technical direction, product priorities and engineering delivery",
  ],

  focusAreas: [
    {
      title: "Software & AI Engineering",
      description:
        "Full-stack applications, validated APIs, model-backed services, secure data flows, governed transaction workflows and reproducible testing.",
    },
    {
      title: "Full-Stack Development",
      description:
        "Typed React and Next.js interfaces, FastAPI and Node.js services with validated contracts, PostgreSQL and Redis data stores, and automated tests treated as a release gate.",
    },
    {
      title: "Agentic Coding",
      description:
        "Repository analysis, precise task specifications, review of AI-generated diffs, tool integrations and test-based acceptance criteria.",
    },
    {
      title: "Software Security",
      description:
        "Secure API design, tenant-scoped access controls, approval workflow design, audit trails and transactional integrity. A complementary capability within my software engineering work, not a separate cybersecurity specialization.",
    },
    {
      title: "AI Evaluation & Software Assurance",
      description:
        "LLM, RAG and coding agent evaluation, benchmark development, technical rubrics, failure analysis, specification-based verification and deterministic evaluation.",
    },
  ],
};

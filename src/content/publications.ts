/**
 * Publication registry: independent technical publications.
 *
 * Facts below come from the published report's public metadata (title,
 * subtitle, version, date, case study, PDF identity) and its released
 * checksum. No DOI, institutional affiliation, external peer review, or
 * Google Scholar indexing is claimed, because none is established. ORCID is
 * the owner-confirmed public research identifier, not a contact channel.
 */

export interface PublicationLink {
  label: string;
  href: string;
}

export interface Publication {
  slug: string;
  title: string;
  subtitle: string;
  author: string;
  type: string;
  version: string;
  publicationDate: string;
  visibleLabel: string;
  language: string;
  pages: number;
  caseStudy: string;
  orcid: string;
  abstract: string;
  entry: string[];
  evidenceSummary: string[];
  contribution: string;
  citation: string;
  primaryActions: PublicationLink[];
  resources: PublicationLink[];
}

export const publication: Publication = {
  slug: "specification-based-verification-and-assurance",
  title: "Specification-Based Verification and Assurance of AI-Enabled Software Systems",
  subtitle:
    "Architecture, Deterministic Evaluation Semantics, and Reproducible Engineering Evidence",
  author: "Etalyah Simpson",
  type: "Independent Engineering Technical Report",
  version: "1.4",
  publicationDate: "December 15, 2026",
  visibleLabel: "Independent Technical Report | Version 1.4 | December 2026",
  language: "English (US)",
  pages: 15,
  caseStudy: "PolicyGuard AI (listed separately as a software project)",
  orcid: "0009-0003-8406-6364",

  abstract:
    "AI-enabled software systems require explicit, inspectable verification of structured outputs and proposed actions. The PolicyGuard AI engineering case study implements a bounded, deterministic approach to inspecting those obligations through a shared TypeScript evaluation core, a browser workbench, REST and Model Context Protocol interfaces, and an offline regression provider. The report formalizes the implemented checks, analyzes the architecture and its trust assumptions, and distinguishes source-level properties from engineering execution evidence and descriptive measurements. The resulting engineering account documents implementation behavior and evidence boundaries rather than independently validated detector performance or scientific novelty.",

  entry: [
    "I directed the development and technical assessment of a bounded engineering case study investigating how explicit specifications and deterministic verification can support assurance in AI-enabled software systems. The report documents the PolicyGuard AI architecture, formal evaluation semantics, structured verification contracts, REST and MCP interfaces, and repeatable evidence procedures.",
    "The documented results comprise eleven verification predicates, 163 passing Jest tests across 14 historical CI suites, 51 successful offline regression assertions and 13 passing browser tests. I also personally conducted documented local runs with 49/49 passing core tests and 43/43 successful native schema validations. These are separate evidence categories. The schema validations verify input acceptance and preservation, not evaluator accuracy. The report discusses structural conformance, semantic correctness, operational authorization and the boundaries of what the evidence establishes.",
    "My contribution was project-level conceptualization, project administration, supervision and local validation. The publication transparently documents autonomous AI-assisted software implementation, technical analysis, drafting and review. It is an independent engineering technical report, not an externally peer-reviewed paper or security certification.",
  ],

  evidenceSummary: [
    "The report's synthetic development collection contains 43 admitted inputs, six constructed families and 13 distinct contracts; 330 represented and 143 absent predicate-condition positions are descriptive input characteristics, not evaluation outcomes.",
  ],

  contribution:
    "Etalyah Simpson established the objectives and scope, commissioned and directed the engineering work, coordinated its technical assessment, made methodological and publication decisions, and personally conducted the documented local regression and native schema-validation runs. GLM-5.3 (Z.ai) implemented the software, tests, continuous integration and assets autonomously under the project specification; separate ChatGPT interactions assisted technical analysis, literature review, data preparation, manuscript drafting and editing, and technical review; GitHub provided repository hosting and engineering execution infrastructure. The work was not independently repeated by the reviewer.",

  citation:
    "Simpson, E. (2026). Specification-based verification and assurance of AI-enabled software systems: Architecture, deterministic evaluation semantics, and reproducible engineering evidence (Version 1.4) [Independent engineering technical report]. https://etalyahsimpson.github.io/ai-software-verification-and-assurance/",

  primaryActions: [
    { label: "Read the publication site", href: "https://etalyahsimpson.github.io/ai-software-verification-and-assurance/" },
    { label: "Read the full report (PDF)", href: "https://github.com/etalyahsimpson/ai-software-verification-and-assurance/releases/download/v1.4/Software_Verification_and_Assurance_v1.4.pdf" },
    { label: "ORCID research profile", href: "https://orcid.org/0009-0003-8406-6364" },
  ],

  resources: [
    { label: "Versioned release v1.4", href: "https://github.com/etalyahsimpson/ai-software-verification-and-assurance/releases/tag/v1.4" },
    { label: "Publication documentation repository", href: "https://github.com/etalyahsimpson/ai-software-verification-and-assurance" },
    { label: "Research overview", href: "https://github.com/etalyahsimpson/ai-software-verification-and-assurance/blob/main/research/research-overview.md" },
    { label: "Related work", href: "https://github.com/etalyahsimpson/ai-software-verification-and-assurance/blob/main/research/related-work.md" },
    { label: "Methodology", href: "https://github.com/etalyahsimpson/ai-software-verification-and-assurance/blob/main/research/methodology.md" },
    { label: "System architecture", href: "https://github.com/etalyahsimpson/ai-software-verification-and-assurance/blob/main/engineering/system-architecture.md" },
    { label: "Verification semantics", href: "https://github.com/etalyahsimpson/ai-software-verification-and-assurance/blob/main/engineering/verification-semantics.md" },
    { label: "Reproducibility and evidence", href: "https://github.com/etalyahsimpson/ai-software-verification-and-assurance/blob/main/engineering/reproducibility-and-evidence.md" },
    { label: "Proof of concept", href: "https://github.com/etalyahsimpson/ai-software-verification-and-assurance/blob/main/engineering/proof-of-concept.md" },
    { label: "Citation metadata (CITATION.cff)", href: "https://github.com/etalyahsimpson/ai-software-verification-and-assurance/blob/main/CITATION.cff" },
    { label: "Publication metadata", href: "https://github.com/etalyahsimpson/ai-software-verification-and-assurance/blob/main/publication/metadata.json" },
    { label: "File checksums", href: "https://github.com/etalyahsimpson/ai-software-verification-and-assurance/blob/main/publication/SHA256SUMS.txt" },
    { label: "Distribution and attribution", href: "https://github.com/etalyahsimpson/ai-software-verification-and-assurance/blob/main/RIGHTS.md" },
  ],
};

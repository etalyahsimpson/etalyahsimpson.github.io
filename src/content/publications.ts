/**
 * Publication registry: independent engineering research publications.
 *
 * Facts below come from each work's public metadata (title, subtitle,
 * version, date, case study, PDF identity) and its released checksum.
 * No DOI, institutional affiliation, external peer review, or Google
 * Scholar indexing is claimed, because none is established. ORCID is
 * the owner-confirmed public research identifier, not a contact channel.
 *
 * The registry is a typed array: entry order is presentation order
 * (latest research work first). The BECBarrier manuscript is a public
 * review candidate: its status, disclosure, and distribution notice are
 * carried per entry so no viewer assumes a formally released publication.
 */

export interface PublicationLink {
  label: string;
  href: string;
}

/** Publication lifecycle: released, or publicly readable but not released. */
export type PublicationStatus = "published" | "review-candidate";

/** Approved promotional artwork metadata for cards and banners. */
export interface PublicationThumbnail {
  src: string;
  alt: string;
  width: number;
  height: number;
}

/** Optional document metadata for manuscripts read through this site. */
export interface PublicationDocumentInfo {
  pages: number;
  chapters?: number;
  references?: number;
  tables?: number;
  diagrams?: number;
  appendices?: number;
  /** SHA-256 of the exact public manuscript bytes, when published. */
  checksum?: string;
  /** Commit-pinned public source URL the reader resolves to. */
  pdfSource?: string;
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
  /**
   * Original contribution record, kept verbatim as the attribution trail.
   * The rendered pages do not repeat it as a standalone disclosure section;
   * the manuscript and research repository carry the full disclosures.
   */
  contribution: string;
  citation: string;
  primaryActions: PublicationLink[];
  resources: PublicationLink[];
  /** Lifecycle status: never assume every entry is Published or has a released PDF. */
  status: PublicationStatus;
  statusLabel: string;
  /** Approved promotional artwork (2:1), when one exists. */
  thumbnail?: PublicationThumbnail;
  /** Primary reading destination: portfolio reading page or external site. */
  readHref: string;
  /** True when the reading destination is a portfolio route (static export path). */
  readInternal: boolean;
  /** Research/publication repository URL. */
  repositoryUrl?: string;
  /** Optional document metadata (page count, structure, checksum, source). */
  documentInfo?: PublicationDocumentInfo;
  /** Per-publication disclosure and distribution notice (research integrity). */
  disclosure?: string;
}

/**
 * BECBarrier research publication. Facts sourced from the public research
 * repository (README, publication record, verification summary, reuse
 * notice) and the verified manuscript bytes. The v1.0 PDF is a review
 * candidate published read-only: rights, DOI, and final release remain
 * pending, and the distribution notice says so explicitly.
 */
export const becbarrierPublication: Publication = {
  slug: "becbarrier",
  title: "Breaking the BEC Fraud Chain",
  subtitle: "Advanced Digital Defense Against Business Email Compromise",
  author: "Etalyah Simpson",
  type: "Working Paper / Independent Engineering Technical Report",
  version: "1.0",
  publicationDate: "December 22, 2026",
  visibleLabel: "Working Paper | Version 1.0 | Review Candidate | December 2026",
  language: "English (US)",
  pages: 97,
  caseStudy: "BECBarrier (software case study listed separately as a project)",
  orcid: "0009-0003-8406-6364",

  abstract:
    "BECBarrier investigates the separation of message provenance, workforce identity, and authority to approve financial transactions. This independent engineering case study examines Business Email Compromise and supplier-payment safeguarding through secure application architecture, governed transaction workflows, deterministic email analysis, identity and authorization boundaries, and historical engineering verification evidence. The engineering demonstrator uses synthetic-intended case material, deterministic advisory processing, an independently governed financial authorization workflow, and historical verification evidence. It does not establish deployment, measured fraud reduction, or external settlement.",

  entry: [
    "I directed the research and technical assessment of an independent engineering case study examining how Business Email Compromise and fraudulent supplier payment-change requests can be contained through governed application design. The 97-page technical report documents the BECBarrier architecture, trust and authority separation, deterministic email analysis boundaries, transactional integrity mechanisms, and the historical engineering verification evidence, together with its negative findings and assurance gaps.",
    "The report's historical documentary evidence covers six revision-associated continuous-integration runs (four failed, two succeeded), 36 jobs, 478 step records, and 99 selected result extracts. These are evidence inventory statistics, not pass-rate, production-security, or fraud-prevention performance measurements. No new software execution, independent reproduction, or model evaluation is claimed.",
    "My contribution was project-level conceptualization, research direction, and publication decisions. The manuscript is shared as a v1.0 review candidate: it retains its review-draft labelling, and the final publication version remains pending explicit release approval.",
  ],

  evidenceSummary: [
    "Historical documentary evidence covers six revision-associated runs (four failed, two successful), 36 jobs, 478 step records, and 99 selected result extracts. These are counts of historical evidence records, not pass-rate, production-security, or efficacy measurements.",
    "The engineering case study records selected unit, integration, security, build, and browser observations; negative results and reporting and fixture limitations remain qualified in the full report. No new software execution, independent reproduction, or model evaluation has been claimed.",
  ],

  contribution:
    "Etalyah Simpson established the research objectives and scope, directed the engineering investigation, and made the methodological and publication decisions. GLM-5.3 (Z.ai) was identified in engineering assignments; ChatGPT supported documentary research, manuscript preparation, and separate-context technical review. This is not an externally peer-reviewed journal publication, and no optional reproduction or AI pilot was performed. Author declaration: no external funding; no competing interests.",

  citation:
    "Simpson, E. (2026). Breaking the BEC fraud chain: Advanced digital defense against business email compromise (Version 1.0, review candidate) [Working paper / independent engineering technical report]. https://etalyahsimpson.github.io/publications/becbarrier/",

  primaryActions: [
    { label: "Read publication", href: "/publications/becbarrier/" },
    { label: "Research repository", href: "https://github.com/etalyahsimpson/BECBarrier-Research-Publication" },
    { label: "ORCID research profile", href: "https://orcid.org/0009-0003-8406-6364" },
  ],

  resources: [
    { label: "Research publication repository", href: "https://github.com/etalyahsimpson/BECBarrier-Research-Publication" },
    { label: "Publication record (publication/)", href: "https://github.com/etalyahsimpson/BECBarrier-Research-Publication/tree/main/publication" },
    { label: "Research methodology and evidence boundaries", href: "https://github.com/etalyahsimpson/BECBarrier-Research-Publication/tree/main/research-methodology" },
    { label: "Verification summary", href: "https://github.com/etalyahsimpson/BECBarrier-Research-Publication/tree/main/verification-summary" },
    { label: "Architecture overview", href: "https://github.com/etalyahsimpson/BECBarrier-Research-Publication/tree/main/architecture" },
    { label: "Citation metadata (CITATION.cff)", href: "https://github.com/etalyahsimpson/BECBarrier-Research-Publication/blob/main/CITATION.cff" },
    { label: "Reuse notice", href: "https://github.com/etalyahsimpson/BECBarrier-Research-Publication/blob/main/REUSE-NOTICE.md" },
    { label: "GitHub research project workspace", href: "https://github.com/users/etalyahsimpson/projects/2" },
    { label: "BECBarrier software repository", href: "https://github.com/etalyahsimpson/becbarrier" },
  ],

  status: "review-candidate",
  statusLabel: "Working Paper · Review Candidate",
  thumbnail: {
    src: "/publications/becbarrier/becbarrier-publication-banner.webp",
    alt: "Breaking the BEC Fraud Chain promotional artwork: a protective shield over an email and payment document with red threat illumination. Approved promotional illustration, not an application screenshot or evidence of deployed software.",
    width: 1280,
    height: 640,
  },
  readHref: "/publications/becbarrier/",
  readInternal: true,
  repositoryUrl: "https://github.com/etalyahsimpson/BECBarrier-Research-Publication",
  documentInfo: {
    pages: 97,
    chapters: 13,
    references: 56,
    tables: 42,
    diagrams: 8,
    appendices: 4,
    checksum: "a6936c6003d522b79e1aba71b28e52e822c5f625eda30bb53f834a6120eca71d",
    pdfSource:
      "https://raw.githubusercontent.com/etalyahsimpson/BECBarrier-Research-Publication/227531583442379adc17ab719705c99ce6ff39c6/publication/Breaking_the_BEC_Fraud_Chain_Metadata_Updated_Candidate_v1.0.pdf",
  },
  disclosure:
    "The manuscript is publicly available as a v1.0 review candidate (working paper). It has completed bounded technical/editorial review and retains its review-draft labelling; it is not a formally released, peer-reviewed, or independently certified publication. No DOI, institutional endorsement, external peer review, independent reproduction, production fraud reduction, security certification, or unverified indexing is claimed. Distribution: publication rights are pending; no active public reuse license is granted (the author prefers CC BY 4.0 for the final PDF, which is a preference, not a grant). The cover-matched social-preview artwork is an AI-generated promotional illustration, not a technical diagram or evidence of deployed software.",
};

/**
 * Published independent technical report (unchanged publication
 * information): Specification-Based Verification and Assurance of
 * AI-Enabled Software Systems, v1.4.
 */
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
    "My contribution was project-level conceptualization, project administration, supervision and local validation. It is an independent engineering technical report, not an externally peer-reviewed paper or security certification.",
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

  status: "published",
  statusLabel: "Published",
  readHref: "https://etalyahsimpson.github.io/ai-software-verification-and-assurance/",
  readInternal: false,
  repositoryUrl: "https://github.com/etalyahsimpson/ai-software-verification-and-assurance",
};

/** Publication registry in presentation order: latest research work first. */
export const publications: Publication[] = [becbarrierPublication, publication];

/** Backward-compatible lookup helpers. */
export function getPublication(slug: string): Publication | undefined {
  return publications.find((entry) => entry.slug === slug);
}

export function getPublicationRepositoryUrl(entry: Publication): string | undefined {
  return entry.repositoryUrl;
}

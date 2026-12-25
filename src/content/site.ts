/**
 * Central site constants: canonical URLs and navigation structure.
 * The production origin is the GitHub Pages user site root.
 */

export const SITE = {
  title: "Etalyah Simpson",
  origin: "https://etalyahsimpson.github.io",
  url: "https://etalyahsimpson.github.io/",
  tagline: "Software & AI Engineering | Agentic Coding | Software Security",
  description:
    "I'm Etalyah Simpson, a software and AI engineer specializing in agentic coding, software security, AI evaluation and full-stack development, and Founder of Atlanai AI.",
  owner: "Etalyah Simpson",
  year: new Date().getFullYear(),
} as const;

/**
 * Canonical external contact destinations. These are the ONLY approved
 * outbound contact links; components must reference them from here rather
 * than hardcoding URLs. Raw addresses are never rendered as visible text.
 */
export const EXTERNAL_LINKS = {
  githubProfile: "https://github.com/etalyahsimpson",
  email: "etalyahsimpson.tech@gmail.com",
  /** Pre-addressed Gmail composition view (primary email action). */
  gmailCompose:
    "https://mail.google.com/mail/?view=cm&fs=1&to=etalyahsimpson.tech%40gmail.com",
  /** Owner-confirmed CURRENT LinkedIn profile (the sole LinkedIn destination). */
  linkedinProfile: "https://www.linkedin.com/in/etaly-queen/",
  /** Owner-confirmed ORCID researcher profile (public research identifier). */
  orcidProfile: "https://orcid.org/0009-0003-8406-6364",
  /** Independent technical report: dedicated publication site. */
  publicationSite:
    "https://etalyahsimpson.github.io/ai-software-verification-and-assurance/",
  /** Independent technical report: versioned release PDF (exact released bytes). */
  publicationPdf:
    "https://github.com/etalyahsimpson/ai-software-verification-and-assurance/releases/download/v1.4/Software_Verification_and_Assurance_v1.4.pdf",
  /** BECBarrier research: research publication repository. */
  becbarrierResearchRepo: "https://github.com/etalyahsimpson/BECBarrier-Research-Publication",
  /** BECBarrier research: existing GitHub research project workspace. */
  becbarrierResearchWorkspace: "https://github.com/users/etalyahsimpson/projects/2",
  /** BECBarrier research: commit-pinned public manuscript source (the only public copy of the
   * Version 1.0 report, exact verified bytes, read-only; the repository file keeps its original
   * upload filename and draft-era cover stamp). */
  becbarrierPublicationPdf:
    "https://raw.githubusercontent.com/etalyahsimpson/BECBarrier-Research-Publication/227531583442379adc17ab719705c99ce6ff39c6/publication/Breaking_the_BEC_Fraud_Chain_Metadata_Updated_Candidate_v1.0.pdf",
  /** Atlanai AI: official public company website (the only public Atlanai AI destination). */
  atlanaiWebsite: "https://atlanai.net",
  /** Atlanai AI: official company symbol, copied byte-for-byte into public/brand/. */
  atlanaiSymbolSource: "https://atlanai.net/brand/atlanai-symbol.svg",
  /** Atlanai AI company email: the only approved destination for Atlanai AI enquiries. */
  atlanaiEmail: "etalyahsimpson@atlanai.net",
  /** Pre-addressed Gmail composition view for Atlanai AI enquiries. */
  atlanaiGmailCompose:
    "https://mail.google.com/mail/?view=cm&fs=1&to=etalyahsimpson%40atlanai.net",
} as const;

/**
 * Owner-approved public notice about the previous LinkedIn account.
 * Exact wording; do not alter, and never include the former URL or handle.
 */
export const LINKEDIN_TRANSITION_NOTICE =
  "My previous LinkedIn account is no longer accessible to me following an account issue and is no longer in use. Please connect through my current profile.";

/** Top-level navigation. Every entry points to a real exported route. */
export const NAV_ITEMS = [
  { label: "About", href: "/about/" },
  { label: "Expertise", href: "/skills/" },
  { label: "Experience", href: "/experience/" },
  { label: "Projects", href: "/projects/" },
  { label: "Publications", href: "/publications/" },
  { label: "Roadmap", href: "/roadmap/" },
  { label: "Contact", href: "/contact/" },
] as const;

/** All routes that must exist in the static export (see docs/ROUTE_MAP.md). */
export const SITE_ROUTES = [
  "/",
  "/about/",
  "/skills/",
  "/experience/",
  "/projects/",
  "/projects/atlanai-ai/",
  "/projects/policyguard-ai/",
  "/projects/vendorlens-ai/",
  "/projects/becbarrier/",
  "/projects/ripplegate/",
  "/projects/nourishrelay/",
  "/publications/",
  "/publications/becbarrier/",
  "/roadmap/",
  "/education/",
  "/certifications/",
  "/contact/",
] as const;

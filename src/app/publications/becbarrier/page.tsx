import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Breadcrumbs } from "@/components/layout/page-hero";
import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { StatusPill } from "@/components/ui/chip";
import { PdfReader } from "@/components/publications/pdf-reader";
import { becbarrierPublication as pub } from "@/content/publications";
import { EXTERNAL_LINKS } from "@/content/site";
import { buildRouteMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildRouteMetadata({
  title: `${pub.title}: ${pub.subtitle}`,
  description:
    "My independent engineering research work Breaking the BEC Fraud Chain (Version 1.0, working paper / review candidate): a 97-page technical report on Business Email Compromise defense and supplier-payment safeguarding, readable here with its evidence, methodology, citation, and research repository.",
  path: "/publications/becbarrier/",
  image: "/previews/becbarrier-publication.png",
  type: "article",
  citation: {
    title: "Breaking the BEC Fraud Chain: Advanced Digital Defense Against Business Email Compromise",
    author: "Simpson, Etalyah",
    onlineDate: "2026-12-22",
    language: "en",
    keywords: "business email compromise; supplier payment safeguarding; secure application architecture; governed transaction workflows; deterministic email analysis; transactional integrity",
    version: "1.0",
  },
});

/** schema.org CreativeWork for the review-candidate manuscript: no unsupported claims. */
function CreativeWorkJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: "Breaking the BEC Fraud Chain: Advanced Digital Defense Against Business Email Compromise",
    headline: "Breaking the BEC Fraud Chain",
    description: pub.abstract,
    author: {
      "@type": "Person",
      name: "Etalyah Simpson",
      affiliation: "Independent Researcher",
      sameAs: [EXTERNAL_LINKS.orcidProfile],
    },
    datePublished: "2026-12-22",
    inLanguage: "en",
    isAccessibleForFree: true,
    version: "1.0",
    url: "https://etalyahsimpson.github.io/publications/becbarrier/",
    about: ["Business Email Compromise", "Secure application architecture", "Governed transaction workflows", "Deterministic email analysis"],
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

/**
 * Dedicated BECBarrier reading page: a real, bookmarkable static route
 * presenting the approved publication banner, the manuscript record, and a
 * read-only in-portfolio viewer for the exact public review-candidate PDF.
 * The academic hierarchy follows the existing publication site, integrated
 * with the portfolio's theme system and components.
 */
export default function BecbarrierPublicationPage() {
  const doc = pub.documentInfo;

  return (
    <>
      <CreativeWorkJsonLd />
      <div className="relative overflow-hidden border-b border-line bg-section">
        <div
          aria-hidden="true"
          className="ambient-glow pointer-events-none absolute -right-24 -top-24 h-80 w-80"
        />
        <Container className="copy-deter relative max-w-[960px] py-10 sm:py-14">
          <Breadcrumbs
            items={[{ label: "Publications", href: "/publications/" }, { label: pub.title }]}
          />
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <StatusPill label={pub.statusLabel} tone="progress" />
            <p className="text-[0.6875rem] font-bold uppercase tracking-[0.14em] text-ink-muted">
              {pub.visibleLabel}
            </p>
          </div>
        </Container>
      </div>

      <Container className="copy-deter max-w-[960px] py-12 sm:py-14 lg:py-16">
        {/* Approved publication banner */}
        <figure>
          <div className="overflow-hidden rounded-[1.35rem] border border-line bg-surface-soft p-3 shadow-card">
            <div className="overflow-hidden rounded-2xl">
              {pub.thumbnail ? (
                <Image
                  src={pub.thumbnail.src}
                  alt={pub.thumbnail.alt}
                  width={pub.thumbnail.width}
                  height={pub.thumbnail.height}
                  priority
                  draggable={false}
                  sizes="(min-width: 960px) 912px, 92vw"
                  style={{ aspectRatio: `${pub.thumbnail.width} / ${pub.thumbnail.height}` }}
                  className="w-full object-cover"
                />
              ) : null}
            </div>
          </div>
          <figcaption className="mt-3 text-center text-[0.8125rem] text-ink-muted">
            Approved promotional artwork for the v1.0 manuscript: an AI-generated illustrative
            banner with red threat illumination and a protective-shield concept. It is not a
            technical diagram, application screenshot, or evidence of deployed software.
          </figcaption>
        </figure>

        {/* Title and subtitle */}
        <h1 className="mt-10 text-balance text-[clamp(2rem,4.4vw,3.2rem)] font-extrabold leading-[1.08] tracking-[-0.025em] text-ink">
          {pub.title}
        </h1>
        <p className="mt-3 text-[1.125rem] font-semibold leading-relaxed text-primary-strong">
          {pub.subtitle}
        </p>

        {/* Author, affiliation, version, date, and document information */}
        <div className="mt-6 rounded-[1.35rem] border border-line bg-surface p-6 shadow-card sm:p-8">
          <dl className="grid gap-x-8 gap-y-5 sm:grid-cols-2">
            <div>
              <dt className="text-[0.6875rem] font-bold uppercase tracking-[0.14em] text-ink-muted">Author</dt>
              <dd className="mt-1 text-[0.9375rem] font-semibold text-ink">{pub.author}</dd>
            </div>
            <div>
              <dt className="text-[0.6875rem] font-bold uppercase tracking-[0.14em] text-ink-muted">Affiliation</dt>
              <dd className="mt-1 text-[0.9375rem] font-semibold text-ink">Independent Researcher</dd>
            </div>
            <div>
              <dt className="text-[0.6875rem] font-bold uppercase tracking-[0.14em] text-ink-muted">Resource type</dt>
              <dd className="mt-1 text-[0.9375rem] font-semibold text-ink">{pub.type}</dd>
            </div>
            <div>
              <dt className="text-[0.6875rem] font-bold uppercase tracking-[0.14em] text-ink-muted">Version and availability</dt>
              <dd className="mt-1 text-[0.9375rem] font-semibold text-ink">Version {pub.version} · Public review-candidate availability {pub.publicationDate}</dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="text-[0.6875rem] font-bold uppercase tracking-[0.14em] text-ink-muted">Document information</dt>
              <dd className="mt-1 text-[0.9375rem] text-ink-muted">
                {doc?.pages} pages · {doc?.chapters} chapters · {doc?.references} numbered references ·{" "}
                {doc?.tables} tables · {doc?.diagrams} conceptual technical diagrams · {doc?.appendices} appendices ·{" "}
                {pub.language}
                {doc?.checksum ? (
                  <>
                    {" "}· Manuscript bytes verified by SHA-256{" "}
                    <span className="font-mono text-[0.75rem]">{doc.checksum.slice(0, 16)}&hellip;{doc.checksum.slice(-8)}</span>
                  </>
                ) : null}
              </dd>
            </div>
          </dl>
          <p className="mt-5 border-t border-line/70 pt-4 text-[0.8125rem] leading-relaxed text-ink-muted">
            {pub.disclosure}
          </p>
        </div>

        {/* Abstract and research overview */}
        <section aria-labelledby="abstract-heading" className="mt-12">
          <h2 id="abstract-heading" className="eyebrow">Abstract</h2>
          <p className="mt-4 text-[1.0325rem] leading-[1.75] text-ink-muted">{pub.abstract}</p>
          <div className="mt-6 rounded-[1.35rem] border border-line bg-surface p-6 shadow-card sm:p-8">
            <h3 className="eyebrow">Research overview</h3>
            <div className="mt-4 space-y-3.5 text-[0.9375rem] leading-relaxed text-ink-muted">
              <p>{pub.entry[0]}</p>
              <ul className="space-y-2.5">
                <li className="flex gap-3">
                  <span aria-hidden="true" className="mt-1.5 inline-block h-2 w-2 shrink-0 rounded-[4px] bg-primary" />
                  <span>Distinguishes technical evidence and financial decision authority.</span>
                </li>
                <li className="flex gap-3">
                  <span aria-hidden="true" className="mt-1.5 inline-block h-2 w-2 shrink-0 rounded-[4px] bg-primary" />
                  <span>Documents selected hold, callback-attestation, approval, and release mechanisms.</span>
                </li>
                <li className="flex gap-3">
                  <span aria-hidden="true" className="mt-1.5 inline-block h-2 w-2 shrink-0 rounded-[4px] bg-primary" />
                  <span>Reconciles historical verification records while retaining negative findings and assurance gaps.</span>
                </li>
                <li className="flex gap-3">
                  <span aria-hidden="true" className="mt-1.5 inline-block h-2 w-2 shrink-0 rounded-[4px] bg-primary" />
                  <span>Provides an enterprise defense reference and an advisory-only AI design.</span>
                </li>
              </ul>
              <p className="text-[0.8125rem] text-ink-muted">
                Research overview sourced from the public research repository:{" "}
                <a
                  href={EXTERNAL_LINKS.becbarrierResearchRepo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-primary-strong underline decoration-primary/30 underline-offset-4 transition-colors hover:decoration-primary"
                >
                  BECBarrier-Research-Publication
                  <span className="sr-only"> (opens in new tab)</span>
                </a>
                .
              </p>
            </div>
          </div>
        </section>

        {/* Read-only manuscript viewer */}
        <section aria-labelledby="manuscript-heading" className="mt-12">
          <SectionHeading
            eyebrow="Read the manuscript"
            title="Read-only manuscript viewer"
            description="All 97 pages of the v1.0 review-candidate manuscript, streamed from its verified, commit-pinned public source. Read-only: no editing or annotation controls. The public document remains downloadable from GitHub."
            id="manuscript-heading"
          />
          <div className="mt-8">
            <PdfReader
              src={EXTERNAL_LINKS.becbarrierPublicationPdf}
              fallbackHref="https://github.com/etalyahsimpson/BECBarrier-Research-Publication/blob/main/publication/Breaking_the_BEC_Fraud_Chain_Metadata_Updated_Candidate_v1.0.pdf"
              fallbackLabel="Open the PDF on GitHub"
              title={pub.title}
              expectedPages={doc?.pages}
            />
          </div>

          {/* Research repository links immediately below the viewer */}
          <div className="mt-6 rounded-[1.35rem] border border-primary/25 bg-primary-soft/60 p-6 sm:p-8">
            <h3 className="text-[1.0625rem] font-extrabold tracking-[-0.01em] text-ink">
              Continue the research trail
            </h3>
            <p className="mt-2 max-w-2xl text-[0.9375rem] leading-relaxed text-ink-muted">
              The research repository holds the publication record, methodology, verification
              summary, and citation guidance. The software repository is a separate engineering
              artifact with its own evidence; the two serve different purposes.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <Button
                href={EXTERNAL_LINKS.becbarrierResearchRepo}
                external
                ariaLabel="Explore the BECBarrier research repository (opens in new tab)"
              >
                Explore BECBarrier Research Repository
              </Button>
              <Button
                href="https://github.com/etalyahsimpson/becbarrier"
                external
                variant="outline"
                ariaLabel="Visit the BECBarrier software repository (opens in new tab)"
              >
                BECBarrier software repository
              </Button>
            </div>
          </div>
        </section>

        {/* Engineering evidence and methodology */}
        <section aria-labelledby="evidence-heading" className="mt-12">
          <SectionHeading
            eyebrow="Engineering evidence"
            title="Evidence and methodology"
            description="Historical documentary evidence with explicit boundaries: what the record contains, and what it does not establish."
            id="evidence-heading"
          />
          <div className="mt-8 space-y-4 rounded-[1.35rem] border border-line bg-surface p-6 shadow-card sm:p-8">
            {pub.evidenceSummary.map((paragraph) => (
              <p key={paragraph.slice(0, 28)} className="text-[0.9375rem] leading-relaxed text-ink-muted">
                {paragraph}
              </p>
            ))}
            <h3 className="eyebrow pt-2">Methodology</h3>
            <p className="text-[0.9375rem] leading-relaxed text-ink-muted">
              Targeted literature and standards review; frozen-source reconstruction; STRIDE threat
              modeling; requirements and control mapping; documentary analysis of historical CI; and
              an explicit distinction between identified design, selected source observations,
              historical results, and recommendations. The literature selection is targeted rather
              than systematic. No optional independent reproduction or AI pilot was conducted, and
              no real financial transaction, external settlement, deployment, or measured
              fraud-prevention efficacy is demonstrated. The report retains limitations on
              provenance, fixture identity, permissions, and applicability.
            </p>
            <p className="text-[0.8125rem] leading-relaxed text-ink-muted">
              Architecture in brief: the documented design separates message evidence (email
              provenance and deterministic advisory indicators), identity (current eligible user
              roles and scoped access), and financial authority (independent contact attestation,
              current-revision approvals, and local release) so that no message or AI verdict can
              authorize a payment. The reference enterprise architecture emphasizes monitoring,
              incident response, independent financial reconciliation, and strictly advisory AI; no
              installed external integration or universal security guarantee is claimed.
            </p>
          </div>
        </section>

        {/* Contribution and AI-assistance disclosure */}
        <section aria-labelledby="contribution-heading" className="mt-12">
          <SectionHeading
            eyebrow="Research integrity"
            title="Contribution and AI assistance"
            description="Human-directed, AI-assisted development and research, disclosed in full."
            id="contribution-heading"
          />
          <div className="mt-8 rounded-[1.35rem] border border-line bg-surface p-6 shadow-card sm:p-8">
            <p className="text-[0.9375rem] leading-relaxed text-ink-muted">{pub.contribution}</p>
            <p className="mt-4 text-[0.8125rem] leading-relaxed text-ink-muted">
              Accuracy statement: this page distinguishes historical verification evidence,
              source-level inspection, independent engineering research, human-directed
              AI-assisted development, and actual production deployment with real-world outcomes.
              No external human peer review, institutional endorsement, independent reproduction,
              production fraud reduction, security certification, assigned DOI, or unverified
              indexing is claimed, and rights clearance for public reuse remains outstanding.
            </p>
          </div>
        </section>

        {/* Citation and research resources */}
        <section aria-labelledby="citation-heading" className="mt-12">
          <SectionHeading
            eyebrow="Citation"
            title="How to cite this work"
            id="citation-heading"
          />
          <p className="mt-8 rounded-[1.35rem] border border-line bg-page/70 p-5 text-[0.9375rem] leading-relaxed text-ink-muted [overflow-wrap:anywhere]">
            {pub.citation}
          </p>
          <p className="mt-3 text-sm text-ink-muted">
            The manuscript is a v1.0 review candidate (working paper). Cite the technical report
            after its public release; the final publication version, DOI, and ORCID work
            registration remain pending explicit release approval.
          </p>

          <h3 className="eyebrow mt-10">Research resources</h3>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2">
            {pub.resources.map((resource) => (
              <li key={resource.href}>
                <a
                  href={resource.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-11 items-center justify-between gap-3 rounded-2xl border border-line bg-page/70 px-4 py-3 text-[0.9375rem] font-semibold text-ink transition-colors hover:border-primary/40 hover:text-primary-strong"
                >
                  {resource.label}
                  <span className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.1em] text-ink-muted">
                    GitHub
                    <svg viewBox="0 0 16 16" aria-hidden="true" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M6 3h7v7M13 3L7 9" />
                      <path d="M11 9v4H3V5h4" />
                    </svg>
                  </span>
                  <span className="sr-only">(opens in new tab)</span>
                </a>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button
              href={EXTERNAL_LINKS.orcidProfile}
              external
              variant="soft"
              ariaLabel="View my ORCID research profile (opens in new tab)"
            >
              ORCID research profile
            </Button>
            <Button
              href={EXTERNAL_LINKS.becbarrierResearchWorkspace}
              external
              variant="ghost"
              ariaLabel="View the BECBarrier GitHub research project workspace (opens in new tab)"
            >
              GitHub research project workspace
            </Button>
          </div>
        </section>

        {/* Return to Publications */}
        <div className="mt-14 border-t border-line pt-8">
          <Link
            href="/publications/"
            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line bg-surface px-5 py-2.5 text-sm font-semibold text-ink-muted transition-colors hover:border-primary/40 hover:text-primary-strong"
            aria-label="Return to the Publications index"
          >
            <svg viewBox="0 0 16 16" aria-hidden="true" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
              <path d="M13 8H3M7 4L3 8l4 4" />
            </svg>
            Return to Publications
          </Link>
        </div>
      </Container>
    </>
  );
}

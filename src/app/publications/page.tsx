import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/layout/page-hero";
import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { StatusPill } from "@/components/ui/chip";
import { buildRouteMetadata } from "@/lib/metadata";
import { publications } from "@/content/publications";

export const metadata: Metadata = buildRouteMetadata({
  title: "Publications",
  description:
    "My independent engineering research and publications: the Breaking the BEC Fraud Chain working paper (Version 1.0, review candidate) with its reading page in this portfolio, and my independent technical report on specification-based verification and assurance of AI-enabled software systems, with published evidence and my ORCID research profile.",
  path: "/publications/",
  image: "/previews/etalyah-portfolio.png",
});

/**
 * Publications index. The registry in src/content/publications.ts drives the
 * presentation: entries carry their own status (a working paper is never
 * presented as a released report), reading destination, artwork, document
 * metadata, and disclosure notice. The latest research work comes first.
 */
export default function PublicationsPage() {
  const latest = publications[0];
  const orcidAction = latest.primaryActions.find((a) => a.label.includes("ORCID"));

  return (
    <>
      <PageHero
        eyebrow="Research & Publications"
        title="Independent engineering publications"
        description="My technical writing documents engineering work with its evidence and its limits: deterministic verification semantics, governed transaction workflows, reproducible procedures, and explicit contribution and AI-assistance disclosures."
        breadcrumbs={[{ label: "Publications" }]}
      >
        <div className="mt-6">
          <Button
            href={latest.readInternal ? latest.readHref : latest.primaryActions[0].href}
            external={!latest.readInternal}
            variant="outline"
            ariaLabel={
              latest.readInternal
                ? `Read ${latest.title} in the portfolio`
                : `${latest.primaryActions[0].label} (opens in new tab)`
            }
          >
            Read the latest publication
          </Button>
        </div>
      </PageHero>

      <Container className="copy-deter py-14 sm:py-16 lg:py-20">
        <div className="space-y-12">
          {publications.map((pub) => (
            <article key={pub.slug} className="card-lift rounded-[1.35rem] border border-line bg-surface p-6 shadow-card sm:p-8">
              <div className="flex flex-wrap items-center gap-3">
                <StatusPill
                  label={pub.statusLabel}
                  tone={pub.status === "published" ? "published" : "progress"}
                />
                <p className="text-[0.6875rem] font-bold uppercase tracking-[0.14em] text-ink-muted">
                  {pub.visibleLabel}
                </p>
              </div>
              <h2 className="mt-4 text-balance text-[clamp(1.5rem,3vw,2.1rem)] font-extrabold leading-[1.15] tracking-[-0.02em] text-ink">
                {pub.title}
              </h2>
              <p className="mt-2 max-w-3xl text-[1.0325rem] font-semibold leading-relaxed text-primary-strong">
                {pub.subtitle}
              </p>
              <p className="mt-2 text-sm text-ink-muted">
                {pub.author} · {pub.type} · Version {pub.version} · Published {pub.publicationDate} · {pub.pages} pages · {pub.language}
              </p>

              {pub.thumbnail ? (
                <figure className="mt-6">
                  <div className="overflow-hidden rounded-2xl border border-line/70 bg-page/60">
                    <Image
                      src={pub.thumbnail.src}
                      alt={pub.thumbnail.alt}
                      width={pub.thumbnail.width}
                      height={pub.thumbnail.height}
                      loading="lazy"
                      draggable={false}
                      sizes="(min-width: 1180px) 1052px, 92vw"
                      style={{ aspectRatio: `${pub.thumbnail.width} / ${pub.thumbnail.height}` }}
                      className="w-full object-cover"
                    />
                  </div>
                  <figcaption className="mt-2 text-[0.75rem] text-ink-muted">
                    Approved promotional artwork for {pub.title} (Version {pub.version}); an
                    illustrative presentation asset, not an application screenshot or evidence of
                    deployed software.
                  </figcaption>
                </figure>
              ) : null}

              <div className="mt-6 flex flex-wrap items-center gap-3">
                {pub.primaryActions.map((action, index) => (
                  <Button
                    key={action.label}
                    href={action.href}
                    external={action.href.startsWith("http")}
                    variant={index === 0 ? "primary" : action.label.includes("ORCID") ? "ghost" : "outline"}
                    ariaLabel={
                      action.href.startsWith("http")
                        ? `${action.label} (opens in new tab)`
                        : action.label
                    }
                  >
                    {action.label}
                  </Button>
                ))}
              </div>

              {pub.documentInfo ? (
                <p className="mt-4 text-[0.8125rem] text-ink-muted">
                  Document: {pub.documentInfo.pages} pages
                  {pub.documentInfo.chapters ? ` · ${pub.documentInfo.chapters} chapters` : ""}
                  {pub.documentInfo.references ? ` · ${pub.documentInfo.references} references` : ""}
                  {pub.documentInfo.tables ? ` · ${pub.documentInfo.tables} tables` : ""}
                  {pub.documentInfo.diagrams ? ` · ${pub.documentInfo.diagrams} technical diagrams` : ""}
                  {pub.documentInfo.appendices ? ` · ${pub.documentInfo.appendices} appendices` : ""}
                  {pub.documentInfo.checksum ? " · SHA-256 verified public manuscript bytes" : ""}.
                </p>
              ) : null}

              <section aria-labelledby={`abstract-${pub.slug}`} className="mt-8">
                <h3 id={`abstract-${pub.slug}`} className="eyebrow">
                  Abstract
                </h3>
                <p className="mt-4 max-w-4xl text-[1.0325rem] leading-[1.75] text-ink-muted">
                  {pub.abstract}
                </p>
              </section>

              <section aria-labelledby={`summary-${pub.slug}`} className="mt-8">
                <h3 id={`summary-${pub.slug}`} className="eyebrow">
                  About this report
                </h3>
                <div className="mt-4 max-w-4xl space-y-4 text-[1.0325rem] leading-[1.75] text-ink-muted">
                  {pub.entry.map((paragraph) => (
                    <p key={paragraph.slice(0, 28)}>{paragraph}</p>
                  ))}
                </div>
              </section>

              <section aria-labelledby={`evidence-${pub.slug}`} className="mt-8">
                <h3 id={`evidence-${pub.slug}`} className="eyebrow">
                  Engineering evidence
                </h3>
                <div className="mt-4 max-w-4xl space-y-3 rounded-2xl border border-line bg-page/70 p-5">
                  {pub.evidenceSummary.map((paragraph) => (
                    <p key={paragraph.slice(0, 28)} className="text-[0.9375rem] leading-relaxed text-ink-muted">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </section>

              <section aria-labelledby={`contribution-${pub.slug}`} className="mt-8">
                <h3 id={`contribution-${pub.slug}`} className="eyebrow">
                  Contribution and AI assistance
                </h3>
                <p className="mt-4 max-w-4xl text-[0.9375rem] leading-relaxed text-ink-muted">
                  {pub.contribution}
                </p>
              </section>

              <section aria-labelledby={`citation-${pub.slug}`} className="mt-8">
                <h3 id={`citation-${pub.slug}`} className="eyebrow">
                  Citation
                </h3>
                <p className="mt-4 max-w-4xl rounded-2xl border border-line bg-page/70 p-5 text-[0.9375rem] leading-relaxed text-ink-muted [overflow-wrap:anywhere]">
                  {pub.citation}
                </p>
                <p className="mt-3 text-sm text-ink-muted">
                  {pub.disclosure ??
                    "The report is an independent engineering technical report. No DOI, institutional publisher, external peer review, or Google Scholar indexing is claimed, because none is established. No general redistribution license is granted; the publication site carries the distribution and attribution notice."}
                </p>
              </section>

              <section aria-labelledby={`resources-${pub.slug}`} className="mt-8">
                <h3 id={`resources-${pub.slug}`} className="eyebrow">
                  Publication resources
                </h3>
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
              </section>
            </article>
          ))}
        </div>

        <div className="mt-10 rounded-3xl border border-line bg-surface-muted/60 p-6 sm:p-8">
          <SectionHeading
            eyebrow="Research profile"
            title="Where to verify my research identity"
            description="My ORCID record is the public researcher identifier for these publications and future ones. I do not claim a Google Scholar profile or indexing, because none is established."
            id="research-profile-heading"
          />
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Button
              href={orcidAction?.href ?? "#"}
              external
              variant="soft"
              ariaLabel="View my ORCID research profile (opens in new tab)"
            >
              View my ORCID research profile
            </Button>
          </div>
        </div>
      </Container>
    </>
  );
}

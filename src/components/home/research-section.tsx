import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { publication } from "@/content/publications";
import { EXTERNAL_LINKS } from "@/content/site";

/**
 * Homepage Research & Publications teaser: one concise entry for the
 * independent technical report, presented with the same section language
 * as the rest of the homepage. Deep detail lives on /publications/ and on
 * the report's own dedicated publication site.
 */
export function ResearchSection() {
  return (
    <section id="research" aria-labelledby="research-heading" className="scroll-mt-24">
      <div className="copy-deter mx-auto w-full max-w-[1180px] px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Research & Publications"
            title="An independent technical report on verification and assurance"
            id="research-heading"
          />
          <a
            href="/publications/"
            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line bg-surface px-5 py-2.5 text-sm font-semibold text-ink-muted transition-colors hover:border-primary/40 hover:text-primary-strong"
          >
            Publications page
            <svg viewBox="0 0 16 16" aria-hidden="true" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 8h10M9 4l4 4-4 4" />
            </svg>
          </a>
        </div>

        <article className="mt-10 rounded-[1.35rem] border border-line bg-surface p-6 shadow-card sm:p-8">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-success/30 bg-success/8 px-2.5 py-1 text-[0.6875rem] font-bold uppercase tracking-[0.12em] text-success">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-success" />
              Published
            </span>
            <p className="text-[0.6875rem] font-bold uppercase tracking-[0.14em] text-ink-muted">
              {publication.visibleLabel}
            </p>
          </div>

          <h3 className="mt-4 text-[1.375rem] font-extrabold tracking-[-0.015em] text-ink">
            {publication.title}
          </h3>
          <p className="mt-1.5 text-sm font-semibold text-primary-strong">
            {publication.subtitle}
          </p>

          <p className="mt-4 max-w-3xl text-[0.9375rem] leading-relaxed text-ink-muted">
            I published an independent engineering technical report on specification-based verification and
            assurance of AI-enabled software systems. The report uses PolicyGuard AI as a practical case study to
            examine deterministic verification, shared architecture, reproducible engineering evidence and the
            limits of structural conformance.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Button
              href={EXTERNAL_LINKS.publicationSite}
              external
              ariaLabel="Read the publication (opens in new tab)"
            >
              Read publication
            </Button>
            <Button
              href={EXTERNAL_LINKS.publicationPdf}
              external
              variant="outline"
              ariaLabel="Read the full report PDF (opens in new tab)"
            >
              Read full report (PDF)
            </Button>
            <Button
              href={EXTERNAL_LINKS.orcidProfile}
              external
              variant="ghost"
              ariaLabel="View my ORCID research profile (opens in new tab)"
            >
              ORCID research profile
            </Button>
          </div>
        </article>
      </div>
    </section>
  );
}

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { publications } from "@/content/publications";

/**
 * Homepage Research & Publications teaser: concise entries for the two
 * independent engineering research works, presented with the same section
 * language as the rest of the homepage. The registry drives the
 * presentation: the latest research work (BECBarrier, with its approved
 * promotional artwork) comes first, followed by the existing technical
 * report with all of its metadata and links. Deep detail lives on
 * /publications/ and on each work's reading destination.
 */
export function ResearchSection() {
  return (
    <section id="research" aria-labelledby="research-heading" className="scroll-mt-24">
      <div className="copy-deter mx-auto w-full max-w-[1180px] px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Research & Publications"
            title="Independent engineering research and publications"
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

        <div className="mt-10 space-y-8">
          {publications.map((pub) => (
            <article
              key={pub.slug}
              className="card-lift rounded-[1.35rem] border border-line bg-surface p-6 shadow-card sm:p-8"
            >
              <div className="flex flex-wrap items-center gap-3">
                <span
                  className={
                    pub.status === "published"
                      ? "inline-flex items-center gap-1.5 rounded-full border border-success/30 bg-success/8 px-2.5 py-1 text-[0.6875rem] font-bold uppercase tracking-[0.12em] text-success"
                      : "inline-flex items-center gap-1.5 rounded-full border border-primary/25 bg-primary-soft px-2.5 py-1 text-[0.6875rem] font-bold uppercase tracking-[0.12em] text-primary-strong"
                  }
                >
                  <span
                    aria-hidden="true"
                    className={pub.status === "published" ? "h-1.5 w-1.5 rounded-full bg-success" : "h-1.5 w-1.5 rounded-full bg-primary"}
                  />
                  {pub.statusLabel}
                </span>
                <p className="text-[0.6875rem] font-bold uppercase tracking-[0.14em] text-ink-muted">
                  {pub.visibleLabel}
                </p>
              </div>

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

              <h3 className="mt-5 text-[1.375rem] font-extrabold tracking-[-0.015em] text-ink">
                {pub.title}
              </h3>
              <p className="mt-1.5 text-sm font-semibold text-primary-strong">
                {pub.subtitle}
              </p>

              <p className="mt-4 max-w-3xl text-[0.9375rem] leading-relaxed text-ink-muted">
                {pub.slug === "becbarrier"
                  ? "An independent engineering case study examining Business Email Compromise and supplier-payment safeguarding through secure application architecture, governed transaction workflows, deterministic email analysis, identity and authorization boundaries, and historical engineering verification evidence."
                  : "I published an independent engineering technical report on specification-based verification and assurance of AI-enabled software systems. The report uses PolicyGuard AI as a practical case study to examine deterministic verification, shared architecture, reproducible engineering evidence and the limits of structural conformance."}
              </p>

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
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

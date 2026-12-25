import Image from "next/image";
import Link from "next/link";
import { EXTERNAL_LINKS } from "@/content/site";
import { SectionHeading } from "@/components/ui/section-heading";
import { Chip } from "@/components/ui/chip";

/**
 * Featured company section: Atlanai AI, the startup I founded. It sits high
 * on the homepage, ahead of the engineering projects, and uses the same
 * section language, palette and spacing as the rest of the site.
 *
 * The official company symbol (public/brand/atlanai-symbol.svg, a byte-for-byte
 * copy of the published asset) is full-colour with dark navy folds, so it is
 * presented on a fixed light ivory tile that keeps every part of the mark
 * visible in both the dark and the light theme. The symbol is never redrawn
 * or restyled. Only the public company website is linked: the source code is
 * proprietary and no repository, identifier or internal detail appears here.
 */
const COMPANY_SYMBOL = {
  src: "/brand/atlanai-symbol.svg",
  alt: "Atlanai AI symbol: a folded blue and teal Ai monogram joined by a sweeping connection line",
  width: 690,
  height: 518,
};

const LIVE_CAPABILITIES = [
  "Eight-step idea wizard",
  "Structured briefs",
  "Roadmap tools and export",
  "Illustrative equity calculator",
  "Role-based interest registration",
];

export function FounderSection() {
  return (
    <section id="atlanai" aria-labelledby="atlanai-heading" className="scroll-mt-24">
      <div className="copy-deter mx-auto w-full max-w-[1180px] px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <article className="card-lift relative overflow-hidden rounded-[2rem] border border-primary/25 bg-surface shadow-card">
          <div aria-hidden="true" className="dot-grid absolute inset-0 opacity-[0.3]" />
          <div
            aria-hidden="true"
            className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-primary opacity-[0.08] [mask-image:radial-gradient(closest-side,black,transparent)]"
          />

          <div className="relative grid gap-10 p-6 sm:p-10 lg:grid-cols-[auto_1fr] lg:items-center lg:gap-14 lg:p-12">
            {/* Official company symbol on a fixed ivory tile: the mark's dark
                navy folds stay visible on the midnight theme, and the tile's
                border separates it from the linen light theme. */}
            <div className="mx-auto w-full max-w-[12.5rem] lg:mx-0 lg:max-w-none">
              <div
                className="flex aspect-square w-full items-center justify-center rounded-[1.75rem] border border-line bg-[#F5EFE3] p-6 shadow-card"
              >
                <Image
                  src={COMPANY_SYMBOL.src}
                  alt={COMPANY_SYMBOL.alt}
                  width={COMPANY_SYMBOL.width}
                  height={COMPANY_SYMBOL.height}
                  loading="lazy"
                  draggable={false}
                  sizes="(min-width: 1024px) 152px, 200px"
                  className="h-auto w-full"
                />
              </div>
            </div>

            <div>
              <SectionHeading
                eyebrow="Featured company · Founder"
                title="Atlanai AI"
                description="Atlanai AI is an early-stage technology startup developing an idea-to-product collaboration platform. It provides structured tools to help individuals develop ideas, organize project requirements, explore development roadmaps and express interest in professional collaboration."
                id="atlanai-heading"
              >
                <p className="mt-4 text-[1.0625rem] leading-relaxed text-ink-muted">
                  The platform is being developed to support future collaboration among idea
                  owners, developers, investors and legal professionals.
                </p>
              </SectionHeading>

              <ul
                className="mt-6 flex flex-wrap gap-2"
                aria-label="Atlanai AI capabilities live today"
              >
                {LIVE_CAPABILITIES.map((capability) => (
                  <li key={capability}>
                    <Chip tone="gold">{capability}</Chip>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href={EXTERNAL_LINKS.atlanaiWebsite}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Visit the Atlanai AI website (opens in new tab)"
                  className="metallic inline-flex min-h-11 items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-bold text-on-primary transition-[background-color,color,filter] hover:bg-primary-strong"
                >
                  Visit website
                  <svg
                    viewBox="0 0 16 16"
                    aria-hidden="true"
                    className="h-3.5 w-3.5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.9"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M6 3h7v7M13 3L7 9" />
                    <path d="M11 9v4H3V5h4" />
                  </svg>
                </a>
                <Link
                  href="/projects/atlanai-ai/"
                  className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line bg-surface px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-primary/40 hover:text-primary-strong"
                >
                  Read the case study
                  <svg
                    viewBox="0 0 16 16"
                    aria-hidden="true"
                    className="h-3.5 w-3.5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.9"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M3 8h10M9 4l4 4-4 4" />
                  </svg>
                </Link>
              </div>

              <p className="mt-6 max-w-2xl text-sm leading-relaxed text-ink-muted">
                The live application is public at atlanai.net. Its source code is proprietary and is
                not published; the case study documents what is live today and what remains planned.
              </p>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}

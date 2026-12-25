import Link from "next/link";
import { NAV_ITEMS, EXTERNAL_LINKS, SITE } from "@/content/site";
import { profile } from "@/content/profile";
import { publicRepositoryProjects, projectRepositoryUrl } from "@/content/projects";
import { GitHubIcon, GmailIcon, LinkedInIcon } from "@/components/layout/es-mark";
import { PortraitMark } from "@/components/layout/portrait-mark";
import { Container } from "@/components/layout/container";

/** Global footer: identity, sitemap, professional evidence links, contact. */
export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-line bg-section">
      <Container className="py-12 sm:py-14">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_1.1fr]">
          <div>
            <div className="flex items-center gap-2.5">
              <PortraitMark className="h-8 w-8" />
              <span className="text-[0.9375rem] font-extrabold uppercase tracking-[0.04em] text-ink">
                Etalyah Simpson
              </span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-ink-muted">
              I'm a software and AI engineer working across full-stack applications, model-backed
              services, agentic coding, and repository-level AI evaluation, and the founder of
              Atlanai AI.
            </p>
            <p className="mt-4 text-xs font-medium uppercase tracking-[0.12em] text-ink-muted/80">
              {profile.location}
            </p>
          </div>

          <nav aria-label="Site footer navigation">
            <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-ink">Explore</h2>
            <ul className="mt-4 grid gap-2.5">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm font-medium text-ink-muted transition-colors hover:text-primary-strong"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/education/"
                  className="text-sm font-medium text-ink-muted transition-colors hover:text-primary-strong"
                >
                  Education
                </Link>
              </li>
              <li>
                <Link
                  href="/certifications/"
                  className="text-sm font-medium text-ink-muted transition-colors hover:text-primary-strong"
                >
                  Certifications
                </Link>
              </li>
            </ul>
          </nav>

          <nav aria-label="Source code links">
            <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-ink">Source code</h2>
            <ul className="mt-4 grid gap-2.5">
              <li>
                <a
                  href={EXTERNAL_LINKS.githubProfile}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-medium text-ink-muted transition-colors hover:text-primary-strong"
                >
                  <GitHubIcon className="h-3.5 w-3.5" />
                  GitHub profile
                  <span className="sr-only">(opens in new tab)</span>
                </a>
              </li>              {publicRepositoryProjects().map((project) => {
                const repositoryUrl = projectRepositoryUrl(project);
                if (!repositoryUrl) return null;
                return (
                  <li key={project.slug}>
                    <a
                      href={repositoryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-medium text-ink-muted transition-colors hover:text-primary-strong"
                    >
                      {project.title}
                      <span className="sr-only"> repository (opens in new tab)</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div>
            <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-ink">Contact</h2>
            <p className="mt-4 text-sm leading-relaxed text-ink-muted">
              Reach me by email or through my current LinkedIn profile.
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-3">
              <a
                href={EXTERNAL_LINKS.gmailCompose}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Email me in Gmail (opens in new tab)"
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-primary/25 bg-primary-soft px-4 py-2.5 text-sm font-semibold text-primary-strong transition-colors hover:bg-primary-soft/70"
              >
                <GmailIcon className="h-4 w-4" />
                Gmail
              </a>
              <a
                href={EXTERNAL_LINKS.linkedinProfile}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Connect with me on LinkedIn (opens in new tab)"
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-primary/25 bg-primary-soft px-4 py-2.5 text-sm font-semibold text-primary-strong transition-colors hover:bg-primary-soft/70"
              >
                <LinkedInIcon className="h-4 w-4" />
                LinkedIn
              </a>
              <a
                href={EXTERNAL_LINKS.atlanaiWebsite}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit the Atlanai AI website (opens in new tab)"
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-primary/25 bg-primary-soft px-4 py-2.5 text-sm font-semibold text-primary-strong transition-colors hover:bg-primary-soft/70"
              >
                Atlanai AI
                <svg viewBox="0 0 16 16" aria-hidden="true" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M6 3h7v7M13 3L7 9" />
                  <path d="M11 9v4H3V5h4" />
                </svg>
              </a>
            </div>
            <p className="mt-3 text-sm">
              <a
                href={EXTERNAL_LINKS.orcidProfile}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-primary-strong underline decoration-primary/30 underline-offset-4 transition-colors hover:decoration-primary"
              >
                ORCID research profile
                <span className="sr-only"> (opens in new tab)</span>
              </a>
              <span className="text-ink-muted"> · </span>
              <Link
                href="/publications/becbarrier/"
                className="font-semibold text-primary-strong underline decoration-primary/30 underline-offset-4 transition-colors hover:decoration-primary"
              >
                Breaking the BEC Fraud Chain (Version 1.0 technical report)
              </Link>
              <span className="text-ink-muted"> · </span>
              <a
                href={EXTERNAL_LINKS.publicationSite}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-primary-strong underline decoration-primary/30 underline-offset-4 transition-colors hover:decoration-primary"
              >
                Technical report publication
                <span className="sr-only"> (opens in new tab)</span>
              </a>
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-line pt-6 text-xs text-ink-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {SITE.year} Etalyah Simpson. Portfolio content is my authored work; project facts
            are cited to their public repositories.
          </p>
          <p className="font-medium tracking-[0.02em]">
            Built with Next.js, TypeScript, and Tailwind CSS.
          </p>
        </div>
      </Container>
    </footer>
  );
}

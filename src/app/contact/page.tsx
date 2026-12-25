import type { Metadata } from "next";
import { PageHero } from "@/components/layout/page-hero";
import { Container } from "@/components/layout/container";
import { buildRouteMetadata } from "@/lib/metadata";
import { profile } from "@/content/profile";
import { publicRepositoryProjects } from "@/content/projects";
import { projectRepositoryUrl } from "@/content/projects";
import { EXTERNAL_LINKS, LINKEDIN_TRANSITION_NOTICE } from "@/content/site";
import { GitHubIcon, GmailIcon, LinkedInIcon } from "@/components/layout/es-mark";

export const metadata: Metadata = buildRouteMetadata({
  title: "Contact",
  description:
    "Contact me for engineering opportunities, AI evaluation work, or questions about my projects. Reach me by email in Gmail or through my current LinkedIn profile, with a separate channel for Atlanai AI enquiries. No phone number or contact form is published on this site.",
  path: "/contact/",
  image: "/previews/etalyah-portfolio.png",
});

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Email is the best way to reach me"
        description="For engineering opportunities, collaboration on AI evaluation, or questions about any project on this site, send an email or connect through LinkedIn."
        breadcrumbs={[{ label: "Contact" }]}
      />

      <Container className="copy-deter py-14 sm:py-16 lg:py-20">
        <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="relative overflow-hidden rounded-[2rem] border border-primary/20 bg-primary-soft/70 p-8 sm:p-10">
            <div aria-hidden="true" className="dot-grid absolute inset-0 opacity-40" />
            <div className="relative">
              <h2 className="text-xl font-extrabold tracking-[-0.015em] text-ink">
                Send an email
              </h2>
              <p className="mt-3 max-w-md text-[0.9375rem] leading-relaxed text-ink-muted">
                Direct and personal: I answer every message myself. For anything about source
                code, the repositories below are the fastest path to an answer.
              </p>
              <p className="mt-2 max-w-md text-[0.8125rem] leading-relaxed text-ink-muted">
                For software engineering opportunities, AI engineering contracts, employment,
                technical collaborations and independent consulting, my Gmail is the primary
                address.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-4">
                <a
                  href={EXTERNAL_LINKS.gmailCompose}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Email me in Gmail (opens in new tab)"
                  className="metallic inline-flex min-h-12 items-center gap-2.5 rounded-full bg-primary px-6 py-3.5 text-[0.9375rem] font-bold text-on-primary shadow-[0_4px_14px_var(--glow-strong)] transition-[background-color,color,filter] hover:bg-primary-strong"
                >
                  <GmailIcon className="h-[1.15em] w-[1.15em]" />
                  Email me
                </a>
                <a
                  href={EXTERNAL_LINKS.linkedinProfile}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Connect with me on LinkedIn (opens in new tab)"
                  className="inline-flex min-h-12 items-center gap-2.5 rounded-full border border-line bg-surface px-6 py-3.5 text-[0.9375rem] font-bold text-ink transition-colors hover:border-primary/40 hover:text-primary-strong"
                >
                  <LinkedInIcon className="h-[1.15em] w-[1.15em]" />
                  LinkedIn
                </a>
                <a
                  href={`mailto:${profile.email}`}
                  aria-label="Email in another app"
                  className="inline-flex min-h-12 items-center text-sm font-semibold text-primary-strong underline decoration-primary/30 underline-offset-4 transition-colors hover:decoration-primary"
                >
                  Email in another app
                </a>
              </div>
              <p className="mt-6 max-w-md text-sm leading-relaxed text-ink-muted">
                {LINKEDIN_TRANSITION_NOTICE}
              </p>

              <div className="mt-8 border-t border-line/70 pt-6">
                <h3 className="text-[0.9375rem] font-extrabold tracking-[-0.01em] text-ink">
                  Atlanai AI enquiries
                </h3>
                <p className="mt-2 max-w-md text-[0.8125rem] leading-relaxed text-ink-muted">
                  Company, platform or collaboration questions about my startup go to the
                  dedicated company mailbox. It reaches the same person, through the right door:
                  the address is never published as visible text, and the company website is the
                  other public starting point.
                </p>
                <div className="mt-4 flex flex-wrap items-center gap-4">
                  <a
                    href={EXTERNAL_LINKS.atlanaiGmailCompose}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Email Atlanai AI enquiries in Gmail (opens in new tab)"
                    className="metallic inline-flex min-h-12 items-center gap-2.5 rounded-full bg-primary px-6 py-3.5 text-[0.9375rem] font-bold text-on-primary shadow-[0_4px_14px_var(--glow-strong)] transition-[background-color,color,filter] hover:bg-primary-strong"
                  >
                    <GmailIcon className="h-[1.15em] w-[1.15em]" />
                    Atlanai AI enquiries
                  </a>
                  <a
                    href={`mailto:${EXTERNAL_LINKS.atlanaiEmail}`}
                    aria-label="Email Atlanai AI enquiries in another app"
                    className="inline-flex min-h-12 items-center text-sm font-semibold text-primary-strong underline decoration-primary/30 underline-offset-4 transition-colors hover:decoration-primary"
                  >
                    Email in another app
                  </a>
                  <a
                    href={EXTERNAL_LINKS.atlanaiWebsite}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Visit the Atlanai AI website (opens in new tab)"
                    className="inline-flex min-h-12 items-center gap-2 rounded-full border border-line bg-surface px-6 py-3.5 text-[0.9375rem] font-bold text-ink transition-colors hover:border-primary/40 hover:text-primary-strong"
                  >
                    Atlanai AI website
                    <svg viewBox="0 0 16 16" aria-hidden="true" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M6 3h7v7M13 3L7 9" />
                      <path d="M11 9v4H3V5h4" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-[2rem] border border-line bg-surface p-8 shadow-card">
            <h2 className="text-xl font-extrabold tracking-[-0.015em] text-ink">
              Professional evidence
            </h2>
            <p className="mt-3 text-[0.9375rem] leading-relaxed text-ink-muted">
              Public source code you can review directly, plus my other public profiles:
            </p>
            <ul className="mt-5 space-y-2.5">
              <li>
                <a
                  href={EXTERNAL_LINKS.githubProfile}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-11 items-center gap-2.5 rounded-2xl border border-line bg-page/70 px-4 py-3 text-[0.9375rem] font-semibold text-ink transition-colors hover:border-primary/40 hover:text-primary-strong"
                >
                  <GitHubIcon />
                  GitHub profile
                  <span className="sr-only">(opens in new tab)</span>
                </a>
              </li>
              <li>
                <a
                  href={EXTERNAL_LINKS.publicationSite}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-11 items-center justify-between gap-3 rounded-2xl border border-line bg-page/70 px-4 py-3 text-[0.9375rem] font-semibold text-ink transition-colors hover:border-primary/40 hover:text-primary-strong"
                >
                  Independent technical report
                  <span className="sr-only">(opens in new tab)</span>
                  <svg viewBox="0 0 16 16" aria-hidden="true" className="h-3.5 w-3.5 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M6 3h7v7M13 3L7 9" />
                    <path d="M11 9v4H3V5h4" />
                  </svg>
                </a>
              </li>
              <li>
                <a
                  href={EXTERNAL_LINKS.orcidProfile}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-11 items-center justify-between gap-3 rounded-2xl border border-line bg-page/70 px-4 py-3 text-[0.9375rem] font-semibold text-ink transition-colors hover:border-primary/40 hover:text-primary-strong"
                >
                  ORCID research profile
                  <span className="sr-only">(opens in new tab)</span>
                  <svg viewBox="0 0 16 16" aria-hidden="true" className="h-3.5 w-3.5 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M6 3h7v7M13 3L7 9" />
                    <path d="M11 9v4H3V5h4" />
                  </svg>
                </a>
              </li>
              {publicRepositoryProjects().map((project) => {
                const repositoryUrl = projectRepositoryUrl(project);
                if (!repositoryUrl) return null;
                return (
                  <li key={project.slug}>
                    <a
                      href={repositoryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex min-h-11 items-center justify-between gap-3 rounded-2xl border border-line bg-page/70 px-4 py-3 text-[0.9375rem] font-semibold text-ink transition-colors hover:border-primary/40 hover:text-primary-strong"
                    >
                      {project.title} repository
                      <span className="sr-only">(opens in new tab)</span>
                      <svg viewBox="0 0 16 16" aria-hidden="true" className="h-3.5 w-3.5 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M6 3h7v7M13 3L7 9" />
                        <path d="M11 9v4H3V5h4" />
                      </svg>
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <p className="mt-8 text-sm leading-relaxed text-ink-muted">
          This site intentionally publishes no phone number, messaging handle, or contact form.
          GitHub and LinkedIn links are professional evidence and profile destinations, not
          messaging channels. The Atlanai AI case study links only its public website, because
          its source code is proprietary.
        </p>
      </Container>
    </>
  );
}

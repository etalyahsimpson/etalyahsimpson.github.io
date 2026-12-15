import type { Metadata } from "next";
import { PageHero } from "@/components/layout/page-hero";
import { Container } from "@/components/layout/container";
import { buildRouteMetadata } from "@/lib/metadata";
import { featuredProjects } from "@/content/projects";
import { ProjectCard } from "@/components/projects/project-card";
import { EXTERNAL_LINKS } from "@/content/site";
import { GitHubIcon } from "@/components/layout/es-mark";

export const metadata: Metadata = buildRouteMetadata({
  title: "Projects",
  description:
    "My public engineering projects: PolicyGuard AI (AI response evaluation workbench), VendorLens AI (supplier entity resolution), BECBarrier (BEC investigation and payment-change safeguarding), RippleGate (API compatibility and release verification), and NourishRelay (food recovery logistics, in progress), each with a repository and case study.",
  path: "/projects/",
  image: "/previews/etalyah-home.png",
});

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        eyebrow="Projects"
        title="Engineering work you can inspect"
        description="Five public software projects, four published repositories and one in progress, each with source, tests, and documented evidence on GitHub, plus a case study on this site explaining the problem, the architecture, and the verified results."
        breadcrumbs={[{ label: "Projects" }]}
      >
        <div className="mt-6">
          <a
            href={EXTERNAL_LINKS.githubProfile}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line bg-surface px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-primary/40 hover:text-primary-strong"
            aria-label="Explore my GitHub profile for full source access (opens in new tab)"
          >
            <GitHubIcon />
            Explore my GitHub profile
          </a>
        </div>
      </PageHero>

      <Container className="copy-deter py-14 sm:py-16 lg:py-20">
        <div className="grid gap-6 lg:grid-cols-3">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>

        <div className="mt-10 rounded-3xl border border-line bg-surface-muted/60 p-6 sm:p-8">
          <h2 className="text-base font-extrabold text-ink">Evidence policy</h2>
          <p className="mt-3 max-w-3xl text-[0.9375rem] leading-relaxed text-ink-muted">
            I verified every technology badge on this site against the implementation in the
            linked repository before publishing. Metrics come from each repository's committed
            case study and CI runs. Four projects are published repositories that run locally
            from their repositories; NourishRelay is an in-progress implementation I present
            with its repository's own status. None of them has a public deployment, commercial
            users, or customer data. My independent technical report lives separately on the{" "}
            <a
              href={EXTERNAL_LINKS.publicationSite}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-primary-strong underline decoration-primary/30 underline-offset-4 hover:decoration-primary"
            >
              publication site
              <span className="sr-only"> (opens in new tab)</span>
            </a>
            .
          </p>
        </div>
      </Container>
    </>
  );
}

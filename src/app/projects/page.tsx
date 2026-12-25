import type { Metadata } from "next";
import { PageHero } from "@/components/layout/page-hero";
import { Container } from "@/components/layout/container";
import { buildRouteMetadata } from "@/lib/metadata";
import { featuredProjects, privateCodebaseProjects, publicRepositoryProjects } from "@/content/projects";
import { ProjectCard } from "@/components/projects/project-card";
import { EXTERNAL_LINKS } from "@/content/site";
import { GitHubIcon } from "@/components/layout/es-mark";

export const metadata: Metadata = buildRouteMetadata({
  title: "Projects",
  description:
    "My engineering projects: Atlanai AI (idea-to-product collaboration platform, live website with a proprietary codebase) plus five public repositories: PolicyGuard AI (AI response evaluation workbench), VendorLens AI (supplier entity resolution), BECBarrier (BEC investigation and payment-change safeguarding), RippleGate (API compatibility and release verification), and NourishRelay (food recovery logistics, in progress), each with a case study.",
  path: "/projects/",
  image: "/previews/etalyah-home.png",
});

/**
 * Projects overview. Counts and wording are derived from the registry: public
 * repository projects keep their repository discovery, and private-codebase
 * projects are presented as documented case studies with a public website.
 */
export default function ProjectsPage() {
  const publicProjects = featuredProjects.filter((project) =>
    publicRepositoryProjects().some((entry) => entry.slug === project.slug),
  );
  const inProgress = publicProjects.filter((project) => project.status === "in-progress").length;
  const published = publicProjects.length - inProgress;
  const privateCount = featuredProjects.filter((project) =>
    privateCodebaseProjects().some((entry) => entry.slug === project.slug),
  ).length;

  return (
    <>
      <PageHero
        eyebrow="Projects"
        title="Engineering work, documented with evidence"
        description={`${publicProjects.length} public software projects (${published} published repositories and ${inProgress} in progress) with source, tests and documented evidence on GitHub, plus ${privateCount} professionally documented case study with a proprietary codebase and a public website. Every project has a case study on this site explaining the problem, the architecture, and the verified results.`}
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
            For the five public repositories, I verified every technology badge against the
            implementation in the linked repository before publishing, and metrics come from each
            repository's committed case study and CI runs. Those projects run locally from their
            repositories with no public deployment, commercial users, or customer data; NourishRelay
            is an in-progress implementation I present with its repository's own status. Atlanai AI
            is different by design: its source code is proprietary, so no repository is linked, and
            its capabilities were instead confirmed against the live public application at
            atlanai.net, with planned capabilities listed separately. My independent technical report
            lives separately on the{" "}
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

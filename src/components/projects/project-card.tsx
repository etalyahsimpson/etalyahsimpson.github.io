import Image from "next/image";
import Link from "next/link";
import type { PortfolioProject } from "@/content/projects";
import { StatusPill } from "@/components/ui/chip";
import { TechnologyBadge } from "@/components/ui/technology-badge";
import { GitHubIcon } from "@/components/layout/es-mark";
import { cn } from "@/lib/utils";

/**
 * Featured project card led by the project's approved cover artwork: the
 * owner-approved branding image (or the authentic branded banner when no
 * artwork was supplied) is the dominant, full-width visual at its natural
 * proportions, followed by title, concise value copy, verified technology
 * badges, and separated case-study/repository actions. The genuine
 * repository banners and application screenshots stay on the individual
 * case-study pages as authentic engineering evidence.
 *
 * Click targets stay deliberately separated:
 * - the media, title, and "Explore case study" open the INTERNAL static
 *   case-study route;
 * - the GitHub badge opens the EXTERNAL repository in a new tab.
 * No anchors are nested inside other interactive elements.
 */
export function ProjectCard({
  project,
  className,
}: {
  project: PortfolioProject;
  className?: string;
}) {
  const extraTech = project.implementedTechnologies.length - 6;
  // Approved cover artwork when the owner supplied one; the authentic branded
  // banner otherwise. Rendered at native proportions, filling the inner card
  // width: the whole image stays visible with no cropping or distortion.
  const artwork = project.thumbnail ?? project.banner;

  return (
    <article
      className={cn(
        "card-lift group flex h-full flex-col overflow-hidden rounded-[1.35rem] border border-line bg-surface shadow-card",
        className,
      )}
    >
      <Link
        href={`/projects/${project.slug}/`}
        aria-label={`View ${project.title} case study`}
        className="block focus-visible:outline-none"
      >
        {/* Approved project branding artwork: dominant, full-width cover at
            native proportions. Status lives in the metadata row below so it
            never covers the artwork's brand name or logos. */}
        <Image
          src={artwork.src}
          alt={artwork.alt}
          width={artwork.width}
          height={artwork.height}
          loading="lazy"
          draggable={false}
          sizes="(min-width: 1024px) 372px, (min-width: 640px) 88vw, 92vw"
          className="block h-auto w-full"
        />
      </Link>

      <div className="flex flex-1 flex-col p-6 pt-5">
        <div className="flex flex-wrap items-center gap-3">
          <p className="text-[0.6875rem] font-bold uppercase tracking-[0.14em] text-ink-muted">
            {project.industry}
          </p>
          <StatusPill
            label={project.statusLabel}
            tone={project.status === "in-progress" ? "progress" : "published"}
          />
        </div>
        <h3 className="mt-2 text-[1.375rem] font-extrabold tracking-[-0.015em] text-ink">
          <Link
            href={`/projects/${project.slug}/`}
            className="transition-colors hover:text-primary-strong"
          >
            {project.title}
          </Link>
        </h3>
        <p className="mt-1 text-sm font-semibold text-primary-strong">{project.subtitle}</p>
        <p className="mt-3 flex-1 text-[0.9375rem] leading-relaxed text-ink-muted">
          {project.cardSummary}
        </p>

        <ul
          className="mt-5 flex flex-wrap gap-1.5"
          aria-label={`${project.title} technologies`}
        >
          {project.implementedTechnologies.slice(0, 6).map((tech) => (
            <li key={tech}>
              <TechnologyBadge name={tech} />
            </li>
          ))}
          {extraTech > 0 ? (
            <li className="inline-flex items-center rounded-[0.7rem] border border-primary/20 bg-primary-soft/70 px-2.5 py-[0.38rem] text-[0.78rem] font-semibold leading-none text-primary-strong">
              +{extraTech} in repo
            </li>
          ) : null}
        </ul>

        <div className="mt-6 flex items-center justify-between gap-3 border-t border-line pt-5">
          <Link
            href={`/projects/${project.slug}/`}
            className="inline-flex min-h-11 items-center gap-2 rounded-full bg-primary-soft px-4 py-2.5 text-sm font-bold text-primary-strong transition-colors hover:bg-primary-soft/70"
            aria-label={`Explore ${project.title} case study`}
          >
            Explore case study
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

          <a
            href={project.repositoryUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View ${project.title} GitHub repository (opens in new tab)`}
            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line px-4 py-2.5 text-sm font-semibold text-ink-muted transition-colors hover:border-primary/40 hover:text-primary-strong"
          >
            <GitHubIcon />
            Repository
          </a>
        </div>
      </div>
    </article>
  );
}

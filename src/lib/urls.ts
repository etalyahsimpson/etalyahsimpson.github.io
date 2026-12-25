import { SITE } from "@/content/site";

/** Build an absolute https URL for a site path (path starts with "/"). */
export function absoluteUrl(path: string): string {
  const clean = path.startsWith("/") ? path : `/${path}`;
  return `${SITE.origin}${clean === "/" ? "/" : clean}`;
}

/** Canonical public URL of a project case study. */
export function projectUrl(slug: string): string {
  return absoluteUrl(`/projects/${slug}/`);
}

// NOTE: repository URL access is centralized in the content registry
// (`projectRepositoryUrl` in src/content/projects.ts) because the URL is
// optional for proprietary-codebase projects; that typed helper is the single
// decision point for every rendered surface.

/** Mailto link, the standards-based fallback for users unable to use Gmail. */
export function emailLink(email: string): string {
  return `mailto:${email}`;
}

import { EXTERNAL_LINKS } from "@/content/site";
import { cn } from "@/lib/utils";

/**
 * Founder role line for the homepage hero: "Founder, Atlanai AI" beside a
 * "Visit Atlanai AI" link to the official company website. It sits under the
 * competency block as a quiet complement to the engineering identity and is
 * deliberately smaller than the gold professional title. The company source
 * code is proprietary, so the only destination offered here is the public
 * website.
 */
export function FounderLine({ className }: { className?: string }) {
  return (
    <p
      className={cn(
        "flex flex-wrap items-center gap-x-3 gap-y-1.5 text-sm font-semibold text-ink",
        className,
      )}
    >
      <span className="inline-flex min-h-11 items-center gap-2">
        <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
        Founder, Atlanai AI
      </span>
      <a
        href={EXTERNAL_LINKS.atlanaiWebsite}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Visit Atlanai AI (opens in new tab)"
        className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-primary/30 bg-primary-soft/70 px-3.5 py-1.5 text-sm font-bold text-primary-strong transition-colors hover:bg-primary-soft"
      >
        Visit Atlanai AI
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
    </p>
  );
}

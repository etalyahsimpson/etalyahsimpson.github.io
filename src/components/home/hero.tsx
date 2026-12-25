import Image from "next/image";
import { Fragment } from "react";
import { profile } from "@/content/profile";
import { heroPortrait } from "@/content/profile-media";
import { heroSkills } from "@/content/skills";
import { EXTERNAL_LINKS } from "@/content/site";
import { Button } from "@/components/ui/button";
import { GitHubIcon, GmailIcon } from "@/components/layout/es-mark";
import { TechnologyBadge } from "@/components/ui/technology-badge";
import { FounderLine } from "@/components/home/founder-line";

/**
 * Homepage hero: the LinkedIn-banner identity in code. The name is set in
 * the display serif as a single ivory block (largest element on the page),
 * the professional title follows in champagne-gold sans flanked by gold
 * hairlines, then the competency lines, the introduction and the primary
 * actions. The Founder role complements that identity as a quiet line under
 * the competency block ("Founder, Atlanai AI" plus a "Visit Atlanai AI" link)
 * and never outranks the engineering title. The owner-approved official
 * portrait sits on the right inside a gold-keylined frame. The portrait is a
 * static editorial placement.
 */
export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-heading" className="relative overflow-hidden">
      {/* restrained decorative field: a champagne haze top-right, navy wash below */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -top-48 right-[-14%] h-[36rem] w-[36rem] rounded-full bg-primary opacity-[0.08] [mask-image:radial-gradient(closest-side,black,transparent)]" />
        <div className="absolute bottom-[-30%] left-[-10%] h-[26rem] w-[26rem] rounded-full bg-section [mask-image:radial-gradient(closest-side,black,transparent)]" />
      </div>

      <div className="copy-deter relative mx-auto grid w-full max-w-[1180px] gap-12 px-4 pb-16 pt-12 sm:px-6 sm:pt-16 lg:grid-cols-[1.12fr_0.88fr] lg:items-center lg:gap-14 lg:px-8 lg:pb-24 lg:pt-20">
        <div>
          <p className="eyebrow flex items-center gap-2.5">
            <span
              aria-hidden="true"
              className="inline-block h-1.5 w-1.5 rounded-full bg-primary"
            />
            {profile.location} · Engineering Portfolio
          </p>

          {/* Primary heading: one consistent ivory colour, never split. The two
              words are separate blocks; the space between them keeps the
              heading's text reading "Etalyah Simpson" without rendering a gap. */}
          <h1 id="hero-heading" className="hero-name mt-5 text-ink">
            <span className="block">{profile.firstName}</span>{" "}
            <span className="block">{profile.lastName}</span>
          </h1>

          {/* Secondary heading in champagne gold, flanked by gold hairlines */}
          <div className="mt-6 flex items-center gap-4">
            <span aria-hidden="true" className="hidden h-px w-12 shrink-0 bg-primary sm:block" />
            <p className="hero-title text-primary">{profile.heroTitle}</p>
            <span
              aria-hidden="true"
              className="hidden h-px flex-1 bg-gradient-to-r from-primary/70 to-transparent md:block"
            />
          </div>

          {/* Third-level competencies: ivory text, gold bullets, one line each */}
          <p className="hero-competencies mt-4 text-ink">
            {profile.heroCompetencies.map((line) => (
              <span key={line.join(" ")} className="block">
                {line.map((item, index) => (
                  <Fragment key={item}>
                    {index > 0 && <span className="text-primary"> • </span>}
                    <span>{item}</span>
                  </Fragment>
                ))}
              </span>
            ))}
          </p>

          {/* Founder role: complements the engineering identity without
              replacing it. The company link opens the official website. */}
          <FounderLine className="mt-4" />

          <p className="mt-6 max-w-[36rem] text-[1.0625rem] leading-[1.7] text-ink-muted">
            {profile.heroValue}
          </p>

          {/* Actions: a stacked block on narrow screens (the primary action
              full width, the two secondary actions sharing one row once they
              fit side by side), one wrapping row from tablet width up. */}
          <div className="mt-8 grid grid-cols-1 gap-3 min-[480px]:grid-cols-2 sm:flex sm:flex-wrap sm:items-center">
            <Button href="/projects/" size="lg" className="min-[480px]:col-span-2 sm:col-auto">
              View my projects
            </Button>
            <Button
              href={EXTERNAL_LINKS.githubProfile}
              external
              size="lg"
              variant="outline"
              iconLeading={<GitHubIcon />}
              ariaLabel="Explore my GitHub profile (opens in new tab)"
            >
              Explore my GitHub
            </Button>
            <Button
              href={EXTERNAL_LINKS.gmailCompose}
              external
              size="lg"
              variant="ghost"
              iconLeading={<GmailIcon className="h-[1.15em] w-[1.15em]" />}
              ariaLabel="Email me in Gmail (opens in new tab)"
            >
              Email me
            </Button>
          </div>

          <div className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary-soft/70 px-3.5 py-1.5 text-[0.8125rem] font-bold text-primary-strong">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-primary" />
              {profile.yearsBadge}
            </span>
            <ul className="flex flex-wrap items-center gap-1.5" aria-label="Core technologies">
              {heroSkills.map((skill) => (
                <li key={skill}>
                  <TechnologyBadge name={skill} />
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Official portrait: the single hero photograph, no rotation or slides */}
        <div className="relative mx-auto w-full max-w-[460px] lg:max-w-none">
          <div
            aria-hidden="true"
            className="dot-grid absolute -right-5 -top-5 h-28 w-28 rounded-2xl opacity-70"
          />

          {/* Gold-keylined frame: a champagne outer edge and an inner hairline */}
          <div className="relative rounded-[1.6rem] border border-primary/35 bg-gradient-to-b from-surface-raised to-section p-2.5 shadow-card">
            <div className="relative overflow-hidden rounded-[1.25rem] ring-1 ring-inset ring-primary/40">
              <Image
                src={heroPortrait.src}
                alt={heroPortrait.alt}
                width={heroPortrait.width}
                height={heroPortrait.height}
                priority={heroPortrait.priority}
                draggable={false}
                sizes="(min-width: 1024px) 466px, (min-width: 640px) 60vw, 92vw"
                className="aspect-[4/5] w-full object-cover object-[center_30%]"
              />
            </div>
          </div>

          <div className="absolute -bottom-5 left-5 max-w-[16.5rem] rounded-2xl border border-line bg-surface px-4 py-3 shadow-card">
            <p className="text-[0.6875rem] font-bold uppercase tracking-[0.12em] text-primary-strong">
              Currently
            </p>
            <p className="mt-1 text-[0.8375rem] font-semibold leading-snug text-ink">
              PhD student in Machine Learning / AI, Carnegie Mellon University
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

import type { Metadata } from "next";
import { Hero } from "@/components/home/hero";
import { AboutSection } from "@/components/home/about-section";
import { FounderSection } from "@/components/home/founder-section";
import { SkillsSection } from "@/components/home/skills-section";
import { ProjectsSection } from "@/components/home/projects-section";
import { ResearchSection } from "@/components/home/research-section";
import { ExperienceSection } from "@/components/home/experience-section";
import { RoadmapSection } from "@/components/home/roadmap-section";
import { EducationSection } from "@/components/home/education-section";
import { ContactSection } from "@/components/home/contact-section";
import { buildRouteMetadata } from "@/lib/metadata";
import { profile } from "@/content/profile";
import { EXTERNAL_LINKS, SITE } from "@/content/site";

export const metadata: Metadata = buildRouteMetadata({
  title: "Etalyah Simpson · Software & AI Engineering | Agentic Coding, AI Evaluation, Software Security",
  description: SITE.description,
  path: "/",
  image: "/previews/etalyah-home.png",
  type: "profile",
});

/**
 * schema.org Person: permitted public facts only. No telephone.
 *
 * The Founder role is carried two ways: in `jobTitle`, and through an
 * `worksFor` relationship to an Organization node for Atlanai AI whose `url`
 * is the public company website and whose `founder` points back to this
 * Person. The organization is typed as a plain Organization: no
 * incorporation, funding, LinkedIn company page, or other unestablished
 * property is asserted.
 */
function PersonJsonLd() {
  const personId = `${SITE.url}#person`;
  const data = {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": personId,
    name: profile.name,
    url: SITE.url,
    email: `mailto:${profile.email}`,
    jobTitle: ["Software & AI Engineer", "Founder"],
    description: SITE.description,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Philadelphia",
      addressRegion: "PA",
      addressCountry: "US",
    },
    sameAs: [
      EXTERNAL_LINKS.githubProfile,
      EXTERNAL_LINKS.linkedinProfile,
      EXTERNAL_LINKS.orcidProfile,
    ],
    worksFor: {
      "@type": "Organization",
      "@id": "https://etalyahsimpson.github.io/#atlanai-ai",
      name: "Atlanai AI",
      url: EXTERNAL_LINKS.atlanaiWebsite,
      founder: { "@id": personId },
    },
    knowsAbout: [
      "Software engineering",
      "Software assurance",
      "Agentic coding",
      "AI evaluation",
      "Machine learning",
      "Specification-based verification",
      "Full-stack development",
      "Technical leadership",
    ],
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export default function HomePage() {
  return (
    <>
      <PersonJsonLd />
      <Hero />
      <AboutSection />
      <FounderSection />
      <SkillsSection />
      <ProjectsSection />
      <ResearchSection />
      <ExperienceSection />
      <RoadmapSection />
      <EducationSection />
      <ContactSection />
    </>
  );
}

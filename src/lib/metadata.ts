import type { Metadata } from "next";
import { SITE } from "@/content/site";
import { absoluteUrl } from "@/lib/urls";

/** Highwire/Google Scholar-style citation tags for research works. */
export interface CitationMetadata {
  title: string;
  author: string;
  /** Online availability date (YYYY-MM-DD). */
  onlineDate: string;
  language?: string;
  keywords?: string;
  version?: string;
}

interface RouteMetadataInput {
  title: string;
  description: string;
  path: string;
  image?: string;
  type?: "website" | "profile" | "article";
  citation?: CitationMetadata;
}

/**
 * Build complete per-route metadata: title, description, canonical, Open
 * Graph, Twitter card values, and (for research works) scholarly citation
 * tags, all resolved against the production origin. Rendered into the
 * initial static HTML at build time.
 */
export function buildRouteMetadata({
  title,
  description,
  path,
  image = "/previews/etalyah-home.png",
  type = "website",
  citation,
}: RouteMetadataInput): Metadata {
  const url = absoluteUrl(path);
  const ogImage = absoluteUrl(image);
  return {
    title,
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title,
      description,
      url,
      siteName: SITE.title,
      type,
      ...(type === "article"
        ? {
            article: {
              publishedTime: citation?.onlineDate,
              authors: [SITE.url],
            },
          }
        : {}),
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: `${title} · ${SITE.title}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
    ...(citation
      ? {
          other: {
            citation_title: citation.title,
            citation_author: citation.author,
            citation_online_date: citation.onlineDate,
            citation_publication_date: citation.onlineDate,
            citation_language: citation.language ?? "en",
            ...(citation.keywords ? { citation_keywords: citation.keywords } : {}),
            ...(citation.version ? { citation_article_number: `Version ${citation.version}` } : {}),
          },
        }
      : {}),
  };
}

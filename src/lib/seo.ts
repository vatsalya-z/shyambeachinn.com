import type { Metadata } from "next";
import { HOTEL } from "@/data/hotel";

export const SITE_LAST_MODIFIED = "2026-12-08";

export const PUBLIC_ROUTES = [
  "/",
  "/rooms",
  "/about",
  "/gallery",
  "/contact",
] as const;

export interface PageMetadataInput {
  title: string;
  description: string;
  path: "/" | "/rooms" | "/about" | "/gallery" | "/contact";
  keywords: string[];
  ogImage: string;
  ogImageAlt: string;
}

export function buildPageMetadata({
  title,
  description,
  path,
  keywords,
  ogImage,
  ogImageAlt,
}: PageMetadataInput): Metadata {
  const canonicalUrl = path === "/" ? HOTEL.domain : `${HOTEL.domain}${path}`;
  const socialTitle = path === "/" ? title : `${title} | ${HOTEL.name} Puri`;

  return {
    title,
    description,
    keywords,
    alternates: {
      canonical: path,
      languages: {
        "en-IN": path,
        "x-default": path,
      },
    },
    openGraph: {
      type: "website",
      locale: "en_IN",
      url: canonicalUrl,
      siteName: HOTEL.name,
      title: socialTitle,
      description,
      images: [
        {
          url: ogImage,
          width: 1600,
          height: 900,
          alt: ogImageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: [ogImage],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
  };
}

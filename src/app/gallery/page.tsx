import type { Metadata } from "next";
import { GALLERY_FAQS, GALLERY_IMAGES, HOTEL } from "@/data/hotel";
import { KEYWORD_MAP } from "@/data/seo/keywordMap";
import {
  getBreadcrumbSchema,
  getFaqSchema,
  getGallerySchema,
  getWebPageSchema,
} from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { RelatedPages } from "@/components/seo/RelatedPages";
import { GalleryHero } from "@/components/gallery/GalleryHero";
import { GalleryClient } from "@/components/gallery/GalleryClient";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { CoastalCtaSection } from "@/components/home/CoastalCtaSection";
import { RoomsMapSection } from "@/components/rooms/RoomsMapSection";

const gallerySeo = KEYWORD_MAP["/gallery"];

export const metadata: Metadata = {
  title: gallerySeo.seoTitle,
  description: gallerySeo.metaDescription,
  keywords: [gallerySeo.primaryKeyword, ...gallerySeo.secondaryKeywords],
  alternates: { canonical: "/gallery" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: `${HOTEL.domain}/gallery`,
    siteName: HOTEL.name,
    title: `${gallerySeo.seoTitle} | ${HOTEL.name} Puri`,
    description: gallerySeo.metaDescription,
    images: [
      {
        url: "/images/views/upper-window-sea-view.jpg",
        width: 1600,
        height: 900,
        alt: "Side sea-view and property photo gallery of Shyam Beach Inn Puri",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${gallerySeo.seoTitle} | ${HOTEL.name} Puri`,
    description: gallerySeo.metaDescription,
    images: ["/images/views/upper-window-sea-view.jpg"],
  },
};

export default function GalleryPage() {
  return (
    <>
      <JsonLd
        data={getWebPageSchema({
          path: "/gallery",
          title: `${gallerySeo.seoTitle} | ${HOTEL.name} Puri`,
          description: gallerySeo.metaDescription,
          type: "CollectionPage",
        })}
      />
      <JsonLd data={getGallerySchema(GALLERY_IMAGES)} />
      <JsonLd data={getFaqSchema(GALLERY_FAQS)} />
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Gallery", path: "/gallery" },
        ])}
      />

      {/* COMPACT EDITORIAL GALLERY HERO */}
      <GalleryHero />

      <Breadcrumbs items={[{ label: "Photo Gallery" }]} />

      <GalleryClient images={GALLERY_IMAGES} />

      <FaqAccordion
        items={GALLERY_FAQS}
        eyebrow="Gallery & Property Questions"
        heading="Questions About Our Photos & Rooms"
        subtitle="Learn more about the authentic Google Business Profile photos of our rooms, balconies, sea-view dining lounge, and facilities."
        ctaHref="/rooms"
        ctaLabel="Explore All Room Categories"
      />

      <CoastalCtaSection
        eyebrow="Direct Stay Reservations · Puri, Odisha"
        heading="Like What You See? Reserve Directly With Shyam Beach Inn"
        description="Check live availability for Deluxe King rooms, glass-balcony stays, or 3/4-bed family suites steps from Golden Beach."
        backgroundImage="/images/cta/gallery-cta-sea-view-room.jpg"
        backgroundAlt="Side Sea-View AC boutique room at Shyam Beach Inn Puri at twilight with glass balcony overlooking the Bay of Bengal"
      />

      <RoomsMapSection />

      <RelatedPages currentPath="/gallery" />
    </>
  );
}

import type { Metadata } from "next";
import { GALLERY_IMAGES, HOME_FAQS, HOTEL, ROOMS } from "@/data/hotel";
import { KEYWORD_MAP } from "@/data/seo/keywordMap";
import {
  getBreadcrumbSchema,
  getFaqSchema,
  getGallerySchema,
  getHotelSchema,
  getRoomsItemListSchema,
  getWebPageSchema,
  getWebsiteSchema,
} from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { HomeHero } from "@/components/home/HomeHero";
import { AboutHotelSection } from "@/components/home/AboutHotelSection";
import { WhyChooseSection } from "@/components/home/WhyChooseSection";
import { RoomsShowcaseSection } from "@/components/home/RoomsShowcaseSection";
import { HomeGallerySection } from "@/components/home/HomeGallerySection";
import { NearbyAttractionsSection } from "@/components/home/NearbyAttractionsSection";
import { GuestTestimonialsSection } from "@/components/home/GuestTestimonialsSection";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { CoastalCtaSection } from "@/components/home/CoastalCtaSection";
import { HomeContactLocationSection } from "@/components/home/HomeContactLocationSection";

const homeSeo = KEYWORD_MAP["/"];

export const metadata: Metadata = {
  title: {
    absolute: homeSeo.seoTitle,
  },
  description: homeSeo.metaDescription,
  keywords: [homeSeo.primaryKeyword, ...homeSeo.secondaryKeywords],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: HOTEL.domain,
    siteName: HOTEL.name,
    title: homeSeo.seoTitle,
    description: homeSeo.metaDescription,
    images: [
      {
        url: "/images/exterior/night-facade-signboard.jpg",
        width: 1600,
        height: 900,
        alt: "Shyam Beach Inn illuminated evening exterior facade on New Marine Drive Road, Puri",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: homeSeo.seoTitle,
    description: homeSeo.metaDescription,
    images: ["/images/exterior/night-facade-signboard.jpg"],
  },
};

export default function HomePage() {
  return (
    <>
      <JsonLd data={getWebsiteSchema()} />
      <JsonLd
        data={getWebPageSchema({
          path: "/",
          title: homeSeo.seoTitle,
          description: homeSeo.metaDescription,
        })}
      />
      <JsonLd data={getHotelSchema()} />
      <JsonLd data={getRoomsItemListSchema(ROOMS)} />
      <JsonLd data={getGallerySchema(GALLERY_IMAGES)} />
      <JsonLd data={getFaqSchema(HOME_FAQS)} />
      <JsonLd data={getBreadcrumbSchema([{ name: "Home", path: "/" }])} />

      {/* Section 1: Existing Hero Section (Completely Untouched) */}
      <HomeHero />

      {/* Section 2: About Shyam Beach Inn */}
      <AboutHotelSection />

      {/* Section 3: Why Choose Shyam Beach Inn */}
      <WhyChooseSection />

      {/* Section 4: Our Rooms & Accommodation */}
      <RoomsShowcaseSection />

      {/* Section 5: Hotel Gallery */}
      <HomeGallerySection />

      {/* Section 6: Location & Nearby Attractions */}
      <NearbyAttractionsSection />

      {/* Section 7: Guest Experience / Testimonials */}
      <GuestTestimonialsSection />

      {/* Section 8: Frequently Asked Questions */}
      <FaqAccordion
        items={HOME_FAQS}
        eyebrow="Helpful Guest Information"
        heading="Frequently Asked Questions"
        subtitle="Clear, verified answers about Shyam Beach Inn's location near Puri Beach, available AC room categories, parking, room amenities, and direct reservations."
        ctaHref="/contact"
        ctaLabel="Still Have Questions? Contact Us"
      />

      {/* Section 9: Strong Full-Width Coastal CTA Section */}
      <CoastalCtaSection />

      {/* Section 10: Contact Us & Location (Two-Column Layout + Google Map) */}
      <HomeContactLocationSection />
    </>
  );
}

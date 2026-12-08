import type { Metadata } from "next";
import { ABOUT_FAQS, HOTEL, ROOMS } from "@/data/hotel";
import { KEYWORD_MAP } from "@/data/seo/keywordMap";
import {
  getBreadcrumbSchema,
  getFaqSchema,
  getHotelSchema,
  getRoomsItemListSchema,
  getWebPageSchema,
} from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { RelatedPages } from "@/components/seo/RelatedPages";
import { AboutHero } from "@/components/about/AboutHero";
import { AboutStorySection } from "@/components/about/AboutStorySection";
import { AboutHospitalitySection } from "@/components/about/AboutHospitalitySection";
import { AboutRoomsSection } from "@/components/about/AboutRoomsSection";
import { AboutLocationAdvantageSection } from "@/components/about/AboutLocationAdvantageSection";
import { AboutExplorePuriSection } from "@/components/about/AboutExplorePuriSection";
import { AboutGallerySection } from "@/components/about/AboutGallerySection";
import { AboutWhyChooseUsSection } from "@/components/about/AboutWhyChooseUsSection";
import { AboutTestimonialsSection } from "@/components/about/AboutTestimonialsSection";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { AboutFinalCtaSection } from "@/components/about/AboutFinalCtaSection";

const aboutSeo = KEYWORD_MAP["/about"];

export const metadata: Metadata = {
  title: aboutSeo.seoTitle,
  description: aboutSeo.metaDescription,
  keywords: [aboutSeo.primaryKeyword, ...aboutSeo.secondaryKeywords],
  alternates: { canonical: "/about" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: `${HOTEL.domain}/about`,
    siteName: HOTEL.name,
    title: `${aboutSeo.seoTitle} | ${HOTEL.name}`,
    description: aboutSeo.metaDescription,
    images: [
      {
        url: "/images/exterior/night-facade-signboard.jpg",
        width: 1600,
        height: 900,
        alt: "Shyam Beach Inn illuminated evening facade on New Marine Drive Road, Puri",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${aboutSeo.seoTitle} | ${HOTEL.name}`,
    description: aboutSeo.metaDescription,
    images: ["/images/exterior/night-facade-signboard.jpg"],
  },
};

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={getWebPageSchema({
          path: "/about",
          title: `${aboutSeo.seoTitle} | ${HOTEL.name}`,
          description: aboutSeo.metaDescription,
          type: "AboutPage",
        })}
      />
      <JsonLd data={getHotelSchema()} />
      <JsonLd data={getRoomsItemListSchema(ROOMS)} />
      <JsonLd data={getFaqSchema(ABOUT_FAQS)} />
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "About Us", path: "/about" },
        ])}
      />

      {/* Section 1: About Page Hero / Banner */}
      <AboutHero />

      <Breadcrumbs items={[{ label: "About & Amenities" }]} />

      {/* Section 2: Introduction – Our Story */}
      <AboutStorySection />

      {/* Section 3: Our Hospitality / What Makes Us Special */}
      <AboutHospitalitySection />

      {/* Section 4: Our Rooms & Accommodation */}
      <AboutRoomsSection />

      {/* Section 5: Location Advantage */}
      <AboutLocationAdvantageSection />

      {/* Section 6: Explore Puri – Nearby Attractions */}
      <AboutExplorePuriSection />

      {/* Section 7: Our Property Gallery */}
      <AboutGallerySection />

      {/* Section 8: Why Guests Can Choose Us */}
      <AboutWhyChooseUsSection />

      {/* Section 9: Guest Testimonials */}
      <AboutTestimonialsSection />

      {/* Section 10: Frequently Asked Questions */}
      <FaqAccordion
        items={ABOUT_FAQS}
        eyebrow="Guest Answers & Policies"
        heading="Frequently Asked Questions"
        subtitle="Verified answers about Shyam Beach Inn's New Marine Drive location, AC rooms, amenities, parking, contact numbers, and Google Maps directions."
        ctaHref="/contact"
        ctaLabel="Contact Our Front Desk"
      />

      {/* Section 11: Final CTA – Plan Your Stay */}
      <AboutFinalCtaSection />

      <RelatedPages currentPath="/about" />
    </>
  );
}

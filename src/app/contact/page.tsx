import type { Metadata } from "next";
import { IoLocationSharp, IoOpenOutline } from "react-icons/io5";
import { CONTACT_FAQS, HOTEL, LANDMARKS } from "@/data/hotel";
import { KEYWORD_MAP } from "@/data/seo/keywordMap";
import {
  getBreadcrumbSchema,
  getFaqSchema,
  getHotelSchema,
  getWebPageSchema,
} from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { RelatedPages } from "@/components/seo/RelatedPages";
import { ContactHero } from "@/components/contact/ContactHero";
import {
  ClipRevealImage,
  HorizontalCardDeck,
  InteractiveCard,
  Reveal,
} from "@/components/motion/MotionPrimitives";
import { ContactForm } from "@/components/contact/ContactForm";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { CoastalCtaSection } from "@/components/home/CoastalCtaSection";
import { RoomsMapSection } from "@/components/rooms/RoomsMapSection";
import { SectionHeader } from "@/components/sections/SectionHeader";

const contactSeo = KEYWORD_MAP["/contact"];

export const metadata: Metadata = {
  title: contactSeo.seoTitle,
  description: contactSeo.metaDescription,
  keywords: [contactSeo.primaryKeyword, ...contactSeo.secondaryKeywords],
  alternates: { canonical: "/contact" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: `${HOTEL.domain}/contact`,
    siteName: HOTEL.name,
    title: `${contactSeo.seoTitle} | ${HOTEL.name} Puri`,
    description: contactSeo.metaDescription,
    images: [
      {
        url: "/images/exterior/night-facade-signboard.jpg",
        width: 1600,
        height: 900,
        alt: "Shyam Beach Inn location at C1, New Marine Drive Road, Baliapanda, Puri",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${contactSeo.seoTitle} | ${HOTEL.name} Puri`,
    description: contactSeo.metaDescription,
    images: ["/images/exterior/night-facade-signboard.jpg"],
  },
};

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={getWebPageSchema({
          path: "/contact",
          title: `${contactSeo.seoTitle} | ${HOTEL.name} Puri`,
          description: contactSeo.metaDescription,
          type: "ContactPage",
        })}
      />
      <JsonLd data={getHotelSchema()} />
      <JsonLd data={getFaqSchema(CONTACT_FAQS)} />
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ])}
      />

      {/* COMPACT EDITORIAL CONTACT HERO */}
      <ContactHero />

      <Breadcrumbs items={[{ label: "Contact & Directions" }]} />

      {/* FORM + MAP + NAP */}
      <section className="mx-auto max-w-7xl px-3.5 sm:px-6 lg:px-8 py-10 sm:py-14 md:py-16">
        <SectionHeader
          eyebrow="Direct Hotel Reservations & Enquiry"
          heading="Send Us a Message or Visit"
          subtitle="Fill out the quick booking enquiry form below, or reach our 24/7 front desk directly by phone, WhatsApp, or Google Maps."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
          <Reveal direction="left" className="lg:col-span-7">
            <ContactForm />
          </Reveal>

          <Reveal direction="right" className="lg:col-span-5 space-y-5">
            <div className="rounded-2xl sm:rounded-3xl bg-white border border-[#E7E1D6] p-5 sm:p-6 shadow-xs space-y-4">
              <h3 className="font-display text-2xl font-bold text-[#0B2239]">
                Hotel Address &amp; Direct Desk
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3 text-xs sm:text-sm text-[#526273]">
                <p>
                  <strong className="text-[#0B2239] block">Address:</strong>
                  {HOTEL.address.full}
                </p>
                <p>
                  <strong className="text-[#0B2239] block">Google Maps Plus Code:</strong>
                  {HOTEL.address.plusCode} (Lat {HOTEL.geo.lat}, Lng {HOTEL.geo.lng})
                </p>
                <p>
                  <strong className="text-[#0B2239] block">Primary Phone / WhatsApp:</strong>
                  <a href={HOTEL.phoneHref} className="text-[#0F6D72] font-semibold hover:underline">
                    {HOTEL.phoneDisplay}
                  </a>
                </p>
                <p>
                  <strong className="text-[#0B2239] block">Front Parking:</strong>
                  Dedicated car &amp; bike parking right outside the gate
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2.5 pt-2">
                <a
                  href={HOTEL.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex h-11 items-center justify-center gap-1.5 rounded-xl bg-[#0B2239] px-3 text-xs font-semibold text-white hover:bg-[#0F6D72] active:scale-[0.98] transition"
                >
                  <IoLocationSharp className="h-3.5 w-3.5 text-[#C9973E] shrink-0" />
                  <span className="truncate">Google Maps</span>
                </a>
                <a
                  href={HOTEL.gmbUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex h-11 items-center justify-center gap-1.5 rounded-xl border border-[#E7E1D6] bg-[#FAF8F4] px-3 text-xs font-semibold text-[#0B2239] hover:border-[#0F6D72] active:scale-[0.98] transition"
                >
                  <span className="truncate">GMB Listing</span>
                  <IoOpenOutline className="h-3.5 w-3.5 shrink-0" />
                </a>
              </div>
            </div>

            <ClipRevealImage
              wipe="bottom"
              className="overflow-hidden rounded-2xl sm:rounded-3xl border border-[#E7E1D6] bg-white shadow-xs"
            >
              <iframe
                title="Shyam Beach Inn Google Maps Location"
                src={HOTEL.mapsEmbedUrl}
                width="100%"
                height="320"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full max-w-full border-0"
              />
            </ClipRevealImage>
          </Reveal>
        </div>
      </section>

      {/* HOW TO REACH */}
      <section className="bg-white border-y border-[#E7E1D6] py-10 sm:py-14 md:py-16 overflow-x-clip">
        <div className="mx-auto max-w-7xl px-3.5 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Transit & Landmarks · Puri"
            heading="How to Reach Shyam Beach Inn"
            subtitle="Easy auto-rickshaw and cab access from Puri Railway Station, Shree Jagannatha Temple, Swargadwar, and Bhubaneswar Airport."
          />
          <HorizontalCardDeck
            direction="right"
            stagger={0.08}
            className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4"
          >
            {LANDMARKS.slice(2).map((item) => (
              <InteractiveCard
                key={item.name}
                className="h-full rounded-2xl bg-[#FAF8F4] border border-[#E7E1D6] p-3.5 md:p-5 hover:border-[#0F6D72]/50 hover:shadow-md transition"
              >
                <p className="text-[11px] md:text-xs font-bold text-[#0F6D72]">
                  {item.distance}
                </p>
                <h3 className="mt-1 font-display text-base md:text-xl font-bold text-[#0B2239] leading-snug">
                  From {item.name}
                </h3>
                <p className="mt-1 text-[11px] md:text-xs font-semibold text-[#C9973E]">
                  {item.travelTime}
                </p>
                <p className="mt-1.5 md:mt-2 text-[11px] md:text-sm text-[#526273] leading-relaxed line-clamp-3 md:line-clamp-none">
                  {item.description}
                </p>
              </InteractiveCard>
            ))}
          </HorizontalCardDeck>
        </div>
      </section>

      <FaqAccordion
        items={CONTACT_FAQS}
        eyebrow="Arrival & Contact Help"
        heading="Travel & Reception FAQs"
        subtitle="Quick answers on our New Marine Drive address, arrival from Puri Railway Station or Bhubaneswar Airport, and front parking."
        ctaHref="/rooms"
        ctaLabel="Explore Available Rooms"
      />

      <CoastalCtaSection
        eyebrow="24/7 Front Desk · Shyam Beach Inn Puri"
        heading="Ready to Plan Your Stay Near Golden Beach?"
        description="Book directly with Shyam Beach Inn for spotless AC rooms, complimentary breakfast options, and dedicated front parking in Baliapanda, Puri."
        backgroundImage="/images/cta/contact-cta-boutique-suite.jpg"
        backgroundAlt="Welcoming boutique AC suite at Shyam Beach Inn Puri with warm table lamps and coastal teal and gold hospitality accents"
      />

      <RoomsMapSection />

      <RelatedPages currentPath="/contact" />
    </>
  );
}

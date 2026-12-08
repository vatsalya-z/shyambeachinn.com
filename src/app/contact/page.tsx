import type { Metadata } from "next";
import { IoLocationSharp, IoOpenOutline } from "react-icons/io5";
import { CONTACT_FAQS, HOTEL, LANDMARKS } from "@/data/hotel";
import {
  getBreadcrumbSchema,
  getFaqSchema,
  getWebPageSchema,
} from "@/lib/schema";
import { buildPageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { ContactHero } from "@/components/contact/ContactHero";
import {
  ClipRevealImage,
  EditorialHeadline,
  HorizontalCardDeck,
  InteractiveCard,
  Reveal,
} from "@/components/motion/MotionPrimitives";
import { ContactForm } from "@/components/contact/ContactForm";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { CtaBanner } from "@/components/sections/CtaBanner";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact, Phone & Google Map Directions",
  description:
    "Contact Shyam Beach Inn Puri on +91 82748 81279 (Call & WhatsApp). Address: C1, New Marine Drive Rd, near Sagar Vihar, Baliapanda Housing Board Colony, Sipasurubili, Odisha 752001 (Plus Code: QRQ2+6F).",
  path: "/contact",
  keywords: [
    "Shyam Beach Inn Puri contact number",
    "+91 82748 81279 Shyam Beach Inn",
    "direct hotel booking Puri WhatsApp",
    "C1 New Marine Drive Rd Baliapanda Puri",
    "QRQ2+6F Sipasurubili Odisha",
  ],
  ogImage: "/images/contact/shyam_beach_inn_contact_hero.jpg",
  ogImageAlt: "Golden sunrise over Puri Beach waves near Shyam Beach Inn",
});

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={getWebPageSchema({
          path: "/contact",
          type: "ContactPage",
          name: "Contact, Phone & Directions | Shyam Beach Inn Puri",
          description:
            "Direct phone +91 82748 81279, WhatsApp desk, Google Maps directions, and inquiry form for Shyam Beach Inn Puri.",
        })}
      />
      <JsonLd data={getFaqSchema(CONTACT_FAQS)} />
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ])}
      />

      {/* COMPACT EDITORIAL CONTACT HERO */}
      <ContactHero />

      {/* FORM + MAP + NAP */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <Reveal direction="left" className="lg:col-span-7">
            <ContactForm />
          </Reveal>

          <Reveal direction="right" className="lg:col-span-5 space-y-6">
            <div className="rounded-3xl bg-white border border-[#E7E1D6] p-6 shadow-xs space-y-4">
              <h2 className="font-display text-2xl font-bold text-[#0B2239]">
                Hotel Address &amp; Direct Desk
              </h2>
              <div className="space-y-3 text-sm text-[#526273]">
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
                  <a href={HOTEL.phoneHref} className="text-[#0F6D72] font-semibold">
                    {HOTEL.phoneDisplay}
                  </a>
                </p>
                <p>
                  <strong className="text-[#0B2239] block">Front Parking:</strong>
                  Dedicated car &amp; bike parking right outside the gate
                </p>
              </div>

              <div className="flex flex-wrap justify-center md:justify-start gap-2.5 pt-2">
                <a
                  href={HOTEL.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-[#0B2239] px-4 text-xs font-semibold text-white"
                >
                  <IoLocationSharp className="h-3.5 w-3.5 text-[#FF6B5B]" />
                  Open in Google Maps
                </a>
                <a
                  href={HOTEL.gmbUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-[#E7E1D6] bg-[#FAF8F4] px-4 text-xs font-semibold text-[#0B2239]"
                >
                  View GMB Listing
                  <IoOpenOutline className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            <ClipRevealImage
              wipe="bottom"
              className="overflow-hidden rounded-3xl border border-[#E7E1D6] bg-white shadow-xs"
            >
              <iframe
                title="Shyam Beach Inn Google Maps Location"
                src={HOTEL.mapsEmbedUrl}
                width="100%"
                height="320"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full border-0"
              />
            </ClipRevealImage>
          </Reveal>
        </div>
      </section>

      {/* HOW TO REACH */}
      <section className="bg-white border-y border-[#E7E1D6] py-12 overflow-x-clip">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <h2 className="font-display text-3xl font-bold text-[#0B2239] mb-6 text-center md:text-left">
              <EditorialHeadline
                segments={[{ text: "How to Reach Shyam Beach Inn" }]}
              />
            </h2>
          </Reveal>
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
      />

      <CtaBanner />
    </>
  );
}

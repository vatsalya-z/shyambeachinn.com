import type { Metadata } from "next";
import { FaWhatsapp } from "react-icons/fa";
import {
  IoCall,
  IoLocationSharp,
  IoOpenOutline,
  IoTime,
} from "react-icons/io5";
import { CONTACT_FAQS, HOTEL, LANDMARKS, getWhatsAppUrl } from "@/data/hotel";
import { CONTACT_HERO_SLIDES } from "@/data/heroSlides";
import {
  getBreadcrumbSchema,
  getFaqSchema,
  getHotelSchema,
} from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { PremiumHero } from "@/components/motion/PremiumHero";
import {
  ClipRevealImage,
  EditorialHeadline,
  HorizontalCardDeck,
  InteractiveCard,
  Reveal,
} from "@/components/motion/MotionPrimitives";
import { BookTriggerButton } from "@/components/sections/BookTriggerButton";
import { ContactForm } from "@/components/contact/ContactForm";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { CtaBanner } from "@/components/sections/CtaBanner";

export const metadata: Metadata = {
  title: "Contact, Phone & Directions | Shyam Beach Inn Puri",
  description:
    "Contact Shyam Beach Inn Puri on +91 82748 81279 (Call & WhatsApp). Address: C1, New Marine Drive Rd, near Sagar Vihar, Baliapanda Housing Board Colony, Sipasurubili, Odisha 752001 (Plus Code: QRQ2+6F).",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <JsonLd data={getHotelSchema()} />
      <JsonLd data={getFaqSchema(CONTACT_FAQS)} />
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ])}
      />

      {/* ART-DIRECTED RESPONSIVE GLASS-SHATTER HERO + 4 ACTION TILES */}
      <PremiumHero
        slides={CONTACT_HERO_SLIDES}
        eyebrow="24/7 Reception & Travel Desk"
        title={
          <>
            Contact & Directions to{" "}
            <span className="text-[#C9973E]">{HOTEL.name}</span>
          </>
        }
        description="Reach our polite front-office desk directly for instant room rates starting ₹2,037/night, free breakfast options, family rooms, or directions near Sagar Vihar."
        actions={
          <>
            <BookTriggerButton label="Quick Inquiry Sheet" />
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 sm:h-12 items-center gap-2 rounded-2xl bg-[#128C7E] px-4 sm:px-5 text-xs sm:text-sm font-semibold text-white hover:bg-[#0f7a6d] transition"
            >
              <FaWhatsapp className="h-4 w-4 text-white" />
              WhatsApp Desk
            </a>
            <a
              href={HOTEL.phoneHref}
              className="inline-flex h-10 sm:h-12 items-center gap-2 rounded-2xl bg-white/12 border border-white/25 px-4 sm:px-5 text-xs sm:text-sm font-semibold text-white hover:bg-white/20 transition"
            >
              <IoCall className="h-4 w-4 text-[#38BDF8]" />
              {HOTEL.phoneDisplay}
            </a>
          </>
        }
        bottomSlot={
          <HorizontalCardDeck
            direction="converge"
            stagger={0.07}
            className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 md:gap-3.5"
          >
            <a
              href={HOTEL.phoneHref}
              className="flex min-w-0 w-full overflow-hidden flex-col md:flex-row items-start md:items-center gap-2 md:gap-3.5 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 p-3 md:p-4 hover:bg-white/18 hover:-translate-y-0.5 active:scale-[0.98] transition"
            >
              <div className="flex h-9 w-9 md:h-11 md:w-11 shrink-0 items-center justify-center rounded-xl bg-sky-500/20 text-[#38BDF8]">
                <IoCall className="h-4 w-4 md:h-5 md:w-5" />
              </div>
              <div className="min-w-0 w-full">
                <p className="text-[10px] md:text-[11px] uppercase tracking-wider text-white/70 truncate">
                  Call Front Desk
                </p>
                <p className="text-xs sm:text-sm md:text-base font-bold text-white truncate">
                  {HOTEL.phoneDisplay}
                </p>
              </div>
            </a>

            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-w-0 w-full overflow-hidden flex-col md:flex-row items-start md:items-center gap-2 md:gap-3.5 rounded-2xl bg-[#128C7E] border border-white/15 p-3 md:p-4 hover:bg-[#0f7a6d] hover:-translate-y-0.5 active:scale-[0.98] transition"
            >
              <div className="flex h-9 w-9 md:h-11 md:w-11 shrink-0 items-center justify-center rounded-xl bg-[#25D366] text-white">
                <FaWhatsapp className="h-5 w-5 md:h-6 md:w-6" />
              </div>
              <div className="min-w-0 w-full">
                <p className="text-[10px] md:text-[11px] uppercase tracking-wider text-white/80 truncate">
                  WhatsApp Chat
                </p>
                <p className="text-xs sm:text-sm md:text-base font-bold text-white truncate">
                  {HOTEL.phoneDisplay}
                </p>
              </div>
            </a>

            <a
              href={HOTEL.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-w-0 w-full overflow-hidden flex-col md:flex-row items-start md:items-center gap-2 md:gap-3.5 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 p-3 md:p-4 hover:bg-white/18 hover:-translate-y-0.5 active:scale-[0.98] transition"
            >
              <div className="flex h-9 w-9 md:h-11 md:w-11 shrink-0 items-center justify-center rounded-xl bg-red-500/20 text-[#FF6B5B]">
                <IoLocationSharp className="h-4 w-4 md:h-5 md:w-5" />
              </div>
              <div className="min-w-0 w-full">
                <p className="text-[10px] md:text-[11px] uppercase tracking-wider text-white/70 truncate">
                  Google Maps
                </p>
                <p className="text-xs sm:text-sm md:text-base font-bold text-white truncate">
                  QRQ2+6F · Puri
                </p>
              </div>
            </a>

            <div className="flex min-w-0 w-full overflow-hidden flex-col md:flex-row items-start md:items-center gap-2 md:gap-3.5 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 p-3 md:p-4">
              <div className="flex h-9 w-9 md:h-11 md:w-11 shrink-0 items-center justify-center rounded-xl bg-amber-500/20 text-[#FBBF24]">
                <IoTime className="h-4 w-4 md:h-5 md:w-5" />
              </div>
              <div className="min-w-0 w-full">
                <p className="text-[10px] md:text-[11px] uppercase tracking-wider text-white/70 truncate">
                  Check-in / Check-out
                </p>
                <p className="text-xs md:text-sm font-bold text-white truncate">
                  {HOTEL.checkInTime} / {HOTEL.checkOutTime}
                </p>
              </div>
            </div>
          </HorizontalCardDeck>
        }
      />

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

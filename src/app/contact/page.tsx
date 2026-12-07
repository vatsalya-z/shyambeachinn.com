import type { Metadata } from "next";
import { Clock, ExternalLink, MapPin, MessageCircle, Phone } from "lucide-react";
import { CONTACT_FAQS, HOTEL, LANDMARKS, getWhatsAppUrl } from "@/data/hotel";
import {
  getBreadcrumbSchema,
  getFaqSchema,
  getHotelSchema,
} from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { PremiumHero } from "@/components/motion/PremiumHero";
import {
  InteractiveCard,
  Reveal,
  StaggerContainer,
  StaggerItem,
} from "@/components/motion/MotionPrimitives";
import { BookTriggerButton } from "@/components/sections/BookTriggerButton";
import { ContactForm } from "@/components/contact/ContactForm";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { CtaBanner } from "@/components/sections/CtaBanner";

export const metadata: Metadata = {
  title: "Contact, Phone & Directions | Hotel Dreamland Puri",
  description:
    "Contact Hotel Dreamland Puri on +91 83192 27897 (Call & WhatsApp). Address: Ballia Panda, New Marine Drive Rd, Puri, Odisha 752001 (Plus Code: QRQ3+F9). Direct booking inquiry form & Google Maps.",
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

      {/* ART-DIRECTED RESPONSIVE HERO + 4 ACTION TILES */}
      <PremiumHero
        desktopImage="/images/hero/contact-desktop.jpg"
        mobileImage="/images/hero/contact-mobile.jpg"
        imageAlt="Hotel Dreamland Puri Reception and Travel Desk with Lord Jagannath shrine"
        imageCaption="24/7 Reception & Travel Desk"
        imageSubcaption="Plus Code: QRQ3+F9 Puri, Odisha"
        eyebrow="24/7 Reception & Travel Desk"
        title={
          <>
            Contact & Directions to{" "}
            <span className="text-[#C9973E]">{HOTEL.name}</span>
          </>
        }
        description="Reach our front desk directly for instant room rates, early check-in requests, family bookings, or Bhubaneswar airport shuttle transfers."
        actions={
          <>
            <BookTriggerButton label="Quick Inquiry Sheet" />
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center gap-2 rounded-2xl bg-[#0F6D72] px-5 text-sm font-semibold text-white hover:bg-[#138086] transition"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp Desk
            </a>
            <a
              href={HOTEL.phoneHref}
              className="inline-flex h-12 items-center gap-2 rounded-2xl bg-white/12 border border-white/25 px-5 text-sm font-semibold text-white hover:bg-white/20 transition"
            >
              <Phone className="h-4 w-4 text-[#C9973E]" />
              {HOTEL.phoneDisplay}
            </a>
          </>
        }
        bottomSlot={
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            <a
              href={HOTEL.phoneHref}
              className="flex items-center gap-3.5 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 p-4 hover:bg-white/18 active:scale-[0.98] transition"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#C9973E] text-[#0B2239]">
                <Phone className="h-5 w-5" />
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-wider text-white/70">
                  Call Front Desk
                </p>
                <p className="text-base font-bold text-white">
                  {HOTEL.phoneDisplay}
                </p>
              </div>
            </a>

            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3.5 rounded-2xl bg-[#0F6D72] border border-white/15 p-4 hover:bg-[#138086] active:scale-[0.98] transition"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-[#0F6D72]">
                <MessageCircle className="h-5 w-5" />
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-wider text-white/80">
                  WhatsApp Chat
                </p>
                <p className="text-base font-bold text-white">
                  +91 83192 27897
                </p>
              </div>
            </a>

            <a
              href={HOTEL.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3.5 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 p-4 hover:bg-white/18 active:scale-[0.98] transition"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/15 text-[#C9973E]">
                <MapPin className="h-5 w-5" />
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-wider text-white/70">
                  Google Maps
                </p>
                <p className="text-base font-bold text-white">
                  {HOTEL.address.plusCode}
                </p>
              </div>
            </a>

            <div className="flex items-center gap-3.5 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 p-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/15 text-[#C9973E]">
                <Clock className="h-5 w-5" />
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-wider text-white/70">
                  Check-in / Check-out
                </p>
                <p className="text-sm font-bold text-white">
                  {HOTEL.checkInTime} / {HOTEL.checkOutTime}
                </p>
              </div>
            </div>
          </div>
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
                Hotel Address & Landlines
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
                  <strong className="text-[#0B2239] block">Reception Landlines:</strong>
                  {HOTEL.landlines.join(" / ")}
                </p>
              </div>

              <div className="flex flex-wrap gap-2.5 pt-2">
                <a
                  href={HOTEL.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-[#0B2239] px-4 text-xs font-semibold text-white"
                >
                  <MapPin className="h-3.5 w-3.5 text-[#C9973E]" />
                  Open in Google Maps
                </a>
                <a
                  href={HOTEL.gmbUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-[#E7E1D6] bg-[#FAF8F4] px-4 text-xs font-semibold text-[#0B2239]"
                >
                  View GMB Listing
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            <div className="overflow-hidden rounded-3xl border border-[#E7E1D6] bg-white shadow-xs">
              <iframe
                title="Hotel Dreamland Puri Google Maps Location"
                src={HOTEL.mapsEmbedUrl}
                width="100%"
                height="320"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full border-0"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* HOW TO REACH */}
      <section className="bg-white border-y border-[#E7E1D6] py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <h2 className="font-display text-3xl font-bold text-[#0B2239] mb-6">
              How to Reach Hotel Dreamland Puri
            </h2>
          </Reveal>
          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {LANDMARKS.slice(2).map((item) => (
              <StaggerItem key={item.name}>
                <InteractiveCard className="h-full rounded-2xl bg-[#FAF8F4] border border-[#E7E1D6] p-5">
                  <p className="text-xs font-bold text-[#0F6D72]">{item.distance}</p>
                  <h3 className="mt-1 font-display text-xl font-bold text-[#0B2239]">
                    From {item.name}
                  </h3>
                  <p className="mt-1 text-xs font-semibold text-[#C9973E]">
                    {item.travelTime}
                  </p>
                  <p className="mt-2 text-sm text-[#526273]">{item.description}</p>
                </InteractiveCard>
              </StaggerItem>
            ))}
          </StaggerContainer>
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

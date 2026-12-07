import type { Metadata } from "next";
import { MessageCircle, Phone } from "lucide-react";
import { HOTEL, ROOMS, ROOM_FAQS, getWhatsAppUrl } from "@/data/hotel";
import {
  getBreadcrumbSchema,
  getFaqSchema,
  getRoomsItemListSchema,
} from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { PremiumHero } from "@/components/motion/PremiumHero";
import { Reveal } from "@/components/motion/MotionPrimitives";
import { BookTriggerButton } from "@/components/sections/BookTriggerButton";
import { RoomsClient } from "@/components/rooms/RoomsClient";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { CtaBanner } from "@/components/sections/CtaBanner";

export const metadata: Metadata = {
  title: "Rooms & Sea-View Suites | Hotel Dreamland Puri",
  description:
    "Explore Deluxe Sea View Balcony Rooms (4th & 5th floor), Renovated Deluxe Double Rooms, Coastal Suites, Family 4-Bed AC Rooms, and Classic Standard stays at Hotel Dreamland Puri.",
  alternates: { canonical: "/rooms" },
};

export default function RoomsPage() {
  return (
    <>
      <JsonLd data={getRoomsItemListSchema(ROOMS)} />
      <JsonLd data={getFaqSchema(ROOM_FAQS)} />
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Rooms", path: "/rooms" },
        ])}
      />

      {/* ART-DIRECTED RESPONSIVE HERO */}
      <PremiumHero
        desktopImage="/images/hero/rooms-desktop.jpg"
        mobileImage="/images/hero/rooms-mobile.jpg"
        imageAlt="Renovated Deluxe Double Room with tufted headboard and split AC at Hotel Dreamland Puri"
        imageCaption="Newly Renovated Wing"
        imageSubcaption="4th & 5th Floor Sea-View Balconies Available"
        eyebrow="Accommodations · 9:00 AM Check-in"
        title={
          <>
            Rooms & <span className="text-[#C9973E]">Sea-View Suites</span> in Puri
          </>
        }
        description="From newly renovated 4th & 5th floor sea-facing rooms overlooking Golden Beach to spacious family 4-bed accommodations — call or WhatsApp directly for the best seasonal room rates."
        actions={
          <>
            <BookTriggerButton label="Request Best Direct Rate" />
            <a
              href={getWhatsAppUrl("Hello Hotel Dreamland Puri, please share current room tariffs and sea-view room availability.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center gap-2 rounded-2xl bg-[#0F6D72] px-5 text-sm font-semibold text-white hover:bg-[#138086] transition"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp Tariff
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
        stats={[
          { label: "Room Types", value: "5 Categories" },
          { label: "Starting From", value: "₹2,999 / Night" },
          { label: "Check-out", value: "7:00 AM" },
        ]}
      />

      {/* FILTERABLE ROOMS GRID */}
      <RoomsClient />

      {/* COMPARISON TABLE FOR AEO & GUEST CLARITY */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        <Reveal className="rounded-3xl bg-white border border-[#E7E1D6] p-6 sm:p-8 shadow-2xs">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#0F6D72]">
            Quick Comparison
          </p>
          <h2 className="mt-1 font-display text-3xl font-bold text-[#0B2239] mb-5">
            Compare Room Categories
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-[#FAF8F4] text-xs uppercase tracking-wider text-[#526273]">
                <tr>
                  <th className="px-4 py-3">Room Category</th>
                  <th className="px-4 py-3">Floor / Wing</th>
                  <th className="px-4 py-3">View</th>
                  <th className="px-4 py-3">Capacity</th>
                  <th className="px-4 py-3">Starting Rate</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E7E1D6]">
                {ROOMS.map((r) => (
                  <tr key={r.slug}>
                    <td className="px-4 py-3.5 font-semibold text-[#0B2239]">
                      {r.name}
                    </td>
                    <td className="px-4 py-3.5 text-[#526273]">{r.floorInfo}</td>
                    <td className="px-4 py-3.5 text-[#526273]">{r.viewType}</td>
                    <td className="px-4 py-3.5 text-[#526273]">{r.occupancy}</td>
                    <td className="px-4 py-3.5 font-bold text-[#0F6D72]">
                      ₹{r.startingTariff.toLocaleString("en-IN")}+
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>
      </section>

      <FaqAccordion
        items={ROOM_FAQS}
        eyebrow="Room Policies & Tips"
        heading="Questions About Rooms & Booking"
      />

      <CtaBanner
        heading="Want a 4th or 5th Floor Sea-View Balcony Room?"
        subtext="Our elevated sea-view rooms book out quickly on weekends and holidays. Message reception on WhatsApp or submit an inquiry to lock your preferred floor."
      />
    </>
  );
}

import type { Metadata } from "next";
import { FaWhatsapp } from "react-icons/fa";
import { IoCall } from "react-icons/io5";
import { HOTEL, ROOMS, ROOM_FAQS, getWhatsAppUrl } from "@/data/hotel";
import { ROOMS_HERO_SLIDES } from "@/data/heroSlides";
import {
  getBreadcrumbSchema,
  getFaqSchema,
  getRoomsItemListSchema,
} from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { PremiumHero } from "@/components/motion/PremiumHero";
import {
  CenterFocusBand,
  EditorialHeadline,
} from "@/components/motion/MotionPrimitives";
import { BookTriggerButton } from "@/components/sections/BookTriggerButton";
import { RoomsClient } from "@/components/rooms/RoomsClient";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { CtaBanner } from "@/components/sections/CtaBanner";

export const metadata: Metadata = {
  title: "Rooms & Family Suites | Shyam Beach Inn Puri",
  description:
    "Explore newly constructed Deluxe King Rooms (from ₹2,037/night), Executive Balcony Deluxe Rooms, Side Sea-View AC Rooms, Triple Family Rooms, and 4-Bed Family Suites at Shyam Beach Inn Puri.",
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

      {/* ART-DIRECTED RESPONSIVE GLASS-SHATTER HERO */}
      <PremiumHero
        slides={ROOMS_HERO_SLIDES}
        eyebrow="Newly Built AC Rooms · 4.9★ Rated"
        title={
          <>
            Rooms &amp; <span className="text-[#C9973E]">Family Suites</span> at Shyam Beach Inn
          </>
        }
        description="Spotless designer marble-accent rooms with split AC, flat-screen TVs, electric kettles, glass balconies, and 3/4-bed family options — call or WhatsApp directly for today's best rate."
        actions={
          <>
            <BookTriggerButton label="Request Best Direct Rate" />
            <a
              href={getWhatsAppUrl("Hello Shyam Beach Inn Puri, please share current room tariffs and availability.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 sm:h-12 items-center gap-2 rounded-2xl bg-[#128C7E] px-4 sm:px-5 text-xs sm:text-sm font-semibold text-white hover:bg-[#0f7a6d] transition"
            >
              <FaWhatsapp className="h-4 w-4 text-white" />
              WhatsApp Tariff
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
        stats={[
          { label: "Room Types", value: "5 Categories" },
          { label: "Starting From", value: "₹2,037 / Night" },
          { label: "Breakfast", value: "Free Plans" },
        ]}
      />

      {/* FILTERABLE ROOMS GRID */}
      <RoomsClient />

      {/* COMPARISON TABLE FOR AEO & GUEST CLARITY */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        <CenterFocusBand className="rounded-3xl bg-white border border-[#E7E1D6] p-6 sm:p-8 shadow-2xs">
          <div className="text-center md:text-left">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#0F6D72]">
              Quick Comparison
            </p>
            <h2 className="mt-1 font-display text-3xl font-bold text-[#0B2239] mb-5">
              <EditorialHeadline segments={[{ text: "Compare Room Categories" }]} />
            </h2>
          </div>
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
        </CenterFocusBand>
      </section>

      <FaqAccordion
        items={ROOM_FAQS}
        eyebrow="Room Policies & Tips"
        heading="Questions About Rooms & Booking"
      />

      <CtaBanner
        heading="Need a Balcony Room or 4-Bed Family Suite in Puri?"
        subtext="Our newly built Deluxe, Balcony, and Family AC rooms fill quickly on weekends and holidays. Message Shyam Beach Inn on WhatsApp or call directly to confirm availability."
      />
    </>
  );
}

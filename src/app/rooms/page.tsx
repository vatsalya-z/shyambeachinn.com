import type { Metadata } from "next";
import { ROOMS, ROOM_FAQS } from "@/data/hotel";
import {
  getBreadcrumbSchema,
  getFaqSchema,
  getRoomsItemListSchema,
  getWebPageSchema,
} from "@/lib/schema";
import { buildPageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { RoomsHero } from "@/components/rooms/RoomsHero";
import {
  CenterFocusBand,
  EditorialHeadline,
} from "@/components/motion/MotionPrimitives";
import { RoomsClient } from "@/components/rooms/RoomsClient";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { CtaBanner } from "@/components/sections/CtaBanner";

export const metadata: Metadata = buildPageMetadata({
  title: "Rooms & Family Suites Near Golden Beach",
  description:
    "Explore newly constructed Deluxe King Rooms (from ₹2,037/night), Executive Balcony Deluxe Rooms, Side Sea-View AC Rooms, Triple Family Rooms, and 4-Bed Family Suites at Shyam Beach Inn Puri.",
  path: "/rooms",
  keywords: [
    "family suites in Puri",
    "Deluxe King room near Golden Beach Puri",
    "4 bed family room Puri",
    "Triple AC room near Jagannath Temple",
    "sea view balcony room Puri",
    "Shyam Beach Inn room tariff",
  ],
  ogImage: "/images/rooms/shyam_beach_inn_rooms_hero.jpg",
  ogImageAlt: "Deluxe sea-view room and balcony overlooking Puri Beach at Shyam Beach Inn",
});

export default function RoomsPage() {
  return (
    <>
      <JsonLd
        data={getWebPageSchema({
          path: "/rooms",
          type: "CollectionPage",
          name: "Rooms & Family Suites | Shyam Beach Inn Puri",
          description:
            "Compare newly built Deluxe King, Executive Balcony, Side Sea-View, Triple Family, and 4-Bed Family Suites at Shyam Beach Inn Puri.",
        })}
      />
      <JsonLd data={getRoomsItemListSchema(ROOMS)} />
      <JsonLd data={getFaqSchema(ROOM_FAQS)} />
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Rooms", path: "/rooms" },
        ])}
      />

      {/* COMPACT EDITORIAL ROOMS HERO */}
      <RoomsHero />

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

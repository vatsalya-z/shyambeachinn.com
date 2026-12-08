import type { Metadata } from "next";
import { HOTEL, ROOMS, ROOM_FAQS } from "@/data/hotel";
import { KEYWORD_MAP } from "@/data/seo/keywordMap";
import {
  getBreadcrumbSchema,
  getFaqSchema,
  getRoomsItemListSchema,
  getWebPageSchema,
} from "@/lib/schema";
import { buildPageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { RelatedPages } from "@/components/seo/RelatedPages";
import { RoomsHero } from "@/components/rooms/RoomsHero";
import { CenterFocusBand } from "@/components/motion/MotionPrimitives";
import { RoomsClient } from "@/components/rooms/RoomsClient";
import { RoomsMapSection } from "@/components/rooms/RoomsMapSection";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { CoastalCtaSection } from "@/components/home/CoastalCtaSection";
import { SectionHeader } from "@/components/sections/SectionHeader";

const roomsSeo = KEYWORD_MAP["/rooms"];

export const metadata: Metadata = {
  title: roomsSeo.seoTitle,
  description: roomsSeo.metaDescription,
  keywords: [roomsSeo.primaryKeyword, ...roomsSeo.secondaryKeywords],
  alternates: { canonical: "/rooms" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: `${HOTEL.domain}/rooms`,
    siteName: HOTEL.name,
    title: `${roomsSeo.seoTitle} | ${HOTEL.name} Puri`,
    description: roomsSeo.metaDescription,
    images: [
      {
        url: "/images/rooms/family-twin-double.jpg",
        width: 1600,
        height: 900,
        alt: "Newly built AC Rooms and 4-Bed Family Suites at Shyam Beach Inn Puri",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${roomsSeo.seoTitle} | ${HOTEL.name} Puri`,
    description: roomsSeo.metaDescription,
    images: ["/images/rooms/family-twin-double.jpg"],
  },
};

export default function RoomsPage() {
  return (
    <>
      <JsonLd
        data={getWebPageSchema({
          path: "/rooms",
          title: `${roomsSeo.seoTitle} | ${HOTEL.name} Puri`,
          description: roomsSeo.metaDescription,
          type: "CollectionPage",
        })}
      />
      <JsonLd data={getRoomsItemListSchema(ROOMS)} />
      <JsonLd data={getFaqSchema(ROOM_FAQS)} />
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Rooms & Suites", path: "/rooms" },
        ])}
      />

      {/* COMPACT EDITORIAL ROOMS HERO */}
      <RoomsHero />

      <Breadcrumbs items={[{ label: "Rooms & Suites" }]} />

      {/* COMPACT FILTERABLE ROOMS GRID */}
      <RoomsClient />

      {/* COMPARISON TABLE FOR AEO & GUEST CLARITY */}
      <section className="bg-white border-y border-[#E7E1D6] py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-3.5 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Quick Room Comparison"
            heading="Compare Room Categories"
            subtitle="Review floor wings, beach views, guest capacity, and starting nightly tariffs across all five room categories."
          />
          <CenterFocusBand className="rounded-2xl sm:rounded-3xl bg-[#FAF8F4] border border-[#E7E1D6] p-4 sm:p-6 md:p-8 shadow-2xs">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead className="bg-white text-[11px] sm:text-xs uppercase tracking-wider text-[#526273] border-b border-[#E7E1D6]">
                  <tr>
                    <th className="px-4 py-3.5">Room Category</th>
                    <th className="px-4 py-3.5">Floor / Wing</th>
                    <th className="px-4 py-3.5">View</th>
                    <th className="px-4 py-3.5">Capacity</th>
                    <th className="px-4 py-3.5">Starting Rate</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E7E1D6]">
                  {ROOMS.map((r) => (
                    <tr key={r.slug} className="hover:bg-white/70 transition-colors">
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
        </div>
      </section>

      {/* ROOMS FAQ ACCORDION */}
      <FaqAccordion
        items={ROOM_FAQS}
        eyebrow="Room Policies & Tips"
        heading="Questions About Rooms & Booking"
        subtitle="Everything you need to know about our AC rooms, glass balconies, 3/4-bed family suites, breakfast plans, and check-in timings."
        ctaHref="/contact"
        ctaLabel="Need Assistance? Contact Us"
      />

      {/* FULL-WIDTH COASTAL CTA SECTION (HOME PAGE REFERENCE) */}
      <CoastalCtaSection
        eyebrow="Direct Room Reservations · Puri, Odisha"
        heading="Need a Balcony Room or 4-Bed Family Suite in Puri?"
        description="Book directly with Shyam Beach Inn for spotless AC rooms, complimentary breakfast options, and dedicated front parking steps from Golden Beach."
        backgroundImage="/images/cta/rooms-cta-family-suite.jpg"
        backgroundAlt="Spacious 4-Bed Family AC Suite at Shyam Beach Inn Puri with crisp white linens, coastal teal runners, and warm evening lighting"
      />

      {/* GOOGLE MAP SECTION ONLY (NO CONTACT FORM) */}
      <RoomsMapSection />

      <RelatedPages currentPath="/rooms" />
    </>
  );
}

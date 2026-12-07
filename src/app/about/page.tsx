import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { FaCheck, FaStar, FaWhatsapp } from "react-icons/fa";
import { IoCall, IoLocationSharp, IoRestaurant } from "react-icons/io5";
import {
  AMENITIES,
  HOTEL,
  LANDMARKS,
  getWhatsAppUrl,
} from "@/data/hotel";
import { ABOUT_HERO_SLIDES } from "@/data/heroSlides";
import { getBreadcrumbSchema, getHotelSchema } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { PremiumHero } from "@/components/motion/PremiumHero";
import {
  CenterFocusBand,
  ClipRevealImage,
  EditorialHeadline,
  HorizontalCardDeck,
  ParallaxFrame,
  Reveal,
} from "@/components/motion/MotionPrimitives";
import { BookTriggerButton } from "@/components/sections/BookTriggerButton";
import { CtaBanner } from "@/components/sections/CtaBanner";

export const metadata: Metadata = {
  title: "About Hotel Dreamland Puri | Heritage Seafront Hotel & Amenities",
  description:
    "Discover the story, hospitality, sea-view banquet hall, Bay View Multicuisine Restaurant, transparent amenities, and Golden Beach location of Hotel Dreamland Puri.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <JsonLd data={getHotelSchema()} />
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ])}
      />

      {/* ART-DIRECTED RESPONSIVE GLASS-SHATTER HERO */}
      <PremiumHero
        slides={ABOUT_HERO_SLIDES}
        eyebrow="Our Story · Golden Beach, Puri"
        title={
          <>
            Colonial Coastal Charm Across From the{" "}
            <span className="text-[#C9973E]">Bay of Bengal</span>
          </>
        }
        description={HOTEL.editorialDescription}
        actions={
          <>
            <BookTriggerButton label="Reserve Your Stay" />
            <Link
              href="/rooms"
              className="inline-flex h-12 items-center justify-center rounded-2xl bg-white/12 border border-white/25 px-5 text-sm font-semibold text-white hover:bg-white/20 transition"
            >
              Explore Rooms
            </Link>
            <a
              href={HOTEL.phoneHref}
              className="inline-flex h-12 items-center gap-2 rounded-2xl bg-[#0284C7] px-5 text-sm font-semibold text-white hover:bg-[#0369A1] transition"
            >
              <IoCall className="h-4 w-4" />
              {HOTEL.phoneDisplay}
            </a>
          </>
        }
        stats={[
          { label: "Google Reviews", value: "3.9 ★ (1,285)" },
          { label: "Golden Beach", value: "0 m Across" },
          { label: "Temple Distance", value: "3 km (10 min)" },
        ]}
      />

      {/* HERITAGE & HOSPITALITY */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 md:py-16 overflow-x-clip">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <Reveal direction="left" className="lg:col-span-6 space-y-4 text-center lg:text-left">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#0F6D72]">
              Warm Puri Hospitality
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0B2239]">
              <EditorialHeadline
                segments={[
                  { text: "A Peaceful Stretch of Beach, Minutes From Sacred Heritage" },
                ]}
              />
            </h2>
            <p className="text-sm sm:text-base text-[#526273] leading-relaxed">
              Situated in Ballia Panda along New Marine Drive Road beside Hotel Sonar Bangla and near the Puri Lighthouse, Hotel Dreamland Puri offers guests a calmer, clutter-free beach experience right outside our gates while keeping Swargadwar (5–7 min) and Shree Jagannath Temple (3 km) easily accessible.
            </p>
            <p className="text-sm sm:text-base text-[#526273] leading-relaxed">
              Inside, our reception desk greets pilgrims under the blessings of Lord Jagannath, Balabhadra, and Subhadra — helping families with travel arrangements, early morning train arrivals, and local sightseeing.
            </p>
            <div className="hidden lg:flex flex-wrap gap-3 pt-2">
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center gap-2 rounded-2xl bg-[#128C7E] px-5 text-sm font-semibold text-white hover:bg-[#0f7a6d] hover:-translate-y-0.5 transition"
              >
                <FaWhatsapp className="h-4 w-4 text-white" />
                Message Front Desk
              </a>
              <a
                href={HOTEL.gmbUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center gap-2 rounded-2xl border border-[#E7E1D6] bg-white px-5 text-sm font-semibold text-[#0B2239] hover:border-[#0F6D72] hover:-translate-y-0.5 transition"
              >
                <FaStar className="h-4 w-4 text-[#FBBC05]" />
                Read 1,285 Google Reviews
              </a>
            </div>
          </Reveal>

          <div className="lg:col-span-6 grid grid-cols-2 gap-3 sm:gap-4">
            <ClipRevealImage
              wipe="left"
              className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-[#E7E1D6] group"
            >
              <Image
                src="/images/amenities/reception-desk.jpg"
                alt="Hotel Dreamland Puri Reception and Travel Desk"
                fill
                sizes="(max-width: 1024px) 46vw, 24vw"
                className="object-cover transition duration-700 group-hover:scale-105"
              />
            </ClipRevealImage>
            <ClipRevealImage
              wipe="right"
              delay={0.08}
              className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-[#E7E1D6] group"
            >
              <Image
                src="/images/exterior/ornate-entrance.jpg"
                alt="Hotel Dreamland Puri entrance"
                fill
                sizes="(max-width: 1024px) 46vw, 24vw"
                className="object-cover transition duration-700 group-hover:scale-105"
              />
            </ClipRevealImage>
            <ClipRevealImage
              wipe="bottom"
              delay={0.14}
              className="col-span-2 relative aspect-[16/9] overflow-hidden rounded-2xl border border-[#E7E1D6] group"
            >
              <ParallaxFrame speed={5} className="h-full w-full">
                <Image
                  src="/images/exterior/restaurant-patio.jpg"
                  alt="Bay View Multicuisine Restaurant entrance and facade terrace at Hotel Dreamland Puri"
                  fill
                  sizes="(max-width: 1024px) 94vw, 48vw"
                  className="object-cover transition duration-700 group-hover:scale-105"
                />
              </ParallaxFrame>
            </ClipRevealImage>
          </div>
        </div>

        {/* Mobile Centered Buttons Below Heritage Section */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3 lg:hidden">
          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-2xl bg-[#128C7E] px-5 text-sm font-semibold text-white transition"
          >
            <FaWhatsapp className="h-4 w-4 text-white" />
            Message Front Desk
          </a>
          <a
            href={HOTEL.gmbUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-2xl border border-[#E7E1D6] bg-white px-5 text-sm font-semibold text-[#0B2239] transition"
          >
            <FaStar className="h-4 w-4 text-[#FBBC05]" />
            Read 1,285 Google Reviews
          </a>
        </div>
      </section>

      {/* STRUCTURED FACT SHEET & AMENITIES (AEO / GEO GOLD) */}
      <section className="bg-white border-y border-[#E7E1D6] py-12 md:py-16 overflow-x-clip">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl mb-8 text-center lg:text-left mx-auto lg:mx-0">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#0F6D72]">
              Official Property Fact Sheet
            </p>
            <h2 className="mt-1 font-display text-3xl sm:text-4xl font-bold text-[#0B2239]">
              <EditorialHeadline
                segments={[{ text: "Amenities, Policies & Verified Details" }]}
              />
            </h2>
            <p className="mt-2 text-sm text-[#526273]">
              Everything we offer — and everything we clearly disclose so your Puri trip has zero surprises.
            </p>
          </Reveal>

          <HorizontalCardDeck
            direction="converge"
            stagger={0.12}
            className="grid grid-cols-1 lg:grid-cols-2 gap-8"
          >
            <div className="rounded-3xl bg-[#FAF8F4] border border-[#E7E1D6] p-6">
              <h3 className="font-display text-2xl font-bold text-[#0B2239] mb-4 flex items-center gap-2">
                <IoRestaurant className="h-5 w-5 text-[#EA580C]" />
                Available Facilities
              </h3>
              <ul className="space-y-2.5 text-sm text-[#12202E]">
                {AMENITIES.includedList.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <FaCheck className="h-3.5 w-3.5 text-[#16A34A] shrink-0 mt-1" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl bg-[#FAF8F4] border border-[#E7E1D6] p-6">
              <h3 className="font-display text-2xl font-bold text-[#0B2239] mb-4 flex items-center gap-2">
                <IoLocationSharp className="h-5 w-5 text-[#EA4335]" />
                Key Policies & Honest Disclosures
              </h3>
              <dl className="divide-y divide-[#E7E1D6] text-sm">
                {AMENITIES.transparentPolicies.map((row) => (
                  <div key={row.label} className="py-3 flex flex-col sm:flex-row sm:justify-between gap-1">
                    <dt className="font-semibold text-[#0B2239]">{row.label}</dt>
                    <dd className="text-[#526273] sm:text-right">{row.value}</dd>
                  </div>
                ))}
                <div className="py-3 flex flex-col sm:flex-row sm:justify-between gap-1">
                  <dt className="font-semibold text-[#0B2239]">Address & Plus Code</dt>
                  <dd className="text-[#526273] sm:text-right">
                    {HOTEL.address.full} ({HOTEL.address.plusCode})
                  </dd>
                </div>
              </dl>
            </div>
          </HorizontalCardDeck>
        </div>
      </section>

      {/* LANDMARKS TABLE */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <CenterFocusBand>
          <h2 className="font-display text-3xl font-bold text-[#0B2239] mb-6 text-center md:text-left">
            Distances From Hotel Dreamland Puri
          </h2>
          <div className="overflow-x-auto rounded-2xl border border-[#E7E1D6] bg-white">
            <table className="w-full text-left text-sm">
              <thead className="bg-[#FAF8F4] text-xs uppercase tracking-wider text-[#526273]">
                <tr>
                  <th className="px-5 py-3.5">Destination</th>
                  <th className="px-5 py-3.5">Distance</th>
                  <th className="px-5 py-3.5">Approx. Travel Time</th>
                  <th className="px-5 py-3.5">Notes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E7E1D6]">
                {LANDMARKS.map((lm) => (
                  <tr key={lm.name}>
                    <td className="px-5 py-3.5 font-semibold text-[#0B2239]">{lm.name}</td>
                    <td className="px-5 py-3.5 text-[#0F6D72] font-semibold">{lm.distance}</td>
                    <td className="px-5 py-3.5 text-[#526273]">{lm.travelTime}</td>
                    <td className="px-5 py-3.5 text-[#526273]">{lm.description}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CenterFocusBand>
      </section>

      <CtaBanner />
    </>
  );
}

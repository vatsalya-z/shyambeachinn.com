import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  FaCar,
  FaCheckCircle,
  FaConciergeBell,
  FaCrown,
  FaSnowflake,
  FaStar,
  FaUmbrellaBeach,
} from "react-icons/fa";
import { IoLocationSharp, IoOpenOutline, IoRestaurant } from "react-icons/io5";
import {
  AMENITIES,
  DINING_HIGHLIGHTS,
  HOME_FAQS,
  HOTEL,
  LANDMARKS,
  REVIEWS,
} from "@/data/hotel";
import { getBreadcrumbSchema, getFaqSchema, getWebPageSchema } from "@/lib/schema";
import { buildPageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { HomeHero } from "@/components/home/HomeHero";
import { BentoHighlights } from "@/components/home/BentoHighlights";
import { SignatureRoomsShowcase } from "@/components/home/SignatureRoomsShowcase";
import {
  AnimatedProgressBar,
  CenterFocusBand,
  ClipRevealImage,
  EditorialHeadline,
  HorizontalCardDeck,
  InteractiveCard,
  ParallaxFrame,
  Reveal,
} from "@/components/motion/MotionPrimitives";
import { BookTriggerButton } from "@/components/sections/BookTriggerButton";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { CtaBanner } from "@/components/sections/CtaBanner";

export const metadata: Metadata = buildPageMetadata({
  title: "Shyam Beach Inn | 4.9★ Boutique Hotel Near Golden Beach, Puri",
  description:
    "Stay at newly constructed Shyam Beach Inn, C1, New Marine Drive Rd, near Sagar Vihar, Baliapanda, Puri. Rated 4.9★ (66 reviews). Spotless AC rooms from ₹2,037/night, sea-view dining & front parking. Call +91 82748 81279.",
  path: "/",
  keywords: [
    "Shyam Beach Inn Puri",
    "hotel near Golden Beach Puri",
    "New Marine Drive Road Puri hotel",
    "Baliapanda hotel Puri",
    "4.9 star boutique hotel Puri",
    "hotel near Sagar Vihar Puri",
  ],
  ogImage: "/images/hero/home-hero-beachside.jpg",
  ogImageAlt: "Shyam Beach Inn illuminated facade overlooking Golden Beach, Puri",
});

function AmenityIcon({ name }: { name: string }) {
  switch (name) {
    case "waves":
      return (
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-sky-50 text-[#0284C7]">
          <FaUmbrellaBeach className="h-4 w-4" />
        </span>
      );
    case "utensils":
      return (
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-[#EA580C]">
          <IoRestaurant className="h-4 w-4" />
        </span>
      );
    case "wind":
      return (
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-cyan-50 text-[#0891B2]">
          <FaSnowflake className="h-4 w-4" />
        </span>
      );
    case "sparkles":
      return (
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-[#D97706]">
          <FaCrown className="h-4 w-4" />
        </span>
      );
    case "car":
      return (
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-[#4F46E5]">
          <FaCar className="h-4 w-4" />
        </span>
      );
    default:
      return (
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-[#0F6D72]">
          <FaConciergeBell className="h-4 w-4" />
        </span>
      );
  }
}

export default function HomePage() {
  return (
    <>
      <JsonLd
        data={getWebPageSchema({
          path: "/",
          name: "Shyam Beach Inn | 4.9★ Boutique Hotel Near Golden Beach, Puri",
          description:
            "Stay at newly constructed Shyam Beach Inn, C1, New Marine Drive Rd, near Sagar Vihar, Baliapanda, Puri. Spotless AC rooms from ₹2,037/night, sea-view dining & front parking.",
        })}
      />
      <JsonLd data={getFaqSchema(HOME_FAQS)} />
      <JsonLd data={getBreadcrumbSchema([{ name: "Home", path: "/" }])} />

      {/* 1. FLAGSHIP INTERACTIVE WEBGL POND-RIPPLE HERO */}
      <HomeHero />

      {/* 2. LUXURY BENTO HIGHLIGHTS & ANIMATED STATS */}
      <BentoHighlights />

      {/* 3. INTERACTIVE SIGNATURE ROOMS SHOWCASE */}
      <SignatureRoomsShowcase />

      {/* 4. DARK EDITORIAL DINING & RELAXATION BAND — SEA-VIEW DINING LOUNGE */}
      <section className="relative overflow-hidden bg-[#071829] text-white py-14 md:py-20 my-6">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/4 h-72 w-72 rounded-full bg-[#0F6D72]/25 blur-[110px] animate-aura"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 right-1/4 h-72 w-72 rounded-full bg-[#C9973E]/20 blur-[110px] animate-aura"
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <Reveal direction="left" className="lg:col-span-5 space-y-5 text-center lg:text-left">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C9973E]">
                Dining &amp; Coastal Relaxation
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold leading-tight">
                <EditorialHeadline
                  segments={[{ text: HOTEL.restaurantName }]}
                />
              </h2>
              <p className="text-sm sm:text-base text-white/80 leading-relaxed">
                Praised across our 4.9★ Google reviews for hygienic, tasty meals, breakfast buffet options, and a bright dining lounge with side views of Golden Beach — plus complimentary in-room tea/coffee kettle stations and glass balconies.
              </p>

              <div className="flex flex-wrap justify-center lg:justify-start gap-2 pt-1">
                {[
                  "Side Sea-View Dining",
                  "Free Breakfast Plans",
                  "In-Room Kettle & Tea",
                  "Glass Balconies",
                  "Attentive Room Service",
                ].map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-white/10 border border-white/15 px-3.5 py-1 text-xs font-medium text-white/90"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="hidden lg:flex flex-wrap gap-3 pt-2">
                <BookTriggerButton label="Inquire Stay + Dining" />
                <Link
                  href="/gallery"
                  className="inline-flex h-12 items-center gap-2 rounded-2xl bg-white/10 border border-white/20 px-5 text-sm font-semibold text-white hover:bg-white/20 hover:-translate-y-0.5 transition"
                >
                  Explore Dining Photos
                </Link>
              </div>
            </Reveal>

            <HorizontalCardDeck
              direction="alternate"
              stagger={0.09}
              className="lg:col-span-7 grid grid-cols-2 gap-3.5 sm:gap-4"
            >
              {DINING_HIGHLIGHTS.map((dish) => (
                <InteractiveCard
                  key={dish.title}
                  className="group overflow-hidden rounded-2xl bg-white/8 backdrop-blur-md border border-white/12 hover:border-[#C9973E]/60 hover:shadow-xl transition"
                >
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image
                      src={dish.image}
                      alt={dish.title}
                      fill
                      sizes="(max-width: 768px) 46vw, 28vw"
                      className="object-cover transition duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-3.5 sm:p-4 transition-transform duration-300 group-hover:-translate-y-0.5">
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-[#5EEAD4]">
                      {dish.subtitle}
                    </p>
                    <h3 className="mt-0.5 font-display text-lg sm:text-xl font-bold text-white">
                      {dish.title}
                    </h3>
                  </div>
                </InteractiveCard>
              ))}
            </HorizontalCardDeck>
          </div>

          {/* Mobile Centered Buttons Below Culinary Grid */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3 lg:hidden">
            <BookTriggerButton label="Inquire Stay + Dining" />
            <Link
              href="/gallery"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-2xl bg-white/10 border border-white/20 px-5 text-sm font-semibold text-white hover:bg-white/20 transition"
            >
              Explore Dining Photos
            </Link>
          </div>
        </div>
      </section>

      {/* 5. OVERLAPPING FACILITIES & HONEST AMENITIES */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 md:py-16 overflow-x-clip">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-6 grid grid-cols-2 gap-3 sm:gap-4">
            <ClipRevealImage
              wipe="bottom"
              className="col-span-2 relative aspect-[16/9] overflow-hidden rounded-3xl border border-[#E7E1D6] shadow-sm group"
            >
              <ParallaxFrame speed={5} className="h-full w-full">
                <Image
                  src="/images/exterior/night-facade-signboard.jpg"
                  alt="Shyam Beach Inn illuminated evening entrance and front office in Baliapanda, Puri"
                  fill
                  sizes="(max-width: 1024px) 95vw, 48vw"
                  className="object-cover transition duration-700 group-hover:scale-105"
                />
              </ParallaxFrame>
              <div className="absolute bottom-3 left-3 rounded-full bg-[#071829]/85 backdrop-blur-xs px-3.5 py-1 text-xs font-semibold text-white">
                Shyam Beach Inn · Baliapanda, Puri
              </div>
            </ClipRevealImage>
            <ClipRevealImage
              wipe="left"
              delay={0.08}
              className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-[#E7E1D6] group"
            >
              <Image
                src="/images/amenities/reception-lobby.jpg"
                alt="Modern reception lobby and LED ring chandelier at Shyam Beach Inn Puri"
                fill
                sizes="(max-width: 1024px) 46vw, 24vw"
                className="object-cover transition duration-700 group-hover:scale-105"
              />
            </ClipRevealImage>
            <ClipRevealImage
              wipe="right"
              delay={0.14}
              className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-[#E7E1D6] group"
            >
              <Image
                src="/images/amenities/bathroom-towels.jpg"
                alt="Modern rain-shower tiled bathroom and fresh bath towels at Shyam Beach Inn Puri"
                fill
                sizes="(max-width: 1024px) 46vw, 24vw"
                className="object-cover transition duration-700 group-hover:scale-105"
              />
            </ClipRevealImage>
          </div>

          <Reveal direction="right" className="lg:col-span-6 space-y-5">
            <div className="text-center lg:text-left">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#0F6D72]">
                Guest Amenities &amp; Hospitality
              </p>
              <h2 className="mt-1 font-display text-3xl sm:text-4xl font-bold text-[#0B2239]">
                <EditorialHeadline
                  segments={[
                    { text: "Thoughtful Coastal Comforts, Zero Hidden Surprises" },
                  ]}
                />
              </h2>
            </div>

            <HorizontalCardDeck
              direction="right"
              stagger={0.065}
              className="grid grid-cols-2 gap-2.5 sm:gap-3.5"
            >
              {AMENITIES.featured.map((item) => (
                <InteractiveCard
                  key={item.title}
                  className="rounded-2xl bg-white border border-[#E7E1D6] p-3 md:p-4 shadow-2xs hover:border-[#0F6D72]/50 hover:shadow-md transition"
                >
                  <div className="flex flex-col items-start gap-2 md:flex-row md:items-center md:gap-2.5">
                    <AmenityIcon name={item.icon} />
                    <h3 className="text-xs md:text-sm font-bold text-[#0B2239] leading-snug">
                      {item.title}
                    </h3>
                  </div>
                  <p className="mt-1.5 md:mt-2 text-[11px] md:text-xs text-[#526273] leading-relaxed line-clamp-3 md:line-clamp-none">
                    {item.detail}
                  </p>
                </InteractiveCard>
              ))}
            </HorizontalCardDeck>

            <div className="rounded-2xl bg-white border border-[#E7E1D6] p-4 text-xs text-[#526273] flex flex-col text-center md:flex-row md:text-left items-center justify-between gap-2.5 md:gap-3">
              <span>
                <strong className="text-[#0B2239]">Guest Highlights:</strong>{" "}
                Free breakfast rate plans, dedicated car &amp; bike front parking, and 4.9★ front-office hospitality.
              </span>
              <Link
                href="/about"
                className="font-semibold text-[#0F6D72] hover:underline shrink-0"
              >
                Full Fact Sheet →
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 6. GOOGLE REVIEWS WITH REAL RATING BREAKDOWN */}
      <section className="bg-white border-y border-[#E7E1D6] py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 text-center md:text-left">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#0F6D72]">
                Verified Google Business Profile Reviews
              </p>
              <h2 className="mt-1 font-display text-3xl sm:text-4xl font-bold text-[#0B2239]">
                Trusted by {HOTEL.rating.count.toLocaleString("en-IN")}+ Puri Travellers
              </h2>
            </div>

            <a
              href={HOTEL.gmbUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:inline-flex items-center gap-2 rounded-full bg-[#FAF8F4] border border-[#E7E1D6] px-4 py-2 text-xs sm:text-sm font-semibold text-[#0B2239] hover:border-[#0F6D72] transition"
            >
              <FaStar className="h-4 w-4 text-[#FBBC05]" />
              View on Google Maps
              <IoOpenOutline className="h-3.5 w-3.5 text-[#526273]" />
            </a>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Rating Breakdown Card */}
            <CenterFocusBand className="lg:col-span-4 rounded-3xl bg-[#071829] text-white p-6 space-y-5 shadow-md">
              <div className="flex items-end justify-between border-b border-white/15 pb-4">
                <div>
                  <p className="text-xs uppercase tracking-wider text-white/65">
                    Overall Google Score
                  </p>
                  <p className="font-display text-5xl font-bold text-[#C9973E] leading-none mt-1">
                    {HOTEL.rating.value}
                    <span className="text-xl font-sans text-white/70">/5</span>
                  </p>
                </div>
                <div className="text-right">
                  <div className="flex items-center justify-end gap-0.5">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <FaStar
                        key={i}
                        className="h-4 w-4 text-[#FBBC05]"
                      />
                    ))}
                  </div>
                  <p className="mt-1 text-xs text-white/75">
                    {HOTEL.rating.count.toLocaleString("en-IN")} total ratings
                  </p>
                </div>
              </div>

              <div className="space-y-2.5">
                {HOTEL.rating.breakdown.map((row) => {
                  const pct = Math.round((row.count / HOTEL.rating.count) * 100);
                  return (
                    <div key={row.stars} className="flex items-center gap-3 text-xs">
                      <span className="w-8 font-semibold text-white/85">
                        {row.stars} ★
                      </span>
                      <div className="flex-1 h-2 rounded-full bg-white/12 overflow-hidden">
                        <AnimatedProgressBar
                          percent={pct}
                          className="h-full rounded-full bg-gradient-to-r from-[#C9973E] to-[#E7B75F]"
                        />
                      </div>
                      <span className="w-10 text-right text-white/70">
                        {row.count}
                      </span>
                    </div>
                  );
                })}
              </div>

              <p className="text-[11px] text-white/70 leading-relaxed pt-1">
                Guests consistently praise newly constructed clean rooms, polite front-office hospitality, sea-view dining, and front car &amp; bike parking.
              </p>
            </CenterFocusBand>

            {/* Native 2x2 Grid on Mobile & Desktop */}
            <HorizontalCardDeck
              direction="converge"
              stagger={0.08}
              className="lg:col-span-8 grid grid-cols-2 gap-2.5 sm:gap-4"
            >
              {REVIEWS.slice(0, 4).map((review) => (
                <InteractiveCard
                  key={review.author}
                  className="h-full flex flex-col justify-between rounded-2xl bg-[#FAF8F4] border border-[#E7E1D6] p-3 md:p-5 hover:border-[#C9973E]/60 hover:shadow-md transition"
                >
                  <div>
                    <div className="flex flex-col items-start gap-1 md:flex-row md:items-center md:justify-between md:gap-2">
                      <div className="flex items-center gap-0.5">
                        {Array.from({ length: review.rating }).map((_, i) => (
                          <FaStar
                            key={i}
                            className="h-3 w-3 md:h-3.5 md:w-3.5 text-[#FBBC05]"
                          />
                        ))}
                      </div>
                      <span className="text-[10px] md:text-[11px] text-[#526273]">
                        {review.dateText}
                      </span>
                    </div>
                    <p className="mt-2 md:mt-3 text-xs md:text-sm text-[#12202E] leading-relaxed line-clamp-4 md:line-clamp-none">
                      “{review.quote}”
                    </p>
                  </div>
                  <div className="mt-3 md:mt-4 pt-2.5 md:pt-3 border-t border-[#E7E1D6] flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <p className="text-[11px] md:text-xs font-bold text-[#0B2239] truncate">
                        {review.author}
                      </p>
                      <p className="text-[10px] md:text-[11px] text-[#526273] truncate">
                        {review.badge || review.tripType || "Verified Guest"}
                      </p>
                    </div>
                    <FaCheckCircle className="h-3.5 w-3.5 md:h-4 md:w-4 text-[#16A34A] shrink-0" />
                  </div>
                </InteractiveCard>
              ))}
            </HorizontalCardDeck>
          </div>

          {/* Mobile Centered Google Maps Button Below Reviews Section */}
          <div className="mt-6 flex justify-center md:hidden">
            <a
              href={HOTEL.gmbUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#FAF8F4] border border-[#E7E1D6] px-5 py-2.5 text-xs font-semibold text-[#0B2239] shadow-2xs active:scale-95 transition"
            >
              <FaStar className="h-3.5 w-3.5 text-[#FBBC05]" />
              View on Google Maps
              <IoOpenOutline className="h-3.5 w-3.5 text-[#526273]" />
            </a>
          </div>
        </div>
      </section>

      {/* 7. PURI COASTAL JOURNEY (LANDMARKS) */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 md:py-16 overflow-x-clip">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 text-center md:text-left">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#0F6D72]">
              Connected Coastal Address · {HOTEL.address.plusCode}
            </p>
            <h2 className="mt-1 font-display text-3xl sm:text-4xl font-bold text-[#0B2239]">
              <EditorialHeadline
                segments={[{ text: "Your Puri Itinerary From Our Doorstep" }]}
              />
            </h2>
          </div>
          <a
            href={HOTEL.directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F6D72] hover:text-[#0B2239] shrink-0"
          >
            <IoLocationSharp className="h-4 w-4 text-[#EA4335]" />
            Open Google Directions
          </a>
        </Reveal>

        <HorizontalCardDeck
          direction="left"
          stagger={0.075}
          className="grid grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-4"
        >
          {LANDMARKS.map((lm, i) => (
            <InteractiveCard
              key={lm.name}
              className="h-full rounded-2xl bg-white border border-[#E7E1D6] p-3 md:p-5 shadow-2xs hover:border-[#0F6D72]/45 hover:shadow-md transition"
            >
              <div className="flex items-start justify-between gap-1.5 md:gap-2">
                <span className="inline-flex h-6 w-6 md:h-7 md:w-7 items-center justify-center rounded-full bg-[#0B2239] text-[10px] md:text-[11px] font-bold text-[#C9973E] shrink-0">
                  0{i + 1}
                </span>
                <span className="rounded-full bg-[#0F6D72]/10 px-2 md:px-2.5 py-0.5 md:py-1 text-[10px] md:text-[11px] font-bold text-[#0F6D72]">
                  {lm.distance}
                </span>
              </div>
              <h3 className="mt-2.5 md:mt-3 font-display text-base md:text-xl font-bold text-[#0B2239] leading-snug">
                {lm.name}
              </h3>
              <p className="mt-0.5 text-[11px] md:text-xs font-semibold text-[#C9973E]">
                {lm.travelTime}
              </p>
              <p className="mt-1.5 md:mt-2 text-[11px] sm:text-xs md:text-sm text-[#526273] leading-relaxed line-clamp-3 md:line-clamp-none">
                {lm.description}
              </p>
            </InteractiveCard>
          ))}
        </HorizontalCardDeck>

        {/* Mobile Centered Directions Button Below Landmarks Section */}
        <div className="mt-6 flex justify-center md:hidden">
          <a
            href={HOTEL.directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 rounded-full bg-white border border-[#E7E1D6] px-5 py-2.5 text-xs font-semibold text-[#0F6D72] shadow-xs active:scale-95 transition"
          >
            <IoLocationSharp className="h-4 w-4 text-[#EA4335]" />
            Open Google Directions
          </a>
        </div>
      </section>

      {/* 8. AEO / GEO FAQ ACCORDION */}
      <FaqAccordion
        items={HOME_FAQS}
        eyebrow="Guest Answers · AEO Guide"
        heading="Everything You Need to Know Before Booking"
      />

      {/* 9. FINAL CTA BANNER */}
      <CtaBanner />
    </>
  );
}

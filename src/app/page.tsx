import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  Bell,
  Car,
  CheckCircle2,
  ExternalLink,
  MapPin,
  Sparkles,
  Star,
  Utensils,
  Waves,
  Wind,
} from "lucide-react";
import {
  AMENITIES,
  DINING_HIGHLIGHTS,
  HOME_FAQS,
  HOTEL,
  LANDMARKS,
  REVIEWS,
} from "@/data/hotel";
import { getFaqSchema, getHotelSchema } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { HomeHero } from "@/components/home/HomeHero";
import { BentoHighlights } from "@/components/home/BentoHighlights";
import { SignatureRoomsShowcase } from "@/components/home/SignatureRoomsShowcase";
import {
  InteractiveCard,
  Reveal,
  StaggerContainer,
  StaggerItem,
} from "@/components/motion/MotionPrimitives";
import { BookTriggerButton } from "@/components/sections/BookTriggerButton";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { CtaBanner } from "@/components/sections/CtaBanner";

export const metadata: Metadata = {
  title: "Hotel Dreamland Puri | Seafront Hotel Across from Golden Beach, Puri",
  description:
    "Stay across New Marine Drive Rd from Golden Beach at Hotel Dreamland Puri. Renovated sea-view rooms, Bay View Multicuisine Restaurant (Bengali cuisine), 3 km from Shree Jagannath Temple. Call 083192 27897.",
  alternates: { canonical: "/" },
};

function AmenityIcon({ name }: { name: string }) {
  const cls = "h-5 w-5 text-[#0F6D72]";
  switch (name) {
    case "waves":
      return <Waves className={cls} />;
    case "utensils":
      return <Utensils className={cls} />;
    case "wind":
      return <Wind className={cls} />;
    case "sparkles":
      return <Sparkles className={cls} />;
    case "car":
      return <Car className={cls} />;
    default:
      return <Bell className={cls} />;
  }
}

export default function HomePage() {
  return (
    <>
      <JsonLd data={getHotelSchema()} />
      <JsonLd data={getFaqSchema(HOME_FAQS)} />

      {/* 1. FLAGSHIP INTERACTIVE WEBGL POND-RIPPLE HERO */}
      <HomeHero />

      {/* 2. LUXURY BENTO HIGHLIGHTS & ANIMATED STATS */}
      <BentoHighlights />

      {/* 3. INTERACTIVE SIGNATURE ROOMS SHOWCASE */}
      <SignatureRoomsShowcase />

      {/* 4. DARK EDITORIAL CULINARY BAND — BAY VIEW MULTICUISINE RESTAURANT */}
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
            <Reveal direction="left" className="lg:col-span-5 space-y-5">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C9973E]">
                In-House Culinary Signature
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold leading-tight">
                {HOTEL.restaurantName}
              </h2>
              <p className="text-sm sm:text-base text-white/80 leading-relaxed">
                Praised across Google reviews for authentic, hygienic Bengali homestyle thalis — steaming basmati rice, jhuri aloo bhaja, aloo posto, fresh coastal fish curry, crispy South Indian dosas, morning puris, and open-air patio dining.
              </p>

              <div className="flex flex-wrap gap-2 pt-1">
                {[
                  "Authentic Bengali Thali",
                  "Coastal Fish Curry",
                  "Morning Breakfast",
                  "South Indian & Chinese",
                  "24/7 Room Service",
                ].map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-white/10 border border-white/15 px-3.5 py-1 text-xs font-medium text-white/90"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <BookTriggerButton label="Inquire Stay + Dining" />
                <Link
                  href="/gallery"
                  className="inline-flex h-12 items-center gap-2 rounded-2xl bg-white/10 border border-white/20 px-5 text-sm font-semibold text-white hover:bg-white/20 transition"
                >
                  Explore Dining Photos
                </Link>
              </div>
            </Reveal>

            <StaggerContainer className="lg:col-span-7 grid grid-cols-2 gap-3.5 sm:gap-4">
              {DINING_HIGHLIGHTS.map((dish) => (
                <StaggerItem key={dish.title}>
                  <InteractiveCard className="group overflow-hidden rounded-2xl bg-white/8 backdrop-blur-md border border-white/12 hover:border-[#C9973E]/60 transition">
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <Image
                        src={dish.image}
                        alt={dish.title}
                        fill
                        sizes="(max-width: 768px) 46vw, 28vw"
                        className="object-cover transition duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-3.5 sm:p-4">
                      <p className="text-[10px] font-semibold uppercase tracking-wider text-[#5EEAD4]">
                        {dish.subtitle}
                      </p>
                      <h3 className="mt-0.5 font-display text-lg sm:text-xl font-bold text-white">
                        {dish.title}
                      </h3>
                    </div>
                  </InteractiveCard>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </div>
      </section>

      {/* 5. OVERLAPPING FACILITIES & HONEST AMENITIES */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <Reveal direction="left" className="lg:col-span-6 grid grid-cols-2 gap-3 sm:gap-4">
            <div className="col-span-2 relative aspect-[16/9] overflow-hidden rounded-3xl border border-[#E7E1D6] shadow-sm">
              <Image
                src="/images/amenities/reception-desk.jpg"
                alt="Hotel Dreamland Puri 24/7 Reception & Travel Desk"
                fill
                sizes="(max-width: 1024px) 95vw, 48vw"
                className="object-cover"
              />
              <div className="absolute bottom-3 left-3 rounded-full bg-[#071829]/85 backdrop-blur-xs px-3.5 py-1 text-xs font-semibold text-white">
                24/7 Reception &amp; Puri Travel Desk
              </div>
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-[#E7E1D6]">
              <Image
                src="/images/amenities/lobby-beach-view.jpg"
                alt="Ground floor lobby lounge overlooking Golden Beach"
                fill
                sizes="(max-width: 1024px) 46vw, 24vw"
                className="object-cover"
              />
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-[#E7E1D6]">
              <Image
                src="/images/exterior/restaurant-patio.jpg"
                alt="Open-air wicker patio seating at Hotel Dreamland Puri"
                fill
                sizes="(max-width: 1024px) 46vw, 24vw"
                className="object-cover"
              />
            </div>
          </Reveal>

          <Reveal direction="right" className="lg:col-span-6 space-y-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#0F6D72]">
                Guest Amenities &amp; Hospitality
              </p>
              <h2 className="mt-1 font-display text-3xl sm:text-4xl font-bold text-[#0B2239]">
                Thoughtful Coastal Comforts, Zero Hidden Surprises
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {AMENITIES.featured.map((item) => (
                <InteractiveCard
                  key={item.title}
                  className="rounded-2xl bg-white border border-[#E7E1D6] p-4 shadow-2xs hover:border-[#0F6D72]/50 transition"
                >
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#0F6D72]/10">
                      <AmenityIcon name={item.icon} />
                    </div>
                    <h3 className="text-sm font-bold text-[#0B2239]">
                      {item.title}
                    </h3>
                  </div>
                  <p className="mt-2 text-xs text-[#526273] leading-relaxed">
                    {item.detail}
                  </p>
                </InteractiveCard>
              ))}
            </div>

            <div className="rounded-2xl bg-white border border-[#E7E1D6] p-4 text-xs text-[#526273] flex flex-wrap items-center justify-between gap-3">
              <span>
                <strong className="text-[#0B2239]">Transparent Policy:</strong>{" "}
                Paid Wi-Fi &amp; paid breakfast; free open parking in front of the hotel.
              </span>
              <Link
                href="/about"
                className="font-semibold text-[#0F6D72] hover:underline"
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
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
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
              className="inline-flex items-center gap-2 rounded-full bg-[#FAF8F4] border border-[#E7E1D6] px-4 py-2 text-xs sm:text-sm font-semibold text-[#0B2239] hover:border-[#0F6D72] transition self-start"
            >
              <Star className="h-4 w-4 fill-[#C9973E] text-[#C9973E]" />
              View on Google Maps
              <ExternalLink className="h-3.5 w-3.5 text-[#526273]" />
            </a>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Rating Breakdown Card */}
            <Reveal direction="left" className="lg:col-span-4 rounded-3xl bg-[#071829] text-white p-6 space-y-5 shadow-md">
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
                    {[1, 2, 3, 4].map((i) => (
                      <Star
                        key={i}
                        className="h-4 w-4 fill-[#C9973E] text-[#C9973E]"
                      />
                    ))}
                    <Star className="h-4 w-4 fill-[#C9973E]/50 text-[#C9973E]" />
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
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-[#C9973E] to-[#E7B75F]"
                          style={{ width: `${pct}%` }}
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
                Guests highlight 4th &amp; 5th floor sea views, polite reception hospitality, and authentic Bengali meals.
              </p>
            </Reveal>

            {/* Swipeable Quote Deck on Mobile, 2x2 Grid on Desktop */}
            <div className="lg:col-span-8 flex gap-4 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-2 md:grid md:grid-cols-2 md:gap-4 md:overflow-visible">
              {REVIEWS.slice(0, 4).map((review, idx) => (
                <Reveal
                  key={review.author}
                  delay={idx * 0.06}
                  className="w-[84vw] sm:w-[68vw] md:w-auto shrink-0 snap-start"
                >
                  <article className="h-full flex flex-col justify-between rounded-2xl bg-[#FAF8F4] border border-[#E7E1D6] p-5 hover:border-[#C9973E]/60 transition">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-0.5">
                          {Array.from({ length: review.rating }).map((_, i) => (
                            <Star
                              key={i}
                              className="h-3.5 w-3.5 fill-[#C9973E] text-[#C9973E]"
                            />
                          ))}
                        </div>
                        <span className="text-[11px] text-[#526273]">
                          {review.dateText}
                        </span>
                      </div>
                      <p className="mt-3 text-sm text-[#12202E] leading-relaxed">
                        “{review.quote}”
                      </p>
                    </div>
                    <div className="mt-4 pt-3 border-t border-[#E7E1D6] flex items-center justify-between gap-2">
                      <div>
                        <p className="text-xs font-bold text-[#0B2239]">
                          {review.author}
                        </p>
                        <p className="text-[11px] text-[#526273]">
                          {review.badge || review.tripType || "Verified Guest"}
                        </p>
                      </div>
                      <CheckCircle2 className="h-4 w-4 text-[#0F6D72]" />
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. PURI COASTAL JOURNEY (LANDMARKS) */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#0F6D72]">
              Connected Coastal Address · {HOTEL.address.plusCode}
            </p>
            <h2 className="mt-1 font-display text-3xl sm:text-4xl font-bold text-[#0B2239]">
              Your Puri Itinerary From Our Doorstep
            </h2>
          </div>
          <a
            href={HOTEL.directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F6D72] hover:text-[#0B2239] shrink-0"
          >
            <MapPin className="h-4 w-4" />
            Open Google Directions
          </a>
        </Reveal>

        <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {LANDMARKS.map((lm, i) => (
            <StaggerItem key={lm.name}>
              <InteractiveCard className="h-full rounded-2xl bg-white border border-[#E7E1D6] p-5 shadow-2xs hover:border-[#0F6D72]/45 transition">
                <div className="flex items-start justify-between gap-2">
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#0B2239] text-[11px] font-bold text-[#C9973E]">
                    0{i + 1}
                  </span>
                  <span className="rounded-full bg-[#0F6D72]/10 px-2.5 py-1 text-[11px] font-bold text-[#0F6D72]">
                    {lm.distance}
                  </span>
                </div>
                <h3 className="mt-3 font-display text-xl font-bold text-[#0B2239]">
                  {lm.name}
                </h3>
                <p className="mt-0.5 text-xs font-semibold text-[#C9973E]">
                  {lm.travelTime}
                </p>
                <p className="mt-2 text-xs sm:text-sm text-[#526273] leading-relaxed">
                  {lm.description}
                </p>
              </InteractiveCard>
            </StaggerItem>
          ))}
        </StaggerContainer>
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

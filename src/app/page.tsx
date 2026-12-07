import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Bell,
  Car,
  CheckCircle2,
  Clock,
  ExternalLink,
  MapPin,
  MessageCircle,
  Phone,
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
  ROOMS,
  getWhatsAppUrl,
} from "@/data/hotel";
import { getFaqSchema, getHotelSchema } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { PremiumHero } from "@/components/motion/PremiumHero";
import {
  AnimatedCounter,
  InteractiveCard,
  Reveal,
  StaggerContainer,
  StaggerItem,
} from "@/components/motion/MotionPrimitives";
import { QuickAvailabilityBar } from "@/components/sections/QuickAvailabilityBar";
import { BookTriggerButton } from "@/components/sections/BookTriggerButton";
import { RoomCard } from "@/components/rooms/RoomCard";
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
  const featuredRooms = ROOMS.slice(0, 3);

  return (
    <>
      <JsonLd data={getHotelSchema()} />
      <JsonLd data={getFaqSchema(HOME_FAQS)} />

      {/* 1. ART-DIRECTED RESPONSIVE HERO (Desktop 16:9 + Mobile 4:5) */}
      <PremiumHero
        desktopImage="/images/hero/home-desktop.jpg"
        mobileImage="/images/hero/home-mobile.jpg"
        imageAlt="Hotel Dreamland Puri illuminated colonial-arch facade on New Marine Drive Road at dusk"
        imageCaption="Hotel Dreamland · Golden Beach"
        imageSubcaption="New Marine Drive Rd, Puri · Sea-View Balconies"
        eyebrow="Seafront Hospitality · Puri"
        badge={
          <a
            href={HOTEL.gmbUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full bg-white/12 backdrop-blur-md border border-white/20 px-3 py-1 text-[11px] font-semibold text-white hover:bg-white/20 transition"
          >
            <Star className="h-3.5 w-3.5 fill-[#C9973E] text-[#C9973E]" />
            <span>
              {HOTEL.rating.value} ★ ({HOTEL.rating.count.toLocaleString("en-IN")} Reviews)
            </span>
          </a>
        }
        title={
          <>
            Wake Up Across From{" "}
            <span className="text-[#C9973E]">Golden Beach</span> in Puri
          </>
        }
        description={
          <>
            {HOTEL.name} blends colonial coastal charm with newly renovated sea-view rooms on New Marine Drive Road — steps from the Bay of Bengal, 3 km from Shree Jagannath Temple, and home to{" "}
            <strong className="text-white font-semibold">
              {HOTEL.restaurantName}
            </strong>
            .
          </>
        }
        actions={
          <>
            <BookTriggerButton label="Check Rooms & Book Direct" />
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-2xl bg-[#0F6D72] px-5 text-sm font-semibold text-white shadow-md hover:bg-[#138086] active:scale-[0.98] transition"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp
            </a>
            <a
              href={HOTEL.phoneHref}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-2xl bg-white/12 backdrop-blur-xs border border-white/25 px-5 text-sm font-semibold text-white hover:bg-white/20 active:scale-[0.98] transition"
            >
              <Phone className="h-4 w-4 text-[#C9973E]" />
              {HOTEL.phoneDisplay}
            </a>
          </>
        }
        bottomSlot={<QuickAvailabilityBar />}
      />

      {/* 2. KEY HIGHLIGHTS STRIP WITH ANIMATED COUNTERS */}
      <section className="border-b border-[#E7E1D6] bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-5">
          <StaggerContainer className="flex items-center gap-3 overflow-x-auto no-scrollbar sm:grid sm:grid-cols-3 lg:grid-cols-5 sm:gap-4">
            <StaggerItem className="shrink-0 min-w-[175px] sm:min-w-0">
              <div className="flex items-center gap-3 rounded-2xl bg-[#FAF8F4] border border-[#E7E1D6] px-3.5 py-2.5">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#0F6D72]/10 text-[#0F6D72]">
                  <Waves className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-[11px] font-medium text-[#526273]">Golden Beach</p>
                  <p className="text-xs font-bold text-[#0B2239]">Directly Across Rd</p>
                </div>
              </div>
            </StaggerItem>

            <StaggerItem className="shrink-0 min-w-[175px] sm:min-w-0">
              <div className="flex items-center gap-3 rounded-2xl bg-[#FAF8F4] border border-[#E7E1D6] px-3.5 py-2.5">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#0F6D72]/10 text-[#0F6D72]">
                  <MapPin className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-[11px] font-medium text-[#526273]">Jagannath Temple</p>
                  <p className="text-xs font-bold text-[#0B2239]">
                    <AnimatedCounter target={3} /> km · 10 Min
                  </p>
                </div>
              </div>
            </StaggerItem>

            <StaggerItem className="shrink-0 min-w-[175px] sm:min-w-0">
              <div className="flex items-center gap-3 rounded-2xl bg-[#FAF8F4] border border-[#E7E1D6] px-3.5 py-2.5">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#0F6D72]/10 text-[#0F6D72]">
                  <Car className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-[11px] font-medium text-[#526273]">Puri Railway Stn</p>
                  <p className="text-xs font-bold text-[#0B2239]">
                    <AnimatedCounter target={5} /> km · 15 Min
                  </p>
                </div>
              </div>
            </StaggerItem>

            <StaggerItem className="shrink-0 min-w-[175px] sm:min-w-0">
              <div className="flex items-center gap-3 rounded-2xl bg-[#FAF8F4] border border-[#E7E1D6] px-3.5 py-2.5">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#0F6D72]/10 text-[#0F6D72]">
                  <Clock className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-[11px] font-medium text-[#526273]">Check-in / Out</p>
                  <p className="text-xs font-bold text-[#0B2239]">9:00 AM / 7:00 AM</p>
                </div>
              </div>
            </StaggerItem>

            <StaggerItem className="shrink-0 min-w-[175px] sm:min-w-0">
              <div className="flex items-center gap-3 rounded-2xl bg-[#FAF8F4] border border-[#E7E1D6] px-3.5 py-2.5">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#0F6D72]/10 text-[#0F6D72]">
                  <Star className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-[11px] font-medium text-[#526273]">Room Tariff</p>
                  <p className="text-xs font-bold text-[#0B2239]">
                    From <AnimatedCounter target={3495} prefix="₹" />
                  </p>
                </div>
              </div>
            </StaggerItem>
          </StaggerContainer>
        </div>
      </section>

      {/* 3. FEATURED ROOMS */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#0F6D72]">
              Accommodations
            </p>
            <h2 className="mt-1 font-display text-3xl sm:text-4xl font-bold text-[#0B2239]">
              Sea-View & Renovated Coastal Rooms
            </h2>
            <p className="mt-2 text-sm text-[#526273] max-w-2xl">
              Choose from elevated 4th & 5th floor sea-view balcony rooms, newly renovated deluxe bedrooms, or spacious family AC accommodations.
            </p>
          </div>
          <Link
            href="/rooms"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F6D72] hover:text-[#0B2239] shrink-0"
          >
            View All 5 Room Types
            <ArrowRight className="h-4 w-4" />
          </Link>
        </Reveal>

        {/* Native Horizontal Snap Scroll on Mobile, 3-col Grid on Desktop */}
        <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-2 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible">
          {featuredRooms.map((room, idx) => (
            <Reveal
              key={room.slug}
              delay={idx * 0.08}
              className="w-[86vw] sm:w-[70vw] md:w-auto shrink-0 snap-start"
            >
              <RoomCard room={room} compact />
            </Reveal>
          ))}
        </div>
      </section>

      {/* 4. BAY VIEW MULTICUISINE RESTAURANT */}
      <section className="bg-white border-y border-[#E7E1D6] py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <Reveal direction="left" className="lg:col-span-5 space-y-4">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#0F6D72]">
                In-House Dining
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0B2239]">
                {HOTEL.restaurantName}
              </h2>
              <p className="text-sm sm:text-base text-[#526273] leading-relaxed">
                Praised repeatedly by Puri travellers for authentic, hygienic Bengali dishes — from steaming thalis, jhuri aloo bhaja, and aloo posto to crispy South Indian masala dosas, hot morning puris, and outdoor wicker patio dining.
              </p>
              <div className="flex flex-wrap gap-2 pt-1">
                {[
                  "Authentic Bengali Thali",
                  "Fresh Coastal Fish Curry",
                  "Breakfast & Sandwiches",
                  "South Indian & Chinese",
                  "Room Service",
                ].map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-[#FAF8F4] border border-[#E7E1D6] px-3 py-1 text-xs font-medium text-[#12202E]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <div className="flex flex-wrap gap-3 pt-2">
                <BookTriggerButton
                  label="Inquire Room + Meal Stay"
                  className="btn-shimmer inline-flex h-11 items-center gap-2 rounded-2xl bg-[#0B2239] px-5 text-sm font-semibold text-white hover:bg-[#0F6D72] transition cursor-pointer"
                />
                <Link
                  href="/gallery"
                  className="inline-flex h-11 items-center gap-2 rounded-2xl border border-[#E7E1D6] bg-[#FAF8F4] px-5 text-sm font-semibold text-[#0B2239] hover:border-[#0B2239] transition"
                >
                  See Food Photos
                </Link>
              </div>
            </Reveal>

            <StaggerContainer className="lg:col-span-7 grid grid-cols-2 gap-3 sm:gap-4">
              {DINING_HIGHLIGHTS.map((dish) => (
                <StaggerItem key={dish.title}>
                  <InteractiveCard className="group overflow-hidden rounded-2xl bg-[#FAF8F4] border border-[#E7E1D6] hover:border-[#C9973E]/60 transition">
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <Image
                        src={dish.image}
                        alt={dish.title}
                        fill
                        sizes="(max-width: 768px) 46vw, 28vw"
                        className="object-cover transition duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-3 sm:p-4">
                      <p className="text-[10px] font-semibold uppercase tracking-wider text-[#0F6D72]">
                        {dish.subtitle}
                      </p>
                      <h3 className="mt-0.5 font-display text-lg sm:text-xl font-bold text-[#0B2239]">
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

      {/* 5. AMENITIES & SEA-VIEW BANQUET HALL */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <Reveal direction="left" className="lg:col-span-6 grid grid-cols-2 gap-3">
            <div className="col-span-2 relative aspect-[16/9] overflow-hidden rounded-3xl border border-[#E7E1D6] shadow-xs">
              <Image
                src="/images/amenities/banquet-hall.jpg"
                alt="Air-conditioned Sea-View Banquet and Conference Hall at Hotel Dreamland Puri"
                fill
                sizes="(max-width: 1024px) 95vw, 48vw"
                className="object-cover"
              />
              <div className="absolute bottom-3 left-3 rounded-full bg-[#0B2239]/85 backdrop-blur-xs px-3 py-1 text-xs font-semibold text-white">
                Sea-View Banquet & Conference Hall
              </div>
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-[#E7E1D6]">
              <Image
                src="/images/amenities/lobby-beach-view.jpg"
                alt="Lobby lounge looking straight toward Golden Beach"
                fill
                sizes="(max-width: 1024px) 46vw, 24vw"
                className="object-cover"
              />
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-[#E7E1D6]">
              <Image
                src="/images/views/balcony-sea-view.jpg"
                alt="Golden Beach & Bay of Bengal from hotel balcony"
                fill
                sizes="(max-width: 1024px) 46vw, 24vw"
                className="object-cover"
              />
            </div>
          </Reveal>

          <Reveal direction="right" className="lg:col-span-6 space-y-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#0F6D72]">
                Facilities & Guest Experience
              </p>
              <h2 className="mt-1 font-display text-3xl sm:text-4xl font-bold text-[#0B2239]">
                Thoughtful Coastal Comforts & Sea-Facing Events
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {AMENITIES.featured.map((item) => (
                <InteractiveCard
                  key={item.title}
                  className="rounded-2xl bg-white border border-[#E7E1D6] p-4 shadow-2xs hover:border-[#0F6D72]/40 transition"
                >
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#0F6D72]/10">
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

            <div className="rounded-2xl bg-[#0B2239]/5 border border-[#E7E1D6] p-4 text-xs text-[#526273] flex flex-wrap items-center justify-between gap-3">
              <span>
                <strong className="text-[#0B2239]">Transparent Note:</strong>{" "}
                Breakfast & Wi-Fi are paid services; open car parking is free outside the gate.
              </span>
              <Link
                href="/about"
                className="font-semibold text-[#0F6D72] hover:underline"
              >
                Full Amenities List →
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 6. GOOGLE REVIEWS SHOWCASE */}
      <section className="bg-white border-y border-[#E7E1D6] py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#0F6D72]">
                Verified Google Maps Feedback
              </p>
              <h2 className="mt-1 font-display text-3xl sm:text-4xl font-bold text-[#0B2239]">
                Loved for Sea Views, Location & Bengali Cuisine
              </h2>
            </div>

            <a
              href={HOTEL.gmbUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 rounded-2xl bg-[#FAF8F4] border border-[#E7E1D6] px-4 py-2.5 text-sm font-semibold text-[#0B2239] hover:border-[#0F6D72] transition self-start"
            >
              <Star className="h-4 w-4 fill-[#C9973E] text-[#C9973E]" />
              <span>
                <AnimatedCounter target={HOTEL.rating.value} decimals={1} />/5 ·{" "}
                <AnimatedCounter target={HOTEL.rating.count} /> Reviews
              </span>
              <ExternalLink className="h-3.5 w-3.5 text-[#526273]" />
            </a>
          </Reveal>

          {/* Horizontal swipe cards on mobile, 3-col on desktop */}
          <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-2 md:grid md:grid-cols-3 md:gap-5 md:overflow-visible">
            {REVIEWS.slice(0, 6).map((review, idx) => (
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
      </section>

      {/* 7. LOCATION & DISTANCES */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <Reveal className="text-center max-w-2xl mx-auto mb-8">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#0F6D72]">
            Prime Baliapanda Seafront
          </p>
          <h2 className="mt-1 font-display text-3xl sm:text-4xl font-bold text-[#0B2239]">
            Steps From Golden Beach, Minutes From Temple
          </h2>
        </Reveal>

        <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {LANDMARKS.map((lm) => (
            <StaggerItem key={lm.name}>
              <InteractiveCard className="h-full rounded-2xl bg-white border border-[#E7E1D6] p-5 shadow-2xs hover:border-[#0F6D72]/40 transition">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-display text-xl font-bold text-[#0B2239]">
                    {lm.name}
                  </h3>
                  <span className="shrink-0 rounded-full bg-[#0F6D72]/10 px-2.5 py-1 text-[11px] font-bold text-[#0F6D72]">
                    {lm.distance}
                  </span>
                </div>
                <p className="mt-1 text-xs font-semibold text-[#C9973E]">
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

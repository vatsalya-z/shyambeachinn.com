import type { Metadata } from "next";
import { FaWhatsapp } from "react-icons/fa";
import { IoCall } from "react-icons/io5";
import { GALLERY_IMAGES, HOTEL, getWhatsAppUrl } from "@/data/hotel";
import { GALLERY_HERO_SLIDES } from "@/data/heroSlides";
import { getBreadcrumbSchema, getGallerySchema } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { PremiumHero } from "@/components/motion/PremiumHero";
import { BookTriggerButton } from "@/components/sections/BookTriggerButton";
import { GalleryClient } from "@/components/gallery/GalleryClient";
import { CtaBanner } from "@/components/sections/CtaBanner";

export const metadata: Metadata = {
  title: "Photo Gallery | Shyam Beach Inn Puri",
  description:
    "Browse 18 verified Google Business Profile photos of Shyam Beach Inn Puri — illuminated facade, newly built Deluxe & Family AC rooms, glass balconies, modern reception, and side sea views.",
  alternates: { canonical: "/gallery" },
};

export default function GalleryPage() {
  return (
    <>
      <JsonLd data={getGallerySchema(GALLERY_IMAGES)} />
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Gallery", path: "/gallery" },
        ])}
      />

      {/* ART-DIRECTED RESPONSIVE GLASS-SHATTER HERO */}
      <PremiumHero
        slides={GALLERY_HERO_SLIDES}
        eyebrow="Verified Google Business Profile Photos"
        title={
          <>
            Photo Tour of{" "}
            <span className="text-[#C9973E]">{HOTEL.name}</span>
          </>
        }
        description="Explore authentic Google Business Profile photos of our newly built Deluxe King & 4-Bed Family rooms, glass balconies, modern LED reception lobby, rain-shower bathrooms, and Golden Beach views."
        actions={
          <>
            <BookTriggerButton label="Book This Stay" />
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 sm:h-12 items-center gap-2 rounded-2xl bg-[#128C7E] px-4 sm:px-5 text-xs sm:text-sm font-semibold text-white hover:bg-[#0f7a6d] transition"
            >
              <FaWhatsapp className="h-4 w-4 text-white" />
              WhatsApp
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
          { label: "Verified Photos", value: "18 Photos" },
          { label: "Room Shots", value: "9 Rooms" },
          { label: "Views & Lobby", value: "9 Photos" },
        ]}
      />

      <GalleryClient images={GALLERY_IMAGES} />

      <CtaBanner
        heading="Like What You See? Reserve Directly With Shyam Beach Inn"
        subtext="Check live availability for Deluxe King rooms, glass-balcony stays, or 3/4-bed family suites at Shyam Beach Inn Puri."
      />
    </>
  );
}

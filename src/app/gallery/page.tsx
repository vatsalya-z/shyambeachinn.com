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
  title: "Photo Gallery | Hotel Dreamland Puri",
  description:
    "Browse 32 verified Google Business Profile photos of Hotel Dreamland Puri — sea-view rooms, colonial facade, Golden Beach views, Bay View Restaurant, and banquet hall.",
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
        description="Explore real property photos of our renovated rooms, Bay of Bengal balcony views, Bay View Multicuisine Restaurant dishes, reception, and sea-facing banquet hall."
        actions={
          <>
            <BookTriggerButton label="Book This Stay" />
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center gap-2 rounded-2xl bg-[#128C7E] px-5 text-sm font-semibold text-white hover:bg-[#0f7a6d] transition"
            >
              <FaWhatsapp className="h-4 w-4 text-white" />
              WhatsApp
            </a>
            <a
              href={HOTEL.phoneHref}
              className="inline-flex h-12 items-center gap-2 rounded-2xl bg-white/12 border border-white/25 px-5 text-sm font-semibold text-white hover:bg-white/20 transition"
            >
              <IoCall className="h-4 w-4 text-[#38BDF8]" />
              {HOTEL.phoneDisplay}
            </a>
          </>
        }
        stats={[
          { label: "Verified Photos", value: "32 Photos" },
          { label: "Room Shots", value: "11 Rooms" },
          { label: "Dining & Beach", value: "8 Views" },
        ]}
      />

      <GalleryClient images={GALLERY_IMAGES} />

      <CtaBanner
        heading="Like What You See? Reserve Directly With Reception"
        subtext="Check live availability for sea-view balcony rooms, family rooms, or event bookings at Hotel Dreamland Puri."
      />
    </>
  );
}

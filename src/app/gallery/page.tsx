import type { Metadata } from "next";
import { MessageCircle, Phone } from "lucide-react";
import { GALLERY_IMAGES, HOTEL, getWhatsAppUrl } from "@/data/hotel";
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

      {/* ART-DIRECTED RESPONSIVE HERO */}
      <PremiumHero
        desktopImage="/images/hero/gallery-desktop.jpg"
        mobileImage="/images/hero/gallery-mobile.jpg"
        imageAlt="Sea View Room overlooking Golden Beach and Bay of Bengal at Hotel Dreamland Puri"
        imageCaption="32 Verified GMB Photos"
        imageSubcaption="Exterior · Sea Views · Rooms · Bengali Dining"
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
              className="inline-flex h-12 items-center gap-2 rounded-2xl bg-[#0F6D72] px-5 text-sm font-semibold text-white hover:bg-[#138086] transition"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp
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

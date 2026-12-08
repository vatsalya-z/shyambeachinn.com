import type { Metadata } from "next";
import { GALLERY_IMAGES } from "@/data/hotel";
import { getBreadcrumbSchema, getGallerySchema } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { GalleryHero } from "@/components/gallery/GalleryHero";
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

      {/* COMPACT EDITORIAL GALLERY HERO */}
      <GalleryHero />

      <GalleryClient images={GALLERY_IMAGES} />

      <CtaBanner
        heading="Like What You See? Reserve Directly With Shyam Beach Inn"
        subtext="Check live availability for Deluxe King rooms, glass-balcony stays, or 3/4-bed family suites at Shyam Beach Inn Puri."
      />
    </>
  );
}

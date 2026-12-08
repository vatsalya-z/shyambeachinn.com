import type { Metadata } from "next";
import { GALLERY_IMAGES } from "@/data/hotel";
import {
  getBreadcrumbSchema,
  getGallerySchema,
  getWebPageSchema,
} from "@/lib/schema";
import { buildPageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { GalleryHero } from "@/components/gallery/GalleryHero";
import { GalleryClient } from "@/components/gallery/GalleryClient";
import { CtaBanner } from "@/components/sections/CtaBanner";

export const metadata: Metadata = buildPageMetadata({
  title: "Photo Gallery — Rooms, Balcony & Sea Views",
  description:
    "Browse 18 verified Google Business Profile photos of Shyam Beach Inn Puri — illuminated facade, newly built Deluxe & Family AC rooms, glass balconies, modern reception, and side sea views.",
  path: "/gallery",
  keywords: [
    "Shyam Beach Inn Puri photos",
    "Golden Beach hotel photos Puri",
    "Shyam Beach Inn room pictures",
    "glass balcony hotel room Puri",
    "Baliapanda hotel gallery Puri",
  ],
  ogImage: "/images/rooms/shyam_beach_inn_gallery_hero.jpg",
  ogImageAlt: "Twilight ocean-view terrace and coastal lounge at Shyam Beach Inn Puri",
});

export default function GalleryPage() {
  return (
    <>
      <JsonLd
        data={getWebPageSchema({
          path: "/gallery",
          type: "CollectionPage",
          name: "Photo Gallery | Shyam Beach Inn Puri",
          description:
            "Explore 18 verified photos of rooms, glass balconies, lobby, dining lounge, and Golden Beach views at Shyam Beach Inn Puri.",
        })}
      />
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

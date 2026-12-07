import type { MetadataRoute } from "next";
import { HOTEL } from "@/data/hotel";

const LAST_UPDATED = "2026-12-07";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${HOTEL.domain}/`,
      lastModified: LAST_UPDATED,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${HOTEL.domain}/rooms`,
      lastModified: LAST_UPDATED,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${HOTEL.domain}/about`,
      lastModified: LAST_UPDATED,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${HOTEL.domain}/gallery`,
      lastModified: LAST_UPDATED,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${HOTEL.domain}/contact`,
      lastModified: LAST_UPDATED,
      changeFrequency: "monthly",
      priority: 0.9,
    },
  ];
}

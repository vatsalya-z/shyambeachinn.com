import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Hotel Dreamland Puri",
    short_name: "Dreamland Puri",
    description:
      "Seafront hotel across from Golden Beach on New Marine Drive Rd, Puri. Book sea-view rooms, authentic Bengali dining at Bay View Restaurant, and direct inquiries.",
    start_url: "/",
    display: "standalone",
    orientation: "portrait",
    background_color: "#FAF8F4",
    theme_color: "#0B2239",
    categories: ["travel", "hospitality", "hotels"],
    icons: [
      {
        src: "/icons/icon-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icons/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}

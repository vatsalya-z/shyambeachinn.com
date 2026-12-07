import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Shyam Beach Inn Puri",
    short_name: "Shyam Beach Inn",
    description:
      "4.9★ newly constructed beachside hotel at C1, New Marine Drive Rd, near Sagar Vihar, Baliapanda, Puri. Clean AC rooms, sea-view dining & front parking.",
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

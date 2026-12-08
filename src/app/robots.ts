import type { MetadataRoute } from "next";
import { HOTEL } from "@/data/hotel";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: [
          "*",
          "Googlebot",
          "Bingbot",
          "Applebot",
          "Applebot-Extended",
          "GPTBot",
          "ChatGPT-User",
          "OAI-SearchBot",
          "PerplexityBot",
          "ClaudeBot",
          "Claude-SearchBot",
          "Google-Extended",
        ],
        allow: ["/", "/llms.txt", "/llms-full.txt"],
        disallow: ["/api/", "/_next/data/"],
      },
    ],
    sitemap: `${HOTEL.domain}/sitemap.xml`,
    host: HOTEL.domain,
  };
}

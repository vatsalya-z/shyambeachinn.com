import type { MetadataRoute } from "next";
import { GALLERY_IMAGES, HOTEL, ROOMS } from "@/data/hotel";
import { SITE_LAST_MODIFIED } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const roomPrimaryImages = ROOMS.map((r) => `${HOTEL.domain}${r.images[0]}`);
  const galleryAllImages = GALLERY_IMAGES.map((g) => `${HOTEL.domain}${g.src}`);

  return [
    {
      url: HOTEL.domain,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: "weekly",
      priority: 1,
      images: [
        `${HOTEL.domain}/images/hero/home-hero-beachside.jpg`,
        `${HOTEL.domain}/images/exterior/night-facade-signboard.jpg`,
        `${HOTEL.domain}/images/views/upper-window-sea-view.jpg`,
      ],
    },
    {
      url: `${HOTEL.domain}/rooms`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: "weekly",
      priority: 0.9,
      images: [
        `${HOTEL.domain}/images/rooms/shyam_beach_inn_rooms_hero.jpg`,
        ...roomPrimaryImages,
      ],
    },
    {
      url: `${HOTEL.domain}/about`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 0.8,
      images: [
        `${HOTEL.domain}/images/about/shyam_beach_inn_about_hero.jpg`,
        `${HOTEL.domain}/images/amenities/reception-lobby.jpg`,
      ],
    },
    {
      url: `${HOTEL.domain}/gallery`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: "weekly",
      priority: 0.8,
      images: [
        `${HOTEL.domain}/images/rooms/shyam_beach_inn_gallery_hero.jpg`,
        ...galleryAllImages,
      ],
    },
    {
      url: `${HOTEL.domain}/contact`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 0.9,
      images: [
        `${HOTEL.domain}/images/contact/shyam_beach_inn_contact_hero.jpg`,
        `${HOTEL.domain}/images/exterior/night-facade-signboard.jpg`,
      ],
    },
  ];
}

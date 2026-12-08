import {
  HOTEL,
  ROOMS,
  REVIEWS,
  type FaqItem,
  type GalleryItem,
  type RoomCategory,
} from "@/data/hotel";

export function getHotelSchema() {
  return {
    "@context": "https://schema.org",
    "@type": ["Hotel", "LodgingBusiness", "LocalBusiness"],
    "@id": `${HOTEL.domain}/#hotel`,
    name: HOTEL.name,
    url: HOTEL.domain,
    description: HOTEL.editorialDescription,
    telephone: HOTEL.phoneE164,
    priceRange: "₹2,037 - ₹3,995",
    checkinTime: "10:00:00",
    checkoutTime: "08:00:00",
    hasMap: HOTEL.gmbUrl,
    sameAs: [HOTEL.gmbUrl, HOTEL.mapsPlaceUrl],
    image: [
      `${HOTEL.domain}/images/exterior/night-facade-signboard.jpg`,
      `${HOTEL.domain}/images/rooms/family-twin-double.jpg`,
      `${HOTEL.domain}/images/rooms/deluxe-king-lounge.jpg`,
      `${HOTEL.domain}/images/views/upper-window-sea-view.jpg`,
      `${HOTEL.domain}/images/amenities/reception-lobby.jpg`,
    ],
    address: {
      "@type": "PostalAddress",
      streetAddress: HOTEL.address.street,
      addressLocality: HOTEL.address.city,
      addressRegion: HOTEL.address.state,
      postalCode: HOTEL.address.postalCode,
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: HOTEL.geo.lat,
      longitude: HOTEL.geo.lng,
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: HOTEL.rating.value,
      bestRating: 5,
      worstRating: 1,
      ratingCount: HOTEL.rating.count,
      reviewCount: HOTEL.rating.count,
    },
    review: REVIEWS.map((r) => ({
      "@type": "Review",
      author: {
        "@type": "Person",
        name: r.author,
      },
      reviewRating: {
        "@type": "Rating",
        ratingValue: r.rating,
        bestRating: 5,
      },
      reviewBody: r.quote,
    })),
    amenityFeature: [
      { "@type": "LocationFeatureSpecification", name: "Beach access (1–2 min walk)", value: true },
      { "@type": "LocationFeatureSpecification", name: "Air conditioning", value: true },
      { "@type": "LocationFeatureSpecification", name: "Sea-View Dining Lounge & Breakfast", value: true },
      { "@type": "LocationFeatureSpecification", name: "Room service", value: true },
      { "@type": "LocationFeatureSpecification", name: "Front car & bike parking", value: true },
      { "@type": "LocationFeatureSpecification", name: "Glass-railing balconies", value: true },
      { "@type": "LocationFeatureSpecification", name: "In-room tea/coffee kettle", value: true },
      { "@type": "LocationFeatureSpecification", name: "Family & group rooms", value: true },
    ],
    containsPlace: {
      "@type": "Restaurant",
      name: HOTEL.restaurantName,
      servesCuisine: ["Indian", "Breakfast Buffet", "Coastal"],
      priceRange: "₹₹",
    },
  };
}

export function getBreadcrumbSchema(
  items: Array<{ name: string; path: string }>
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${HOTEL.domain}${item.path}`,
    })),
  };
}

export function getFaqSchema(faqs: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function getRoomsItemListSchema(rooms: RoomCategory[] = ROOMS) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Rooms & Family Suites at Shyam Beach Inn Puri",
    itemListElement: rooms.map((room, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "HotelRoom",
        name: room.name,
        description: room.description,
        image: `${HOTEL.domain}${room.images[0]}`,
        bed: {
          "@type": "BedDetails",
          typeOfBed: room.bedConfig,
        },
        offers: {
          "@type": "Offer",
          priceCurrency: "INR",
          price: room.startingTariff,
          availability: "https://schema.org/InStock",
          url: `${HOTEL.domain}/rooms#${room.slug}`,
        },
      },
    })),
  };
}

export function getGallerySchema(images: GalleryItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ImageGallery",
    name: "Shyam Beach Inn Puri Photo Gallery",
    description:
      "Official Google Business Profile photos of Shyam Beach Inn Puri — illuminated facade, newly built Deluxe & Family AC rooms, glass balconies, modern reception lobby, and Golden Beach views.",
    url: `${HOTEL.domain}/gallery`,
    associatedMedia: images.slice(0, 12).map((img) => ({
      "@type": "ImageObject",
      contentUrl: `${HOTEL.domain}${img.src}`,
      name: img.alt,
      caption: img.caption,
    })),
  };
}

export function getWebsiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${HOTEL.domain}/#website`,
    name: HOTEL.name,
    url: HOTEL.domain,
    inLanguage: "en-IN",
    description: HOTEL.editorialDescription,
    publisher: {
      "@id": `${HOTEL.domain}/#hotel`,
    },
  };
}

export function getWebPageSchema(options: {
  path: string;
  title: string;
  description: string;
  type?: "WebPage" | "AboutPage" | "ContactPage" | "CollectionPage";
}) {
  const url = options.path === "/" ? HOTEL.domain : `${HOTEL.domain}${options.path}`;
  return {
    "@context": "https://schema.org",
    "@type": options.type ?? "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: options.title,
    description: options.description,
    inLanguage: "en-IN",
    isPartOf: {
      "@id": `${HOTEL.domain}/#website`,
    },
    about: {
      "@id": `${HOTEL.domain}/#hotel`,
    },
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: ["h1", "h2", "[data-speakable='true']"],
    },
  };
}

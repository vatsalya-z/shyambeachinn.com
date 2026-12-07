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
    "@type": ["Hotel", "LodgingBusiness"],
    "@id": `${HOTEL.domain}/#hotel`,
    name: HOTEL.name,
    url: HOTEL.domain,
    description: HOTEL.editorialDescription,
    telephone: HOTEL.phoneE164,
    priceRange: "₹2,999 - ₹4,999",
    starRating: {
      "@type": "Rating",
      ratingValue: "2",
    },
    checkinTime: "09:00:00",
    checkoutTime: "07:00:00",
    petsAllowed: false,
    smokingAllowed: true,
    hasMap: HOTEL.gmbUrl,
    sameAs: [HOTEL.gmbUrl, HOTEL.mapsPlaceUrl],
    image: [
      `${HOTEL.domain}/images/exterior/hero-dusk-facade.jpg`,
      `${HOTEL.domain}/images/rooms/sea-view-balcony-room.jpg`,
      `${HOTEL.domain}/images/rooms/deluxe-renovated-1.jpg`,
      `${HOTEL.domain}/images/views/balcony-sea-view.jpg`,
      `${HOTEL.domain}/images/dining/bengali-thali.jpg`,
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
    review: REVIEWS.slice(0, 4).map((r) => ({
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
      { "@type": "LocationFeatureSpecification", name: "Beach access", value: true },
      { "@type": "LocationFeatureSpecification", name: "Air conditioning", value: true },
      { "@type": "LocationFeatureSpecification", name: "Restaurant (Bay View Multicuisine Restaurant)", value: true },
      { "@type": "LocationFeatureSpecification", name: "Room service", value: true },
      { "@type": "LocationFeatureSpecification", name: "Free parking", value: true },
      { "@type": "LocationFeatureSpecification", name: "Laundry service", value: true },
      { "@type": "LocationFeatureSpecification", name: "Airport shuttle", value: true },
      { "@type": "LocationFeatureSpecification", name: "Accessible", value: true },
      { "@type": "LocationFeatureSpecification", name: "Child friendly", value: true },
      { "@type": "LocationFeatureSpecification", name: "Paid Wi-Fi", value: true },
      { "@type": "LocationFeatureSpecification", name: "Paid breakfast", value: true },
      { "@type": "LocationFeatureSpecification", name: "Banquet and conference hall", value: true },
    ],
    containsPlace: {
      "@type": "Restaurant",
      name: HOTEL.restaurantName,
      servesCuisine: ["Bengali", "Indian", "South Indian", "Chinese"],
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
    name: "Rooms & Suites at Hotel Dreamland Puri",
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
    name: "Hotel Dreamland Puri Photo Gallery",
    description:
      "Official Google Business Profile photos of Hotel Dreamland Puri — seafront exterior, renovated rooms, sea-view balconies, Bay View Multicuisine Restaurant, and Golden Beach.",
    url: `${HOTEL.domain}/gallery`,
    associatedMedia: images.slice(0, 12).map((img) => ({
      "@type": "ImageObject",
      contentUrl: `${HOTEL.domain}${img.src}`,
      name: img.alt,
      caption: img.caption,
    })),
  };
}

export interface RoomCategory {
  slug: string;
  name: string;
  shortName: string;
  tagline: string;
  floorInfo: string;
  viewType: string;
  occupancy: string;
  bedConfig: string;
  startingTariff: number;
  tariffNote: string;
  statusBadge: string;
  category: "sea-view" | "deluxe" | "family";
  description: string;
  highlights: string[];
  images: string[];
}

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  caption: string;
  category: "Exterior" | "Sea View" | "Rooms" | "Dining" | "Lobby & Hall";
  aspect: "landscape" | "portrait";
}

export interface GuestReview {
  author: string;
  badge?: string;
  rating: number;
  dateText: string;
  tripType?: string;
  highlights?: string[];
  quote: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface LandmarkItem {
  name: string;
  distance: string;
  travelTime: string;
  description: string;
}

export const HOTEL = {
  name: "Hotel Dreamland Puri",
  shortName: "Dreamland Puri",
  domain: "https://shyambeachinn.com",
  tagline: "Seafront Hospitality Across from Golden Beach, Puri",
  category: "2-star beachfront hotel",
  gmbUrl: "https://maps.app.goo.gl/DBZzsEfAXTWxNSJ69",
  mapsPlaceUrl:
    "https://www.google.com/maps/place/Hotel+Dreamland+Puri/@19.788695,85.8034145,17z/",
  mapsEmbedUrl:
    "https://maps.google.com/maps?q=19.788695,85.8034145&z=16&output=embed",
  directionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=19.788695,85.8034145",
  address: {
    street: "Ballia Panda, New Marine Drive Rd, Baliapanda Housing Board Colony",
    city: "Puri",
    state: "Odisha",
    postalCode: "752001",
    country: "India",
    full: "Ballia Panda, New Marine Drive Rd, Baliapanda Housing Board Colony, Puri, Odisha 752001",
    plusCode: "QRQ3+F9 Puri, Odisha",
  },
  geo: {
    lat: 19.788695,
    lng: 85.8034145,
  },
  phoneDisplay: "083192 27897",
  phoneE164: "+918319227897",
  phoneHref: "tel:+918319227897",
  whatsappNumber: "918319227897",
  landlines: ["06752-230252", "06752-231757"],
  checkInTime: "9:00 AM",
  checkOutTime: "7:00 AM",
  rating: {
    value: 3.9,
    count: 1285,
    breakdown: [
      { stars: 5, count: 615 },
      { stars: 4, count: 313 },
      { stars: 3, count: 130 },
      { stars: 2, count: 66 },
      { stars: 1, count: 161 },
    ],
  },
  startingPrice: 3495,
  priceRangeLabel: "From ₹3,495 / night",
  restaurantName: "Bay View Multicuisine Restaurant",
  editorialDescription:
    "In a colonial-inspired building, Hotel Dreamland Puri lies directly across New Marine Drive Road from Golden Beach on the Bay of Bengal — 3 km from Shree Jagannath Temple and 5 km from Puri Railway Station. Enjoy renovated sea-view rooms, Bay View Multicuisine Restaurant famous for authentic Bengali cuisine, a sea-facing banquet hall, and warm reception hospitality.",
} as const;

export function getWhatsAppUrl(customMessage?: string): string {
  const defaultMsg =
    "Hello Hotel Dreamland Puri, I would like to inquire about room availability and direct booking rates.";
  const text = encodeURIComponent(customMessage || defaultMsg);
  return `https://wa.me/${HOTEL.whatsappNumber}?text=${text}`;
}

export const ROOMS: RoomCategory[] = [
  {
    slug: "sea-view-balcony-room",
    name: "Deluxe Sea View Room with Balcony",
    shortName: "Sea View Balcony",
    tagline: "Panoramic Bay of Bengal & Golden Beach Sunrise Views",
    floorInfo: "4th & 5th Floors",
    viewType: "Direct Bay of Bengal Sea View",
    occupancy: "2 Adults + 1 Child",
    bedConfig: "1 Queen / King Double Bed",
    startingTariff: 3995,
    tariffNote: "Indicative seasonal rate · Direct booking inquiry for best tariff",
    statusBadge: "Most Requested · 4th & 5th Floor",
    category: "sea-view",
    description:
      "Located on the elevated 4th and 5th floors, these newly refreshed rooms open onto a private balcony facing Golden Beach and New Marine Drive. Wake up to uninterrupted Bay of Bengal waves, crisp linens, split AC, TV, minifridge, and tea/coffee maker.",
    highlights: [
      "Private sea-facing balcony",
      "Split AC & LED TV",
      "Minifridge & tea/coffee maker",
      "Modern en-suite bathroom with geyser",
      "24-hour room service",
    ],
    images: [
      "/images/rooms/sea-view-balcony-room.jpg",
      "/images/rooms/sea-view-open-balcony.jpg",
      "/images/views/balcony-sea-view.jpg",
      "/images/rooms/ensuite-bathroom.jpg",
    ],
  },
  {
    slug: "renovated-deluxe-double",
    name: "Renovated Deluxe Double Room",
    shortName: "Renovated Deluxe",
    tagline: "Contemporary Coastal Comfort with Cove Lighting",
    floorInfo: "Upper Renovated Floors",
    viewType: "Coastal Breeze / City & Side View",
    occupancy: "2 Adults",
    bedConfig: "1 Queen Double Bed",
    startingTariff: 3495,
    tariffNote: "Starting published reference tariff (₹3,495/night)",
    statusBadge: "Newly Renovated",
    category: "deluxe",
    description:
      "Thoughtfully upgraded with upholstered tufted headboards, geometric paneled walls, warm cove LED lighting, marble flooring, and generous luggage space — ideal for couples and solo pilgrims seeking spotless comfort steps from the beach.",
    highlights: [
      "Tufted headboard & crisp white linens",
      "Split AC & work desk",
      "Tea/coffee making facilities & minifridge",
      "Clean tiled bathroom with electric geyser",
      "Room service & laundry access",
    ],
    images: [
      "/images/rooms/deluxe-renovated-1.jpg",
      "/images/rooms/deluxe-towel-art.jpg",
      "/images/rooms/renovated-red-curtains.jpg",
      "/images/rooms/ensuite-bathroom.jpg",
    ],
  },
  {
    slug: "dreamland-white-suite",
    name: "Spacious Coastal Suite",
    shortName: "Coastal Suite",
    tagline: "Airy White Arched Alcoves & Lounge Seating",
    floorInfo: "Upper Floors",
    viewType: "Coastal / Frontage View",
    occupancy: "2–3 Guests",
    bedConfig: "1 King Bed + Lounge Seating",
    startingTariff: 4495,
    tariffNote: "Call or WhatsApp for seasonal & multi-night tariffs",
    statusBadge: "Spacious Layout",
    category: "sea-view",
    description:
      "Designed with bright white interiors, decorative arched wall alcoves, recessed ceiling cove lighting, and a comfortable sitting area. A serene sanctuary after morning darshan at Shree Jagannath Temple or an evening stroll along Golden Beach.",
    highlights: [
      "Extra floor space & sitting corner",
      "Split AC & flat-screen TV",
      "Minifridge & tea/coffee maker",
      "Modern en-suite bath with hot water",
      "Priority check-in assistance",
    ],
    images: [
      "/images/rooms/white-suite.jpg",
      "/images/rooms/deluxe-towel-art.jpg",
      "/images/rooms/ensuite-bathroom.jpg",
    ],
  },
  {
    slug: "family-ac-room",
    name: "Family AC Room (3-Bed / 4-Bed)",
    shortName: "Family AC Room",
    tagline: "Spacious Group & Family Accommodation Near the Beach",
    floorInfo: "2nd – 5th Floors",
    viewType: "Street / Partial Beach View",
    occupancy: "4–5 Guests",
    bedConfig: "Double Bed + Additional Beds / 4-Bed Setup",
    startingTariff: 4295,
    tariffNote: "Great value for families & temple groups · Direct rates available",
    statusBadge: "Family Favorite",
    category: "family",
    description:
      "Built for joint families and temple-trip groups travelling together. Features a large wardrobe, decorative false ceiling, split AC, comfortable bedding for up to 4–5 guests, and quick elevator/stair access to Bay View Multicuisine Restaurant.",
    highlights: [
      "Accommodates 4 to 5 family members",
      "Full wardrobe & luggage storage",
      "Split AC, TV & minifridge",
      "Child-friendly hotel & beach access",
      "Authentic Bengali & Indian room dining",
    ],
    images: [
      "/images/rooms/family-ac-room.jpg",
      "/images/rooms/sea-view-open-balcony.jpg",
      "/images/rooms/ensuite-bathroom.jpg",
    ],
  },
  {
    slug: "heritage-classic-room",
    name: "Classic Heritage Standard Room",
    shortName: "Classic Standard",
    tagline: "Warm Colonial-Inspired Decor at Accessible Value",
    floorInfo: "Lower Floors",
    viewType: "Courtyard / Neighborhood",
    occupancy: "2 Adults",
    bedConfig: "1 Double Bed + Window Seating",
    startingTariff: 2999,
    tariffNote: "Budget-friendly AC option · Honest lower-floor classic wing",
    statusBadge: "Value Stay",
    category: "deluxe",
    description:
      "Our traditional lower-floor wing featuring warm crimson accents, wooden window chairs, coffee table, air conditioning, TV, and attached bathroom — suited for budget-conscious pilgrims who still want direct beach-road access and restaurant dining.",
    highlights: [
      "Air-conditioned comfort & TV",
      "Wooden seating pair by the window",
      "Attached bathroom with hot water",
      "Steps from reception & restaurant",
      "Lowest tariff at Hotel Dreamland Puri",
    ],
    images: [
      "/images/rooms/classic-window-seating.jpg",
      "/images/rooms/heritage-crimson-room.jpg",
      "/images/rooms/classic-double-alt.jpg",
    ],
  },
];

export const GALLERY_IMAGES: GalleryItem[] = [
  // Exterior
  {
    id: "ext-1",
    src: "/images/exterior/hero-dusk-facade.jpg",
    alt: "Hotel Dreamland Puri illuminated colonial-arch facade at dusk",
    caption: "Renovated 5-story facade with warm balcony lighting & Bay View Restaurant frontage",
    category: "Exterior",
    aspect: "landscape",
  },
  {
    id: "ext-2",
    src: "/images/exterior/blue-hour-facade.jpg",
    alt: "Hotel Dreamland Puri 5-story exterior at blue hour",
    caption: "Full street-level elevation at blue hour along New Marine Drive Road",
    category: "Exterior",
    aspect: "portrait",
  },
  {
    id: "ext-3",
    src: "/images/exterior/glass-entrance.jpg",
    alt: "Main glass entrance doorway of Hotel Dreamland Puri",
    caption: "Ground-floor glass entrance opening into the reception lounge",
    category: "Exterior",
    aspect: "landscape",
  },
  {
    id: "ext-4",
    src: "/images/exterior/night-facade.jpg",
    alt: "Hotel Dreamland Puri illuminated at night",
    caption: "Warm golden lighting across our arched colonial balconies",
    category: "Exterior",
    aspect: "landscape",
  },
  {
    id: "ext-5",
    src: "/images/exterior/day-marine-drive.jpg",
    alt: "Hotel Dreamland Puri daytime view from New Marine Drive Road",
    caption: "Daytime frontage with open front parking area on New Marine Drive Rd",
    category: "Exterior",
    aspect: "landscape",
  },
  {
    id: "ext-6",
    src: "/images/exterior/night-courtyard.jpg",
    alt: "Evening facade and illuminated entry forecourt at Hotel Dreamland Puri",
    caption: "Spotless evening elevation along New Marine Drive Road, Puri",
    category: "Exterior",
    aspect: "portrait",
  },
  {
    id: "ext-7",
    src: "/images/exterior/classic-day-facade.jpg",
    alt: "Classic daytime exterior of Hotel Dreamland Puri",
    caption: "Iconic coastal presence in Baliapanda Housing Board Colony, Puri",
    category: "Exterior",
    aspect: "landscape",
  },
  {
    id: "ext-8",
    src: "/images/exterior/restaurant-patio.jpg",
    alt: "Bay View Multicuisine Restaurant frontage and illuminated steps at Hotel Dreamland Puri",
    caption: "Bay View Multicuisine Restaurant dining frontage & landscaped entrance",
    category: "Exterior",
    aspect: "landscape",
  },
  {
    id: "ext-9",
    src: "/images/exterior/ornate-entrance.jpg",
    alt: "Hotel Dreamland Puri ornate entrance showcase",
    caption: "Welcoming entrance archway at Hotel Dreamland Puri",
    category: "Exterior",
    aspect: "landscape",
  },
  {
    id: "ext-10",
    src: "/images/exterior/evening-frontage.jpg",
    alt: "Evening street frontage of Hotel Dreamland Puri",
    caption: "Evening street view of our arched balconies and illuminated entry",
    category: "Exterior",
    aspect: "landscape",
  },

  // Sea Views
  {
    id: "view-1",
    src: "/images/views/balcony-sea-view.jpg",
    alt: "Bay of Bengal sea view from Hotel Dreamland Puri balcony",
    caption: "Direct view across New Marine Drive onto Golden Beach & Bay of Bengal waves",
    category: "Sea View",
    aspect: "portrait",
  },
  {
    id: "view-2",
    src: "/images/views/golden-beach-day.jpg",
    alt: "Uncrowded Golden Beach directly opposite Hotel Dreamland Puri",
    caption: "Calm, less-crowded stretch of Puri beach right opposite the hotel",
    category: "Sea View",
    aspect: "landscape",
  },
  {
    id: "view-3",
    src: "/images/views/beach-shacks-night.jpg",
    alt: "Golden Beach umbrellas and rolling Bay of Bengal waves opposite Hotel Dreamland Puri",
    caption: "Clean beachfront promenade & umbrellas directly across from the property",
    category: "Sea View",
    aspect: "landscape",
  },

  // Rooms & Baths
  {
    id: "room-1",
    src: "/images/rooms/sea-view-balcony-room.jpg",
    alt: "Sea View Double Room with sliding balcony doors at Hotel Dreamland Puri",
    caption: "Deluxe Sea View Room opening directly onto ocean views",
    category: "Rooms",
    aspect: "landscape",
  },
  {
    id: "room-2",
    src: "/images/rooms/deluxe-renovated-1.jpg",
    alt: "Renovated Deluxe Double Room with tufted headboard and teal accents",
    caption: "Renovated Deluxe Double Room with tufted headboard, split AC & marble floor",
    category: "Rooms",
    aspect: "landscape",
  },
  {
    id: "room-3",
    src: "/images/rooms/white-suite.jpg",
    alt: "Spacious bright white suite with arched alcoves",
    caption: "Bright Coastal Suite with recessed cove lighting and sitting corner",
    category: "Rooms",
    aspect: "landscape",
  },
  {
    id: "room-4",
    src: "/images/rooms/deluxe-towel-art.jpg",
    alt: "Renovated Deluxe Double Room with towel art and warm lighting",
    caption: "Fresh linens, towel art, work desk, and split AC in our renovated wing",
    category: "Rooms",
    aspect: "landscape",
  },
  {
    id: "room-5",
    src: "/images/rooms/sea-view-open-balcony.jpg",
    alt: "Sea View Room interior with open balcony door facing the ocean",
    caption: "Wake up to sea breezes through the wide balcony doors",
    category: "Rooms",
    aspect: "landscape",
  },
  {
    id: "room-6",
    src: "/images/rooms/family-ac-room.jpg",
    alt: "Family AC Bedroom with wardrobe and false ceiling",
    caption: "Spacious Family AC Room with full wardrobe & marble-pattern flooring",
    category: "Rooms",
    aspect: "portrait",
  },
  {
    id: "room-7",
    src: "/images/rooms/renovated-red-curtains.jpg",
    alt: "Renovated double bedroom with blackout curtains and split AC",
    caption: "Clean double room with blackout drapes & cove ceiling lighting",
    category: "Rooms",
    aspect: "landscape",
  },
  {
    id: "room-8",
    src: "/images/rooms/ensuite-bathroom.jpg",
    alt: "Modern tiled en-suite bathroom with geyser and granite vanity",
    caption: "Spotless en-suite bathroom with electric geyser and granite vanity",
    category: "Rooms",
    aspect: "portrait",
  },
  {
    id: "room-9",
    src: "/images/rooms/heritage-crimson-room.jpg",
    alt: "Classic heritage crimson-accented bedroom",
    caption: "Classic Heritage Wing with carved wooden pillars",
    category: "Rooms",
    aspect: "portrait",
  },
  {
    id: "room-10",
    src: "/images/rooms/classic-window-seating.jpg",
    alt: "Classic double room with wooden window seating",
    caption: "Classic double room with wooden chairs & coffee table",
    category: "Rooms",
    aspect: "landscape",
  },
  {
    id: "room-11",
    src: "/images/rooms/classic-double-alt.jpg",
    alt: "Classic double room alternate view with curtains and wood furniture",
    caption: "Traditional value room for budget coastal stays",
    category: "Rooms",
    aspect: "landscape",
  },

  // Lobby & Banquet Hall
  {
    id: "hall-1",
    src: "/images/amenities/reception-desk.jpg",
    alt: "Hotel Dreamland Puri Reception and Travel Desk with Lord Jagannath shrine",
    caption: "24/7 Reception & Travel Desk blessed with Lord Jagannath, Balabhadra & Subhadra",
    category: "Lobby & Hall",
    aspect: "landscape",
  },
  {
    id: "hall-2",
    src: "/images/amenities/lobby-beach-view.jpg",
    alt: "Ground-floor waiting lounge looking out toward the beach",
    caption: "Ground-floor lounge looking straight out toward Golden Beach",
    category: "Lobby & Hall",
    aspect: "portrait",
  },
  {
    id: "hall-3",
    src: "/images/amenities/banquet-hall.jpg",
    alt: "Air-conditioned Sea-View Banquet and Conference Hall at Hotel Dreamland Puri",
    caption: "Panoramic Sea-View Banquet & Conference Hall for family events & retreats",
    category: "Lobby & Hall",
    aspect: "landscape",
  },

  // Dining
  {
    id: "din-1",
    src: "/images/dining/bengali-thali.jpg",
    alt: "Traditional Bengali thalis at Bay View Multicuisine Restaurant",
    caption: "Authentic Bengali Thali with steamed rice, dal, fish curry, veg sides & papad",
    category: "Dining",
    aspect: "landscape",
  },
  {
    id: "din-2",
    src: "/images/dining/bengali-lunch-dreamland.jpg",
    alt: "Authentic Bengali lunch served on Dreamland-branded crockery",
    caption: "Jhuri aloo bhaja, aloo posto & steamed rice on Dreamland crockery",
    category: "Dining",
    aspect: "portrait",
  },
  {
    id: "din-3",
    src: "/images/dining/morning-breakfast.jpg",
    alt: "Morning breakfast spread with puri, aloo sabzi, omelette and sandwiches",
    caption: "Freshly cooked breakfast — puri sabzi, masala omelette & grilled sandwiches",
    category: "Dining",
    aspect: "landscape",
  },
  {
    id: "din-4",
    src: "/images/dining/south-indian-meals.jpg",
    alt: "Coastal thali and freshly prepared multicuisine dishes at Bay View Restaurant",
    caption: "Signature thalis, coastal curries & freshly cooked meals at Bay View Restaurant",
    category: "Dining",
    aspect: "portrait",
  },
  {
    id: "din-5",
    src: "/images/dining/beachside-refreshments.jpg",
    alt: "Golden Beach sunrise & serene beachfront lounge opposite Hotel Dreamland Puri",
    caption: "Sunrise Golden Beach horizon just steps from Bay View Restaurant",
    category: "Dining",
    aspect: "portrait",
  },
];

export const DINING_HIGHLIGHTS = [
  {
    title: "Authentic Bengali Thalis",
    subtitle: "Guest Favorite on Google Reviews",
    description:
      "Homestyle steamed basmati rice, yellow dal, crispy jhuri aloo bhaja, aloo posto, fresh coastal fish curry, chutney, and papad prepared fresh.",
    image: "/images/dining/bengali-thali.jpg",
  },
  {
    title: "Signature Dreamland Lunch",
    subtitle: "Served Fresh & Hygienically",
    description:
      "Classic Bengali comfort platters served on our signature Dreamland crockery — praised by families for authentic taste and reasonable pricing.",
    image: "/images/dining/bengali-lunch-dreamland.jpg",
  },
  {
    title: "Morning Breakfast Spread",
    subtitle: "Available Daily (À La Carte / Paid)",
    description:
      "Start early before temple darshan or a sunrise beach walk with hot puri-aloo sabzi, masala omelettes, and toasted grilled sandwiches.",
    image: "/images/dining/morning-breakfast.jpg",
  },
  {
    title: "Coastal Curries & Multicuisine",
    subtitle: "Bengali · Indian · Chinese · South Indian",
    description:
      "Freshly prepared coastal fish curries, homestyle thalis, North Indian favorites, and South Indian specialties for every family member.",
    image: "/images/dining/south-indian-meals.jpg",
  },
];

export const AMENITIES = {
  featured: [
    {
      title: "Direct Golden Beach Access",
      detail: "Right across New Marine Drive Rd — peaceful stretch near Puri Lighthouse.",
      icon: "waves",
    },
    {
      title: "Bay View Multicuisine Restaurant",
      detail: "In-house dining famed for authentic Bengali, South Indian & Chinese meals.",
      icon: "utensils",
    },
    {
      title: "Air-Conditioned Rooms",
      detail: "Split AC rooms with TVs, minifridges, and tea/coffee making facilities.",
      icon: "wind",
    },
    {
      title: "Sea-View Banquet Hall",
      detail: "Air-conditioned ocean-facing event & conference hall for gatherings.",
      icon: "sparkles",
    },
    {
      title: "Free Parking Outside Gate",
      detail: "Complimentary open front parking along New Marine Drive Road.",
      icon: "car",
    },
    {
      title: "24/7 Reception & Room Service",
      detail: "Courteous travel desk assistance, airport shuttle & laundry service.",
      icon: "bell",
    },
  ],
  includedList: [
    "Direct beachfront access across the road",
    "Air-conditioned rooms (Split AC)",
    "In-house Bay View Multicuisine Restaurant",
    "Room service & in-room tea/coffee makers",
    "In-room TV & minifridge",
    "Free open parking in front of the hotel",
    "Travel desk & airport shuttle (paid)",
    "Laundry service & game room with pool table",
    "Accessible entrance & child-friendly atmosphere",
  ],
  transparentPolicies: [
    { label: "Check-in / Check-out", value: "9:00 AM Check-in · 7:00 AM Check-out" },
    { label: "Wi-Fi Policy", value: "Paid Wi-Fi (strongest near reception & lower levels)" },
    { label: "Breakfast", value: "Paid / À la carte at Bay View Multicuisine Restaurant" },
    { label: "Parking", value: "Free open parking space outside hotel boundary" },
    { label: "Not Available On-Site", value: "No swimming pool, no fitness centre, no business centre, not pet-friendly, not smoke-free" },
  ],
};

export const REVIEWS: GuestReview[] = [
  {
    author: "Abhijit Biswas",
    badge: "Local Guide",
    rating: 5,
    dateText: "10 months ago",
    tripType: "Couple Vacation",
    highlights: ["Great view", "Great value", "Kid-friendly"],
    quote:
      "The view from the balcony is absolutely mesmerizing and adds a special charm to the stay. Conveniently situated right beside Sonar Bangla, Swargadwar is just 5–7 minutes away. The rooms are beautifully maintained and the Bengali cuisine is outstanding and authentic.",
  },
  {
    author: "Debleena Bhattacharyya",
    rating: 5,
    dateText: "9 months ago",
    tripType: "Family Vacation",
    highlights: ["Luxury", "Great view"],
    quote:
      "All the staff members, including the hotel and restaurant teams, were extremely polite, courteous, and prompt. Cleanliness and hygiene were well maintained. Room tariff and food pricing felt reasonable considering the view from the 4th & 5th floor.",
  },
  {
    author: "Mou Roy Choudhury",
    rating: 5,
    dateText: "9 months ago",
    tripType: "Family Vacation",
    highlights: ["Great view", "Great value"],
    quote:
      "The location of the hotel was right next to the beach and the view was fantastic. The food was delicious and economically priced. Special mention to the front office staff who accommodated our extended stay for a few hours due to our train time.",
  },
  {
    author: "d dey",
    badge: "Local Guide",
    rating: 5,
    dateText: "8 months ago",
    highlights: ["Rooms 5/5", "Service 5/5", "Location 5/5"],
    quote:
      "The rooms were excellent, very comfortable, and offered one of the best sea views we have experienced. Waking up to such a beautiful view made the stay even more special. Reception staff were extremely accommodating and always ready to help with a smile.",
  },
  {
    author: "Tapas Panja",
    rating: 5,
    dateText: "8 months ago",
    tripType: "Family (7 Adults, 2 Kids)",
    highlights: ["Great value", "Open sea beach"],
    quote:
      "Booked a family suite, a four-bed and a two-bedroom at the 5th floor. Room rates were reasonable, rooms and toilets were clean, and the food court was great with authentic Bengali dishes. Location is right in front of the open sea beach.",
  },
  {
    author: "Saibal Roy",
    badge: "Local Guide",
    rating: 5,
    dateText: "8 months ago",
    highlights: ["Near Lighthouse", "Opposite Beach"],
    quote:
      "The hotel is located near the Puri Lighthouse and just opposite the sea beach, so the location is very convenient. Renovated rooms are comfortable and offer great convenience for families visiting Puri.",
  },
];

export const LANDMARKS: LandmarkItem[] = [
  {
    name: "Golden Beach (Baliapanda Stretch)",
    distance: "Across the road (0 m)",
    travelTime: "1 min walk",
    description:
      "Quieter, less crowded beachfront directly opposite the hotel entrance along New Marine Drive Road.",
  },
  {
    name: "Puri Lighthouse",
    distance: "~400 m",
    travelTime: "4 min walk",
    description:
      "Iconic coastal landmark right next to Hotel Dreamland Puri and Hotel Sonar Bangla.",
  },
  {
    name: "Swargadwar Beach Market",
    distance: "~1.5 km",
    travelTime: "5–7 min by auto",
    description:
      "Lively seafront shopping promenade, street snacks, and coastal evening hub.",
  },
  {
    name: "Shree Jagannath Temple",
    distance: "3 km",
    travelTime: "10–12 min by auto",
    description:
      "One of India's sacred Char Dham pilgrimage temples, easily reached from our reception travel desk.",
  },
  {
    name: "Puri Railway Station",
    distance: "5 km",
    travelTime: "15 min drive",
    description:
      "Direct rail connectivity to Kolkata, Bhubaneswar, and major Indian cities.",
  },
  {
    name: "Biju Patnaik Int'l Airport (BBI)",
    distance: "~60 km",
    travelTime: "~1 hr 30 min drive",
    description:
      "Airport shuttle and private cab transfers can be arranged through our front desk.",
  },
];

export const HOME_FAQS: FaqItem[] = [
  {
    question: "Where is Hotel Dreamland Puri located and how close is it to the beach?",
    answer:
      "Hotel Dreamland Puri is located at Ballia Panda, New Marine Drive Road, Baliapanda Housing Board Colony, Puri, Odisha 752001 (Plus Code: QRQ3+F9). It sits directly across the street from a peaceful, less-crowded stretch of Golden Beach near Puri Lighthouse.",
  },
  {
    question: "What are the check-in and check-out times at Hotel Dreamland Puri?",
    answer:
      "Standard check-in time is 9:00 AM and check-out time is 7:00 AM. Early morning arrivals and train-timing extensions are accommodated subject to room availability — please call 083192 27897 in advance.",
  },
  {
    question: "How far is Hotel Dreamland Puri from Shree Jagannath Temple and Puri Railway Station?",
    answer:
      "The hotel is approximately 3 km from Shree Jagannath Temple (10–12 minutes by auto/cab), 1.5 km from Swargadwar (5–7 minutes), and 5 km from Puri Railway Station (15 minutes).",
  },
  {
    question: "Does Hotel Dreamland Puri have an in-house restaurant and Bengali food?",
    answer:
      "Yes. Our in-house Bay View Multicuisine Restaurant serves authentic Bengali thalis and fish curries alongside North Indian, South Indian, and Chinese meals, with room service and outdoor patio seating available.",
  },
  {
    question: "How can I book a sea-view room directly at Hotel Dreamland Puri?",
    answer:
      "You can call 083192 27897, message us on WhatsApp at +91 83192 27897, or submit the instant booking inquiry form on shyambeachinn.com to request 4th or 5th floor sea-view rooms directly.",
  },
];

export const ROOM_FAQS: FaqItem[] = [
  {
    question: "Which rooms have the best ocean view at Hotel Dreamland Puri?",
    answer:
      "Our Deluxe Sea View Rooms with Balcony on the 4th and 5th floors offer unobstructed panoramic views of Golden Beach and the Bay of Bengal right across New Marine Drive Road.",
  },
  {
    question: "What is the starting room tariff at Hotel Dreamland Puri?",
    answer:
      "Classic lower-floor AC rooms start around ₹2,999/night in off-peak periods, while published renovated and sea-view room rates start from ₹3,495/night depending on season and dates.",
  },
  {
    question: "Do rooms include Wi-Fi, complimentary breakfast, and AC?",
    answer:
      "All listed rooms include air conditioning, TVs, attached bathrooms with hot-water geysers, and room service; renovated rooms also feature minifridges and tea/coffee makers. Breakfast and Wi-Fi are paid/optional services.",
  },
  {
    question: "Are family rooms available for 4 or more guests?",
    answer:
      "Yes, we offer Family AC Rooms (3-bed and 4-bed configurations) suitable for families and groups visiting Shree Jagannath Temple and Golden Beach.",
  },
];

export const CONTACT_FAQS: FaqItem[] = [
  {
    question: "What is the official phone and WhatsApp number for Hotel Dreamland Puri?",
    answer:
      "Call or WhatsApp our front desk directly on +91 83192 27897 (083192 27897). You can also reach our landlines on 06752-230252 or 06752-231757.",
  },
  {
    question: "Is car parking and airport pickup available?",
    answer:
      "Yes, free open parking is available in front of the hotel along New Marine Drive Road (no enclosed gated garage). Paid airport shuttle transfers from Bhubaneswar Airport (BBI) can be arranged via our travel desk.",
  },
  {
    question: "What is the exact Google Maps Plus Code for taxi or auto drivers?",
    answer:
      "Share Plus Code QRQ3+F9 Puri, Odisha or mention Hotel Dreamland Puri beside Hotel Sonar Bangla near Puri Lighthouse on New Marine Drive Road, Baliapanda.",
  },
];

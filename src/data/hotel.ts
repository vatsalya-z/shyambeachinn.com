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
  image: string;
  imageAlt: string;
}

export const HOTEL = {
  name: "Shyam Beach Inn",
  shortName: "Shyam Beach Inn",
  domain: "https://shyambeachinn.com",
  tagline: "Newly Constructed Coastal Hotel Near Golden Beach, Puri",
  category: "Beachside hotel",
  gmbUrl:
    "https://www.google.com/maps/place/Shyam+Beach+Inn,+C1,+New+Marine+Drive+Rd,+near+Sagar+Vihar,+Baliapanda+Housing+Board+Colony,+Sipasurubili,+Odisha+752001/data=!4m2!3m1!1s0x3a19c598e90207f1:0x9bb74bf8983a950a",
  mapsPlaceUrl:
    "https://www.google.com/maps/place/Shyam+Beach+Inn/@19.7880892,85.8012439,17z/",
  mapsEmbedUrl:
    "https://maps.google.com/maps?q=19.7880892,85.8012439&z=16&output=embed",
  directionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=19.7880892,85.8012439",
  address: {
    street:
      "C1, New Marine Drive Rd, near Sagar Vihar, Baliapanda Housing Board Colony",
    city: "Sipasurubili, Puri",
    state: "Odisha",
    postalCode: "752001",
    country: "India",
    full: "C1, New Marine Drive Rd, near Sagar Vihar, Baliapanda Housing Board Colony, Sipasurubili, Odisha 752001",
    plusCode: "QRQ2+6F Sipasurubili, Odisha",
  },
  geo: {
    lat: 19.7880892,
    lng: 85.8012439,
  },
  phoneDisplay: "+91 82748 81279",
  phoneE164: "+918274881279",
  phoneHref: "tel:+918274881279",
  whatsappNumber: "918274881279",
  landlines: ["+91 82748 81279"],
  checkInTime: "10:00 AM",
  checkOutTime: "8:00 AM",
  rating: {
    value: 4.9,
    count: 66,
    breakdown: [
      { stars: 5, count: 57 },
      { stars: 4, count: 9 },
      { stars: 3, count: 0 },
      { stars: 2, count: 0 },
      { stars: 1, count: 0 },
    ],
  },
  startingPrice: 2037,
  priceRangeLabel: "From ₹2,037 / night",
  restaurantName: "Sea-View Dining Lounge",
  editorialDescription:
    "Rated 4.9★ on Google by guests, Shyam Beach Inn is a newly constructed boutique hotel at C1, New Marine Drive Road, near Sagar Vihar in Baliapanda Housing Board Colony, Sipasurubili, Puri. Enjoy spotless designer AC rooms with marble accent walls, circular cove ceiling lighting, glass balconies, side sea-view dining with complimentary breakfast options, dedicated car & bike front parking, and warm, attentive front-office hospitality steps from Golden Beach.",
} as const;

export function getWhatsAppUrl(customMessage?: string): string {
  const defaultMsg =
    "Hello Shyam Beach Inn Puri, I would like to inquire about room availability and direct booking rates.";
  const text = encodeURIComponent(customMessage || defaultMsg);
  return `https://wa.me/${HOTEL.whatsappNumber}?text=${text}`;
}

export const ROOMS: RoomCategory[] = [
  {
    slug: "deluxe-king-marble-room",
    name: "Deluxe King Room (Blue-Gold Marble)",
    shortName: "Deluxe King",
    tagline: "Newly Built Contemporary Comfort Steps From Golden Beach",
    floorInfo: "Upper Floors",
    viewType: "Coastal Breeze / City View",
    occupancy: "2 Adults",
    bedConfig: "1 King Double Bed + Loveseat",
    startingTariff: 2037,
    tariffNote: "Starting rate (₹2,037/night) · Free breakfast options available",
    statusBadge: "Guest Favorite · 4.9★ Rated",
    category: "deluxe",
    description:
      "Freshly constructed with designer blue-and-gold marble accent walls, cushioned beige headboards, warm wood wardrobes, plush loveseat seating, split AC, flat-screen TV, electric tea/coffee kettle tray, and a spotless rain-shower en-suite bathroom.",
    highlights: [
      "Designer blue-gold marble feature wall",
      "Split AC, ceiling fan & flat-screen TV",
      "Electric kettle, Tata Tea & packaged water",
      "Modern tiled bathroom with rain shower",
      "Complimentary breakfast options",
    ],
    images: [
      "/images/rooms/deluxe-king-lounge.jpg",
      "/images/rooms/deluxe-king-sofa-side.jpg",
      "/images/amenities/tea-coffee-tray.jpg",
    ],
  },
  {
    slug: "executive-balcony-deluxe",
    name: "Executive Balcony Deluxe Room",
    shortName: "Balcony Deluxe",
    tagline: "Glass-Railing Balcony Seating & Plush Lounge Corner",
    floorInfo: "Elevated Floors",
    viewType: "Side Sea & Coastal Breeze View",
    occupancy: "2 Adults + 1 Child",
    bedConfig: "1 King Double Bed + Balcony Seating",
    startingTariff: 2395,
    tariffNote: "Direct booking inquiry for seasonal & multi-night tariffs",
    statusBadge: "Private Glass Balcony",
    category: "sea-view",
    description:
      "Unwind on your private glass-railing balcony with outdoor chairs and evening coastal breeze. Inside, enjoy cove LED ceiling lights, blackout drapes, a brown loveseat with glass coffee table, vanity mirror with LED strip, and attentive room service.",
    highlights: [
      "Private glass balcony with chairs & table",
      "Recessed cove ceiling lighting & drapes",
      "Plush 2-seater loveseat & coffee table",
      "Full-length LED vanity mirror & wardrobe",
      "Polite 24/7 front-desk assistance",
    ],
    images: [
      "/images/rooms/deluxe-blue-gold-suite.jpg",
      "/images/exterior/balcony-night-lounge.jpg",
      "/images/amenities/vanity-mirror.jpg",
    ],
  },
  {
    slug: "side-sea-view-deluxe",
    name: "Side Sea-View Deluxe AC Room",
    shortName: "Sea-View Deluxe",
    tagline: "Elevated Windows Looking Out Toward Puri Beach",
    floorInfo: "Upper Sea-Facing Wing",
    viewType: "Side Bay of Bengal & Beach View",
    occupancy: "2–3 Guests",
    bedConfig: "1 King Double Bed + Sofa Seating",
    startingTariff: 2595,
    tariffNote: "Ask front desk for upper-floor side sea-view availability",
    statusBadge: "Side Sea View",
    category: "sea-view",
    description:
      "Bright upper-floor rooms praised in Google reviews for peaceful side ocean views overlooking New Marine Drive and Golden Beach. Equipped with striped timber accent paneling, split AC, wall-mounted TV, tea console, and crisp fresh linens.",
    highlights: [
      "Upper-floor side view of Puri sea beach",
      "Striped wood wall & circular LED cove",
      "Split AC, flat-screen TV & wardrobe",
      "In-room tea/coffee maker & 4 water bottles",
      "Quiet, relaxing Baliapanda neighborhood",
    ],
    images: [
      "/images/rooms/deluxe-tv-ac.jpg",
      "/images/views/upper-window-sea-view.jpg",
      "/images/rooms/deluxe-sofa-corner.jpg",
    ],
  },
  {
    slug: "triple-family-ac-room",
    name: "Triple Family AC Room (3-Bed)",
    shortName: "Triple Family",
    tagline: "Double Bed + Single Bed Ideal for Small Families & Pilgrims",
    floorInfo: "2nd – Upper Floors",
    viewType: "Coastal / Neighborhood View",
    occupancy: "3 Adults (or 2 Adults + 2 Kids)",
    bedConfig: "1 Double Bed + 1 Single Bed",
    startingTariff: 2795,
    tariffNote: "Great value for temple families · Direct inquiry for best rate",
    statusBadge: "Family Favorite",
    category: "family",
    description:
      "Thoughtfully planned for families visiting Shree Jagannath Temple together. Features a spacious king bed alongside a dedicated single bed against a backlit marble wall, circular cove ceiling light, sofa lounge, split AC, and sparkling tiled bath.",
    highlights: [
      "1 full double bed + 1 separate single bed",
      "Circular LED cove ceiling & split AC",
      "Loveseat sofa & bedside charging ports",
      "Wardrobe, kettle tray & fresh bath towels",
      "Front car & bike parking available",
    ],
    images: [
      "/images/rooms/triple-gold-marble.jpg",
      "/images/rooms/triple-blue-marble.jpg",
      "/images/rooms/deluxe-king-roller-blind.jpg",
    ],
  },
  {
    slug: "quad-family-twin-double-suite",
    name: "4-Bed Family Suite (Twin Double Beds)",
    shortName: "4-Bed Family Suite",
    tagline: "Two Full Double Beds for Families & Group Stays in Puri",
    floorInfo: "Upper Floors",
    viewType: "Coastal Breeze View",
    occupancy: "4–5 Guests",
    bedConfig: "2 Full Double Beds",
    startingTariff: 3295,
    tariffNote: "Ideal for 4-person families & pilgrimage groups",
    statusBadge: "Spacious 4-Bed Suite",
    category: "family",
    description:
      "Our most spacious group room featuring two full-sized double beds dressed in crisp white linens and maroon accents, gold-veined marble feature wall, circular cove lighting, full wardrobe, TV console, tea/coffee tray, and modern en-suite bathroom.",
    highlights: [
      "Two spacious double beds for 4–5 guests",
      "Gold-marble feature wall & warm lighting",
      "Split AC, ceiling fan & flat-screen TV",
      "Electric kettle, mugs & packaged water",
      "Warm hospitality & dining room service",
    ],
    images: [
      "/images/rooms/family-twin-double.jpg",
      "/images/rooms/room-lounge-console.jpg",
      "/images/amenities/bathroom-towels.jpg",
    ],
  },
];

export const GALLERY_IMAGES: GalleryItem[] = [
  // Exterior
  {
    id: "ext-1",
    src: "/images/exterior/night-facade-signboard.jpg",
    alt: "Shyam Beach Inn illuminated evening facade and signboard in Baliapanda, Puri",
    caption:
      "Illuminated Shyam Beach Inn exterior with warm timber entrance & tropical planters",
    category: "Exterior",
    aspect: "landscape",
  },
  {
    id: "ext-2",
    src: "/images/exterior/balcony-night-lounge.jpg",
    alt: "Glass-railing night balcony seating and indoor loveseat at Shyam Beach Inn",
    caption:
      "Glass-railing balcony with outdoor seating overlooking evening Puri lights",
    category: "Exterior",
    aspect: "landscape",
  },

  // Sea Views
  {
    id: "view-1",
    src: "/images/views/upper-window-sea-view.jpg",
    alt: "Panoramic Bay of Bengal and Golden Beach view from Shyam Beach Inn upper window",
    caption:
      "Panoramic ocean & Golden Beach view across New Marine Drive from upper floors",
    category: "Sea View",
    aspect: "landscape",
  },
  {
    id: "view-2",
    src: "/images/views/window-beach-view.jpg",
    alt: "Family looking out at Golden Beach and Bay of Bengal from Shyam Beach Inn window",
    caption:
      "Floor-to-ceiling coastal windows overlooking Golden Beach, Puri",
    category: "Sea View",
    aspect: "landscape",
  },

  // Dining
  {
    id: "din-1",
    src: "/images/views/dining-sea-view.jpg",
    alt: "Sea-view wooden dining table overlooking Golden Beach at Shyam Beach Inn",
    caption:
      "Side sea-view dining lounge facing New Marine Drive Road & Puri beach",
    category: "Dining",
    aspect: "landscape",
  },
  {
    id: "din-2",
    src: "/images/amenities/tea-coffee-tray.jpg",
    alt: "In-room electric kettle, mugs, Tata Tea Premium sachets and packaged drinking water",
    caption:
      "In-room tea/coffee console with electric kettle, mugs, glasses & 4 water bottles",
    category: "Dining",
    aspect: "landscape",
  },

  // Rooms
  {
    id: "room-1",
    src: "/images/rooms/family-twin-double.jpg",
    alt: "4-Bed Family Suite with two double beds and gold-marble wall at Shyam Beach Inn",
    caption:
      "Spacious 4-Bed Family Suite with twin double beds & circular cove lighting",
    category: "Rooms",
    aspect: "landscape",
  },
  {
    id: "room-2",
    src: "/images/rooms/triple-gold-marble.jpg",
    alt: "Triple Family Room with double bed, single bed and marble wall at Shyam Beach Inn",
    caption:
      "Triple Family AC Room featuring 1 double bed + 1 single bed & sofa seating",
    category: "Rooms",
    aspect: "landscape",
  },
  {
    id: "room-3",
    src: "/images/rooms/deluxe-king-lounge.jpg",
    alt: "Deluxe King Room with blue-gold marble wall, loveseat and wardrobe at Shyam Beach Inn",
    caption:
      "Deluxe King Room with blue-gold marble wall, dark wood wardrobe & loveseat",
    category: "Rooms",
    aspect: "landscape",
  },
  {
    id: "room-4",
    src: "/images/rooms/deluxe-blue-gold-suite.jpg",
    alt: "Executive Balcony Deluxe Room with plush drapes and cove lighting",
    caption:
      "Executive Deluxe Bedroom with cove LED lighting, curtains & coffee table",
    category: "Rooms",
    aspect: "landscape",
  },
  {
    id: "room-5",
    src: "/images/rooms/deluxe-tv-ac.jpg",
    alt: "Side Sea-View Deluxe Room with split AC, flat-screen TV and tea console",
    caption:
      "Deluxe AC Room with striped timber accent wall, wall-mounted TV & kettle console",
    category: "Rooms",
    aspect: "landscape",
  },
  {
    id: "room-6",
    src: "/images/rooms/triple-blue-marble.jpg",
    alt: "Triple Blue-Marble Family Room with double and single beds at Shyam Beach Inn",
    caption:
      "Triple Family Room with blue-gold marble wall, split AC & circular ceiling cove",
    category: "Rooms",
    aspect: "portrait",
  },
  {
    id: "room-7",
    src: "/images/rooms/deluxe-blue-marble.jpg",
    alt: "Deluxe Double Bedroom with cushioned headboard and maroon pillows",
    caption:
      "Crisp white linens, cushioned beige headboard & designer marble wall",
    category: "Rooms",
    aspect: "portrait",
  },
  {
    id: "room-8",
    src: "/images/rooms/deluxe-sofa-corner.jpg",
    alt: "Deluxe Double Room with brown loveseat sofa and glass coffee table",
    caption:
      "Comfortable in-room seating corner with loveseat, coffee table & blackout curtains",
    category: "Rooms",
    aspect: "landscape",
  },
  {
    id: "room-9",
    src: "/images/rooms/room-lounge-console.jpg",
    alt: "In-room entertainment console with TV, wardrobe, sofa and water bottles",
    caption:
      "Wall-mounted flat-screen TV, dark wood wardrobe & complimentary beverage station",
    category: "Rooms",
    aspect: "landscape",
  },

  // Lobby & Amenities
  {
    id: "hall-1",
    src: "/images/amenities/reception-lobby.jpg",
    alt: "Modern reception desk with circular LED chandelier and glass entrance at Shyam Beach Inn",
    caption:
      "Modern reception desk, LED ring chandelier & frameless glass lobby entrance",
    category: "Lobby & Hall",
    aspect: "portrait",
  },
  {
    id: "hall-2",
    src: "/images/amenities/bathroom-towels.jpg",
    alt: "Spotless tiled en-suite bathroom with rain shower and fresh folded white towels",
    caption:
      "Modern tiled en-suite bathroom with rain shower & crisp fresh bath towels",
    category: "Lobby & Hall",
    aspect: "landscape",
  },
  {
    id: "hall-3",
    src: "/images/amenities/vanity-mirror.jpg",
    alt: "Full-length backlit LED vanity mirror with wooden ledge at Shyam Beach Inn",
    caption:
      "Full-length dressing mirror with warm LED vanity light & floating wood shelf",
    category: "Lobby & Hall",
    aspect: "portrait",
  },
];

export const DINING_HIGHLIGHTS = [
  {
    title: "Side Sea-View Dining",
    subtitle: "Overlooking New Marine Drive & Puri Beach",
    description:
      "Guests praise our bright dining lounge with side views of Golden Beach — a peaceful setting for morning breakfast and family meals.",
    image: "/images/views/dining-sea-view.jpg",
  },
  {
    title: "Breakfast Buffet & Homestyle Meals",
    subtitle: "Free Breakfast Options Available",
    description:
      "Enjoy freshly prepared breakfast and clean, tasty homestyle Indian meals praised across 4.9★ Google reviews for hygiene and timely service.",
    image: "/images/views/upper-window-sea-view.jpg",
  },
  {
    title: "In-Room Tea, Coffee & Water",
    subtitle: "Complimentary Kettle Console",
    description:
      "Every room includes an electric kettle, Tata Tea Premium sachets, ceramic mugs, glass tumblers, and packaged drinking water bottles.",
    image: "/images/amenities/tea-coffee-tray.jpg",
  },
  {
    title: "Evening Balcony Relaxation",
    subtitle: "Glass Balcony & Indoor Loveseat",
    description:
      "Sip evening chai on your glass-railing balcony with outdoor seating or unwind indoors on plush loveseats after temple darshan.",
    image: "/images/exterior/balcony-night-lounge.jpg",
  },
];

export const AMENITIES = {
  featured: [
    {
      title: "Steps From Golden Beach",
      detail:
        "Located at C1, New Marine Drive Rd, near Sagar Vihar — 1–2 min walk onto clean Puri beach.",
      icon: "waves",
    },
    {
      title: "Sea-View Dining & Breakfast",
      detail:
        "On-site dining area with side beach view, fresh meals & complimentary breakfast options.",
      icon: "utensils",
    },
    {
      title: "Newly Constructed AC Rooms",
      detail:
        "Spotless marble-accent rooms with split AC, flat-screen TV, kettle tray & rain showers.",
      icon: "wind",
    },
    {
      title: "Glass Balconies & Family Suites",
      detail:
        "Deluxe King, Triple (3-Bed), and 4-Bed Twin-Double suites for couples & families.",
      icon: "sparkles",
    },
    {
      title: "Front Car & Bike Parking",
      detail:
        "Dedicated parking space for cars and two-wheelers right in front of the hotel.",
      icon: "car",
    },
    {
      title: "4.9★ Front-Office Hospitality",
      detail:
        "Polite, helpful reception & housekeeping team praised by name across 66 Google reviews.",
      icon: "bell",
    },
  ],
  includedList: [
    "Newly constructed, spotless AC rooms (Deluxe King, Triple & 4-Bed Family)",
    "Side sea-view dining lounge & complimentary breakfast rate plans",
    "Glass-railing balconies with outdoor chairs & tables (select rooms)",
    "Split AC, ceiling fan, circular LED cove lighting & flat-screen TV",
    "In-room electric kettle, Tata Tea Premium, mugs & packaged water",
    "Modern tiled en-suite bathrooms with rain shower & fresh white towels",
    "Dedicated car and bike parking right in front of the hotel",
    "Lift access, 24/7 front office & warm family-friendly hospitality",
    "Quiet Baliapanda location near Sagar Vihar & New Marine Drive Rd",
  ],
  transparentPolicies: [
    {
      label: "Check-in / Check-out",
      value: "10:00 AM Check-in · 8:00 AM Check-out (flexible on availability)",
    },
    {
      label: "Breakfast & Dining",
      value: "Free breakfast rate plans & fresh on-site dining available",
    },
    {
      label: "Parking",
      value: "Dedicated car & bike parking right in front of the hotel",
    },
    {
      label: "Google Rating",
      value: "4.9★ / 5.0 from 66 verified reviews (57 five-star, 9 four-star)",
    },
    {
      label: "Direct Inquiry",
      value: "Call or WhatsApp +91 82748 81279 for best direct room tariffs",
    },
  ],
};

export const REVIEWS: GuestReview[] = [
  {
    author: "Bighnesh Nayak",
    rating: 5,
    dateText: "a week ago",
    tripType: "Verified Guest · 3 Photos",
    highlights: ["Sea-view dining", "Clean rooms", "Front parking"],
    quote:
      "Very good support and behaviour of staffs. Dining is having great view of beach from side and also some room have side view of beach as well. Neat and clean room for stay. Have parking for car and bike at front of the hotel.",
  },
  {
    author: "orgenza official",
    badge: "Local Guide",
    rating: 5,
    dateText: "2 weeks ago",
    tripType: "Verified Guest",
    highlights: ["Polite staff", "Warm hospitality", "Comfortable stay"],
    quote:
      "We had a wonderful stay at this hotel! The overall experience was excellent, and the staff was very polite, friendly, and helpful. A special thanks to Dipali Ma’am and HK Tapu for outstanding hospitality, warm behaviour, and excellent service. Highly recommended!",
  },
  {
    author: "Abhik Chowdhury",
    rating: 5,
    dateText: "a month ago",
    tripType: "Verified Guest · 2 Photos",
    highlights: ["Newly constructed", "Best price", "Great staff"],
    quote:
      "Had a great stay at this newly constructed hotel, great behaviour by the staff team as well. Special mention to Mr Jajat, great guy... great stay at the best price.",
  },
  {
    author: "Prachi Doshi",
    badge: "Local Guide",
    rating: 5,
    dateText: "2 weeks ago",
    tripType: "Temple Visit · Family",
    highlights: ["Jagannath Darshan", "Timely food", "Supportive team"],
    quote:
      "Our stay was really comfortable, we came here during Diwali vacations for the darshan of Jagannath Puri. We are really thankful for the hotel staff for the support, especially Savitri and Lucy for arranging our food on time.",
  },
  {
    author: "kalpika khude",
    rating: 5,
    dateText: "5 days ago",
    tripType: "Rooms 5 · Service 5 · Location 5",
    quote:
      "Very nice hotel and kind receptionist named Dipali. Those who want to visit Puri, this is a nice choice.",
  },
  {
    author: "tapas mondal",
    rating: 5,
    dateText: "a month ago",
    tripType: "Verified Guest",
    quote:
      "Hotel very clean and excellent stay. The rooms were clean, comfortable and well maintained. The staff were very polite and helpful, specially front office staff. Overall a great experience — thank you Hotel Shyam Beach Inn.",
  },
];

export const LANDMARKS: LandmarkItem[] = [
  {
    name: "Golden Beach (Puri Sea Beach)",
    distance: "100 m",
    travelTime: "1–2 min walk",
    description:
      "Quiet, clean coastal stretch right off New Marine Drive Road near Sagar Vihar, ideal for morning walks by the Bay of Bengal.",
    image: "/images/attractions/golden-beach-puri.jpg",
    imageAlt:
      "Golden Beach shoreline and Bay of Bengal waves near Shyam Beach Inn Puri",
  },
  {
    name: "Puri Lighthouse",
    distance: "450 m",
    travelTime: "5 min walk",
    description:
      "Iconic Baliapanda coastal landmark along New Marine Drive offering breezy evening walks and sunset views over Puri Beach.",
    image: "/images/attractions/puri-lighthouse.jpg",
    imageAlt:
      "Puri Lighthouse in Baliapanda along the Bay of Bengal coast in Puri, Odisha",
  },
  {
    name: "Swargadwar Sea Beach & Market",
    distance: "2.2 km",
    travelTime: "6–8 min auto",
    description:
      "Vibrant beachfront promenade known for evening markets, local Odisha handicrafts, traditional sweets, and coastal atmosphere.",
    image: "/images/attractions/swargadwar-beach-puri.jpg",
    imageAlt:
      "Swargadwar Sea Beach coastal promenade in Puri, Odisha at sunset",
  },
  {
    name: "Shree Jagannatha Temple Puri",
    distance: "3.2 km",
    travelTime: "10–12 min auto",
    description:
      "Sacred 12th-century Char Dham pilgrimage shrine in the heart of Puri, easily accessible by auto-rickshaw from our front gate.",
    image: "/images/attractions/shree-jagannath-temple-puri.jpg",
    imageAlt:
      "Historic Shree Jagannatha Temple spire in Puri, Odisha",
  },
  {
    name: "Puri Railway Station",
    distance: "5.2 km",
    travelTime: "15 min drive",
    description:
      "Convenient auto-rickshaw and cab connectivity directly to Baliapanda Housing Board Colony along New Marine Drive Road.",
    image: "/images/attractions/puri-railway-station.jpg",
    imageAlt:
      "Puri Railway Station heritage terminal exterior in Puri, Odisha",
  },
  {
    name: "Biju Patnaik Intl. Airport (BBI)",
    distance: "62 km",
    travelTime: "1 hr 30 min drive",
    description:
      "Smooth expressway and coastal drive from Bhubaneswar Airport straight to C1, New Marine Drive Road in Puri.",
    image: "/images/attractions/puri-coastal-highway.jpg",
    imageAlt:
      "Palm-lined coastal highway route connecting Bhubaneswar to New Marine Drive Puri",
  },
];

export const HOME_FAQS: FaqItem[] = [
  {
    question: "Where is Shyam Beach Inn located?",
    answer:
      "Shyam Beach Inn is located at C1, New Marine Drive Road, Near Sagar Vihar, Baliapanda Housing Board Colony, Puri, Odisha – 752001 (Google Maps Plus Code: QRQ2+6F Sipasurubili, Odisha) — just a 1–2 minute walk (~100 metres) from Golden Beach.",
  },
  {
    question: "What room categories are available at Shyam Beach Inn?",
    answer:
      "We offer five verified AC room categories: Deluxe King Rooms (starting from ₹2,037/night), Executive Balcony Deluxe Rooms with glass-railing balconies, Side Sea-View Deluxe AC Rooms, Triple Family AC Rooms (1 double bed + 1 single bed), and spacious 4-Bed Family Suites (two full double beds).",
  },
  {
    question: "Does the hotel provide parking?",
    answer:
      "Yes, Shyam Beach Inn provides dedicated parking space for both cars and two-wheelers right in front of the hotel entrance on New Marine Drive Road.",
  },
  {
    question: "What facilities are available in the rooms?",
    answer:
      "All rooms are newly constructed and equipped with split air conditioning, ceiling fans, flat-screen TVs, circular LED cove lighting, wardrobes, loveseat seating, an electric tea/coffee kettle tray with packaged drinking water, and modern tiled en-suite bathrooms with rain showers and fresh towels. Select rooms also feature private glass balconies and side beach views, and complimentary breakfast rate plans are available.",
  },
  {
    question: "How can guests contact the hotel?",
    answer:
      "Guests can call our 24/7 front-office desk directly at +91 82748 81279, chat with us instantly on WhatsApp at +91 82748 81279, or send an online enquiry through our Contact page.",
  },
  {
    question: "How can guests make a booking at Shyam Beach Inn?",
    answer:
      "You can book directly by clicking 'Book Your Stay' or 'Enquire Now' on our website to submit your check-in dates and room preference, or by calling / messaging our reception desk on WhatsApp at +91 82748 81279 for live availability and best direct seasonal tariffs. Standard check-in is 10:00 AM and check-out is 8:00 AM.",
  },
  {
    question: "How far is Shyam Beach Inn from Shree Jagannath Temple and Puri Railway Station?",
    answer:
      "Golden Beach is a 1–2 minute walk (100 m), Puri Lighthouse is 450 m away (5 min walk), Swargadwar Beach is 2.2 km (6–8 minutes by auto), Shree Jagannatha Temple is 3.2 km (10–12 minutes by auto), and Puri Railway Station is 5.2 km (about 15 minutes by road).",
  },
];

export const ABOUT_FAQS: FaqItem[] = [
  {
    question: "How close is Shyam Beach Inn to Golden Beach and Sagar Vihar?",
    answer:
      "Shyam Beach Inn sits at C1, New Marine Drive Road near Sagar Vihar in Baliapanda Housing Board Colony, Sipasurubili, Puri — just 100 metres (a 1–2 minute walk) from Golden Beach.",
  },
  {
    question: "What are the check-in, check-out, and breakfast options?",
    answer:
      "Standard check-in is 10:00 AM and check-out is 8:00 AM (early check-in or late check-out subject to room availability). Guests can choose room-only tariffs or free-breakfast rate plans served fresh at our Sea-View Dining Lounge.",
  },
  {
    question: "Does the property offer front car and two-wheeler parking?",
    answer:
      "Yes — dedicated parking space for both cars and bikes is available right in front of Shyam Beach Inn for hassle-free temple and beach trips.",
  },
  {
    question: "Is Shyam Beach Inn suitable for families visiting Shree Jagannath Temple?",
    answer:
      "Yes. Rated 4.9★ across 66 verified Google reviews, the hotel is especially popular with families and pilgrims for spotless newly built AC rooms, Triple (3-Bed) and 4-Bed Family Suites, timely meals, and a 10–12 minute auto ride (~3.2 km) to Shree Jagannatha Temple.",
  },
];

export const ROOM_FAQS: FaqItem[] = [
  {
    question: "Are the rooms at Shyam Beach Inn newly constructed?",
    answer:
      "Yes — Shyam Beach Inn is a newly built property featuring modern marble accent walls, circular LED cove ceilings, split AC units, flat-screen TVs, electric kettles with Tata Tea & water bottles, and sparkling rain-shower bathrooms.",
  },
  {
    question: "Do you have rooms for 3 or 4 family members?",
    answer:
      "Yes. Our Triple Family AC Room has 1 double bed + 1 single bed (ideal for 3 adults or parents with kids), and our 4-Bed Family Suite features two full double beds accommodating 4–5 guests comfortably.",
  },
  {
    question: "Which rooms have balconies or sea views?",
    answer:
      "Our Executive Balcony Deluxe Rooms feature glass-railing balconies with chairs and tables, while upper-floor Side Sea-View Deluxe Rooms and our dining lounge offer views looking out toward Golden Beach and the Bay of Bengal.",
  },
  {
    question: "Is breakfast included in the room tariff?",
    answer:
      "Both room-only and free-breakfast rate plans are available (starting from ₹2,037/night depending on season and occupancy). Ask our reception desk on WhatsApp for today's best direct breakfast-inclusive rate.",
  },
];

export const ABOUT_FAQS: FaqItem[] = [
  {
    question: "Where is Shyam Beach Inn located?",
    answer:
      "Shyam Beach Inn is located at C1, New Marine Drive Road, Near Sagar Vihar, Baliapanda Housing Board Colony, Puri, Odisha – 752001 (Google Maps Plus Code: QRQ2+6F Sipasurubili, Odisha) — approximately 100 metres (a 1–2 minute walk) from Golden Beach.",
  },
  {
    question: "What accommodation options are available?",
    answer:
      "We offer five verified AC room categories: Deluxe King Rooms (starting from ₹2,037/night), Executive Balcony Deluxe Rooms with private glass-railing balconies, Side Sea-View Deluxe AC Rooms, Triple Family AC Rooms (1 double bed + 1 single bed), and spacious 4-Bed Family Suites (two full double beds).",
  },
  {
    question: "What amenities does the hotel provide?",
    answer:
      "Shyam Beach Inn provides newly constructed AC rooms with flat-screen TVs, ceiling fans, circular LED cove lighting, wardrobes, loveseat seating, in-room electric tea/coffee kettle trays with packaged drinking water, modern rain-shower en-suite bathrooms, lift access, 24/7 front-desk assistance, dedicated front parking, and an on-site dining lounge with side beach views and complimentary breakfast rate options.",
  },
  {
    question: "Is parking available?",
    answer:
      "Yes, dedicated parking space for both cars and two-wheelers is available right in front of the hotel entrance on New Marine Drive Road.",
  },
  {
    question: "How can I contact the hotel?",
    answer:
      "You can call our 24/7 reception desk directly at +91 82748 81279, message us on WhatsApp at +91 82748 81279, or submit an online enquiry through our Contact page.",
  },
  {
    question: "How can I enquire about room availability?",
    answer:
      "Click 'Enquire Now' or 'Book Direct' anywhere on shyambeachinn.com to share your preferred dates, guest count, and room category, or call / WhatsApp +91 82748 81279 for immediate availability and seasonal direct tariffs.",
  },
  {
    question: "How can I find the hotel on Google Maps?",
    answer:
      "Search 'Shyam Beach Inn Puri' or enter Plus Code 'QRQ2+6F Sipasurubili, Odisha' (Coordinates: 19.7880892, 85.8012439) in Google Maps for turn-by-turn directions directly to our gate near Sagar Vihar in Baliapanda.",
  },
];

export const GALLERY_FAQS: FaqItem[] = [
  {
    question: "Are the photos in the Shyam Beach Inn gallery authentic?",
    answer:
      "Yes — all 18 property photographs in our gallery are authentic Google Business Profile photos showcasing our actual illuminated facade, modern reception lobby, Deluxe King and Family AC rooms, rain-shower bathrooms, tea/coffee stations, and side views of Golden Beach.",
  },
  {
    question: "Which room categories are featured in the photo gallery?",
    answer:
      "You can view real interiors of our Deluxe King Room (Blue-Gold Marble), Executive Balcony Deluxe Room, Side Sea-View Deluxe AC Room, Triple Family AC Room (3-Bed), and 4-Bed Family Suite (Twin Double Beds).",
  },
  {
    question: "Can I see the sea-view dining area and balconies before booking?",
    answer:
      "Yes, filter by 'Sea View' or 'Dining' in the gallery above to inspect our side sea-view dining lounge, upper-floor Golden Beach windows, and glass-railing night balconies.",
  },
  {
    question: "How can I book a specific room shown in the gallery?",
    answer:
      "Click 'Book Stay' inside any photo preview or call/WhatsApp our reception desk at +91 82748 81279 to request availability for your preferred room category.",
  },
];

export const CONTACT_FAQS: FaqItem[] = [
  {
    question: "What is the exact address and Google Maps Plus Code for Shyam Beach Inn?",
    answer:
      "C1, New Marine Drive Rd, near Sagar Vihar, Baliapanda Housing Board Colony, Sipasurubili, Odisha 752001. Plus Code: QRQ2+6F Sipasurubili, Odisha (Coordinates: 19.7880892, 85.8012439).",
  },
  {
    question: "How do I reach Shyam Beach Inn from Puri Railway Station or Bhubaneswar Airport?",
    answer:
      "From Puri Railway Station (5.2 km, ~15 min), take an auto or cab toward New Marine Drive Road / Baliapanda near Sagar Vihar. From Bhubaneswar Airport (BBI, ~1 hr 30 min), direct taxis bring you straight to our front gate.",
  },
  {
    question: "Is car and bike parking available at the hotel?",
    answer:
      "Yes, dedicated parking space for both cars and bikes is available right in front of Shyam Beach Inn.",
  },
];

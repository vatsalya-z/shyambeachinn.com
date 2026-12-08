export type SearchIntent =
  | "Informational"
  | "Navigational"
  | "Commercial Investigation"
  | "Transactional"
  | "Local Search";

export interface PageKeywordEntry {
  path: string;
  pageName: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  longTailKeywords: string[];
  questionKeywords: string[];
  searchIntent: SearchIntent[];
  targetAudience: string;
  semanticEntities: string[];
  internalLinkingTargets: string[];
  seoTitle: string;
  metaDescription: string;
}

/**
 * Proposed keyword targets & semantic mapping per indexable route.
 * Note: Search volumes and ranking estimates are intentionally omitted
 * where live Google Keyword Planner / Search Console data is not connected.
 */
export const KEYWORD_MAP: Record<string, PageKeywordEntry> = {
  "/": {
    path: "/",
    pageName: "Home",
    primaryKeyword: "hotel near Golden Beach Puri",
    secondaryKeywords: [
      "Shyam Beach Inn Puri",
      "hotel on New Marine Drive Road Puri",
      "beachside hotel in Baliapanda Puri",
      "boutique hotel in Puri Odisha",
    ],
    longTailKeywords: [
      "newly constructed AC hotel near Golden Beach Puri",
      "4.9 rated family hotel near Sagar Vihar Puri",
      "hotel near Shree Jagannath Temple and Puri Sea Beach",
    ],
    questionKeywords: [
      "How far is Shyam Beach Inn from Golden Beach Puri?",
      "What are the check-in and check-out timings at Shyam Beach Inn?",
      "Does Shyam Beach Inn Puri have front parking and breakfast?",
    ],
    searchIntent: ["Transactional", "Local Search", "Navigational"],
    targetAudience:
      "Families, couples, and Jagannath Temple pilgrims booking a clean beachside AC stay in Puri",
    semanticEntities: [
      "Shyam Beach Inn",
      "Golden Beach Puri",
      "New Marine Drive Road",
      "Baliapanda Housing Board Colony",
      "Sagar Vihar",
      "Shree Jagannatha Temple",
      "Sipasurubili, Odisha 752001",
    ],
    internalLinkingTargets: ["/rooms", "/about", "/gallery", "/contact"],
    seoTitle:
      "Shyam Beach Inn Puri | Boutique Hotel Near Golden Beach & New Marine Drive",
    metaDescription:
      "Stay at Shyam Beach Inn Puri (4.9★ Google rated) at C1, New Marine Drive Rd near Golden Beach & Sagar Vihar. Spotless AC rooms from ₹2,037/night, sea-view dining & front parking. Call +91 96800 62522.",
  },
  "/rooms": {
    path: "/rooms",
    pageName: "Rooms & Suites",
    primaryKeyword: "AC rooms and family suites in Puri",
    secondaryKeywords: [
      "Deluxe King room near Puri Beach",
      "balcony hotel room in Puri",
      "4-bed family suite in Puri",
      "side sea-view room Puri",
    ],
    longTailKeywords: [
      "3-bed and 4-bed family AC rooms near Golden Beach Puri",
      "affordable newly built hotel rooms in Puri from 2037",
      "hotel room with glass balcony on New Marine Drive Puri",
    ],
    questionKeywords: [
      "What is the starting room tariff at Shyam Beach Inn Puri?",
      "Do you offer 3-bed and 4-bed family suites in Puri?",
      "Which rooms at Shyam Beach Inn have a balcony or side sea view?",
    ],
    searchIntent: ["Commercial Investigation", "Transactional"],
    targetAudience:
      "Travelers comparing room categories, bed configurations, views, and nightly tariffs before booking",
    semanticEntities: [
      "Deluxe King Room",
      "Executive Balcony Deluxe Room",
      "Side Sea-View Deluxe AC Room",
      "Triple Family AC Room",
      "4-Bed Family Suite",
      "Split AC",
      "Rain Shower",
    ],
    internalLinkingTargets: ["/", "/gallery", "/about", "/contact"],
    seoTitle: "AC Rooms, Balcony Stays & 4-Bed Family Suites in Puri",
    metaDescription:
      "Compare newly built Deluxe King Rooms (from ₹2,037/night), Executive Balcony Rooms, Side Sea-View AC Rooms & 3/4-Bed Family Suites at Shyam Beach Inn Puri. Book direct on +91 96800 62522.",
  },
  "/about": {
    path: "/about",
    pageName: "About & Amenities",
    primaryKeyword: "newly constructed hotel in Baliapanda Puri",
    secondaryKeywords: [
      "Shyam Beach Inn amenities",
      "hotel with sea-view dining in Puri",
      "hotel with front car parking in Puri",
      "hospitality near Sagar Vihar Puri",
    ],
    longTailKeywords: [
      "clean newly built hotel near Puri Lighthouse and Golden Beach",
      "family-friendly hotel in Puri with complimentary breakfast options",
      "top rated boutique stay in Sipasurubili Puri Odisha",
    ],
    questionKeywords: [
      "When was Shyam Beach Inn Puri constructed and what is its Google rating?",
      "What dining and parking amenities are available at Shyam Beach Inn?",
      "How far is Shyam Beach Inn from Puri Railway Station and Jagannath Temple?",
    ],
    searchIntent: ["Informational", "Commercial Investigation", "Local Search"],
    targetAudience:
      "Prospective guests evaluating cleanliness, hospitality, dining, parking, and proximity to Puri landmarks",
    semanticEntities: [
      "Sea-View Dining Lounge",
      "Puri Lighthouse",
      "Swargadwar Beach",
      "Puri Railway Station",
      "Biju Patnaik International Airport",
    ],
    internalLinkingTargets: ["/", "/rooms", "/gallery", "/contact"],
    seoTitle: "About Shyam Beach Inn Puri | Amenities, Dining & Location Advantage",
    metaDescription:
      "Discover why guests rate Shyam Beach Inn 4.9★ on Google: newly built AC rooms, Sea-View Dining Lounge, dedicated front car & bike parking, and 1–2 min walk to Golden Beach, Puri.",
  },
  "/gallery": {
    path: "/gallery",
    pageName: "Photo Gallery",
    primaryKeyword: "Shyam Beach Inn Puri photos",
    secondaryKeywords: [
      "Shyam Beach Inn room photos",
      "Puri beach hotel interior gallery",
      "Golden Beach view hotel photos Puri",
    ],
    longTailKeywords: [
      "verified Google Business Profile photos of Shyam Beach Inn Puri",
      "photos of glass balcony rooms and sea-view dining in Puri",
    ],
    questionKeywords: [
      "Are the photos on Shyam Beach Inn website verified from Google Business Profile?",
      "How do the Deluxe King and 4-Bed Family Suite rooms look inside?",
    ],
    searchIntent: ["Commercial Investigation", "Informational"],
    targetAudience:
      "Visual researchers verifying real room cleanliness, lobby, balcony, and coastal views before booking",
    semanticEntities: [
      "Google Business Profile Photos",
      "Illuminated Hotel Facade",
      "Marble Accent Wall",
      "Glass-Railing Balcony",
      "Reception Lobby",
    ],
    internalLinkingTargets: ["/", "/rooms", "/about", "/contact"],
    seoTitle: "Photo Gallery | Verified Rooms, Balconies & Sea Views",
    metaDescription:
      "Browse 18 verified Google Business Profile photographs of Shyam Beach Inn Puri — illuminated facade, Deluxe & 4-Bed Family AC rooms, glass balconies, dining lounge, and Golden Beach views.",
  },
  "/contact": {
    path: "/contact",
    pageName: "Contact & Directions",
    primaryKeyword: "Shyam Beach Inn Puri contact number and address",
    secondaryKeywords: [
      "Shyam Beach Inn New Marine Drive Rd directions",
      "book hotel in Puri by phone or WhatsApp",
      "Baliapanda Housing Board Colony hotel map",
    ],
    longTailKeywords: [
      "how to reach Shyam Beach Inn from Puri Railway Station",
      "direct WhatsApp booking number for Shyam Beach Inn Puri",
    ],
    questionKeywords: [
      "What is the phone and WhatsApp number for Shyam Beach Inn Puri?",
      "What is the exact address and Plus Code of Shyam Beach Inn?",
      "How do I reach Shyam Beach Inn from Bhubaneswar Airport or Puri Station?",
    ],
    searchIntent: ["Navigational", "Local Search", "Transactional"],
    targetAudience:
      "Guests ready to book directly, request directions on Google Maps, or contact the 24/7 front desk",
    semanticEntities: [
      "+91 96800 62522",
      "QRQ2+6F Sipasurubili, Odisha",
      "C1, New Marine Drive Rd",
      "Google Maps Directions",
    ],
    internalLinkingTargets: ["/", "/rooms", "/about", "/gallery"],
    seoTitle: "Contact, Phone (+91 96800 62522) & Google Maps Directions",
    metaDescription:
      "Reach Shyam Beach Inn Puri 24/7 on +91 96800 62522 (Call & WhatsApp). Address: C1, New Marine Drive Rd, near Sagar Vihar, Baliapanda, Puri 752001 (Plus Code: QRQ2+6F). View map & directions.",
  },
};

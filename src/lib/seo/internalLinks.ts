export interface InternalLinkItem {
  href: string;
  title: string;
  description: string;
  anchorLabel: string;
  badge: string;
}

/**
 * Silo architecture & contextual internal link map connecting every public page.
 * Parent hub: `/` -> Child pages: `/rooms`, `/about`, `/gallery`, `/contact`.
 */
export const SILO_PAGES: Record<string, InternalLinkItem> = {
  "/": {
    href: "/",
    title: "Shyam Beach Inn Home",
    description:
      "Explore our 4.9★ newly constructed beachside stay steps from Golden Beach on New Marine Drive Road.",
    anchorLabel: "Visit Home Overview",
    badge: "Main Hub",
  },
  "/rooms": {
    href: "/rooms",
    title: "Rooms & Family Suites",
    description:
      "Compare Deluxe King, Executive Balcony, Side Sea-View, and 3/4-Bed Family AC rooms from ₹2,037/night.",
    anchorLabel: "Compare Room Categories",
    badge: "Accommodation",
  },
  "/about": {
    href: "/about",
    title: "About, Dining & Amenities",
    description:
      "See our Sea-View Dining Lounge, dedicated front parking, hospitality standards, and Puri landmark distances.",
    anchorLabel: "Explore Amenities & Story",
    badge: "Hotel Guide",
  },
  "/gallery": {
    href: "/gallery",
    title: "Verified Photo Gallery",
    description:
      "View 18 authentic Google Business Profile photos of our rooms, glass balconies, facade, and sea views.",
    anchorLabel: "Browse Property Photos",
    badge: "18 GMB Photos",
  },
  "/contact": {
    href: "/contact",
    title: "Contact & Google Maps",
    description:
      "Call or WhatsApp +91 82748 81279, send a direct booking enquiry, or open Google Maps directions.",
    anchorLabel: "Get Directions & Contact",
    badge: "24/7 Front Desk",
  },
};

const PAGE_RELATIONS: Record<string, string[]> = {
  "/": ["/rooms", "/about", "/gallery", "/contact"],
  "/rooms": ["/gallery", "/about", "/contact"],
  "/about": ["/rooms", "/gallery", "/contact"],
  "/gallery": ["/rooms", "/about", "/contact"],
  "/contact": ["/rooms", "/about", "/gallery"],
};

export function getRelatedPages(currentPath: string): InternalLinkItem[] {
  const targets = PAGE_RELATIONS[currentPath] ?? ["/rooms", "/about", "/contact"];
  return targets.map((path) => SILO_PAGES[path]).filter(Boolean);
}

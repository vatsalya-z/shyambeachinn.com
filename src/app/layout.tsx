import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { HOTEL } from "@/data/hotel";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { BookingProvider } from "@/components/booking/BookingProvider";
import { Navbar } from "@/components/shell/Navbar";
import { MobileBottomNav } from "@/components/shell/MobileBottomNav";
import { FloatingCta } from "@/components/shell/FloatingCta";
import { Footer } from "@/components/shell/Footer";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#0B2239",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  metadataBase: new URL(HOTEL.domain),
  title: {
    default: "Hotel Dreamland Puri | Seafront Hotel on Golden Beach, New Marine Drive Rd",
    template: "%s | Hotel Dreamland Puri",
  },
  description:
    "Stay directly across Golden Beach at Hotel Dreamland Puri (New Marine Drive Rd, Baliapanda). Sea-view balcony rooms, Bay View Multicuisine Restaurant with authentic Bengali food, 3 km from Shree Jagannath Temple. Call 083192 27897.",
  keywords: [
    "Hotel Dreamland Puri",
    "shyambeachinn.com",
    "hotels in Puri near Golden Beach",
    "sea view hotel in Puri",
    "New Marine Drive Road Puri hotel",
    "Baliapanda Puri hotels",
    "Bengali food hotel in Puri",
    "hotels near Shree Jagannath Temple Puri",
  ],
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [
      { url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: HOTEL.domain,
    siteName: HOTEL.name,
    title: "Hotel Dreamland Puri | Seafront Rooms & Bay View Restaurant",
    description:
      "Across from Golden Beach on New Marine Drive Rd, Puri. 3.9★ from 1,285 Google reviews. Book sea-view balcony rooms & authentic Bengali dining directly.",
    images: [
      {
        url: "/images/exterior/hero-dusk-facade.jpg",
        width: 1024,
        height: 768,
        alt: "Hotel Dreamland Puri illuminated facade at dusk",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Hotel Dreamland Puri | Seafront Hotel on Golden Beach",
    description:
      "Sea-view rooms, authentic Bengali thalis at Bay View Restaurant, 3 km from Jagannath Temple. Direct booking: 083192 27897.",
    images: ["/images/exterior/hero-dusk-facade.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${cormorant.variable} ${jakarta.variable} h-full antialiased`}
    >
      <body
        suppressHydrationWarning
        className="min-h-full flex flex-col bg-[#FAF8F4] text-[#12202E]"
      >
        <MotionProvider>
          <BookingProvider>
            <Navbar />
            <main className="flex-1 overflow-x-clip">{children}</main>
            <Footer />
            <FloatingCta />
            <MobileBottomNav />
          </BookingProvider>
        </MotionProvider>
      </body>
    </html>
  );
}

import React from "react";
import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { HOTEL } from "@/data/hotel";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { BookingProvider } from "@/components/booking/BookingProvider";
import { Navbar } from "@/components/shell/Navbar";
import { MobileBottomNav } from "@/components/shell/MobileBottomNav";
import { FloatingCta } from "@/components/shell/FloatingCta";
import { StickyAvailabilityBar } from "@/components/shell/StickyAvailabilityBar";
import { Footer } from "@/components/shell/Footer";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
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
    default: "Shyam Beach Inn | Boutique Hotel Near Golden Beach, New Marine Drive Rd, Puri",
    template: "%s | Shyam Beach Inn Puri",
  },
  description:
    "Rated 4.9★ on Google (66 reviews). Stay at newly constructed Shyam Beach Inn, C1, New Marine Drive Rd, near Sagar Vihar, Baliapanda, Puri. Spotless AC rooms, glass balconies, side sea-view dining & free breakfast options. Call +91 96800 62522.",
  keywords: [
    "Shyam Beach Inn",
    "Shyam Beach Inn Puri",
    "Hotel in Puri Odisha",
    "Hotel near Puri Beach",
    "Hotel near New Marine Drive Puri",
    "Accommodation in Puri",
    "hotels in Puri near Golden Beach",
    "Baliapanda Housing Board Colony hotel",
    "hotels near Shree Jagannath Temple Puri",
  ],
  alternates: {
    canonical: "/",
    languages: {
      "en-IN": "/",
      "x-default": "/",
    },
  },
  verification: {
    google:
      process.env.NEXT_PUBLIC_GSC_VERIFICATION ||
      process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ||
      "QKX28rKXs-D2mz2obylYV_DsLfCelKJWQlfjDpaX0uw",
    other:
      process.env.NEXT_PUBLIC_BING_VERIFICATION ||
      process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION
        ? {
            "msvalidate.01": (process.env.NEXT_PUBLIC_BING_VERIFICATION ||
              process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION)!,
          }
        : undefined,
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
    title: "Shyam Beach Inn Puri | 4.9★ Newly Built Beachside Hotel",
    description:
      "C1, New Marine Drive Rd, near Sagar Vihar, Baliapanda, Puri. 4.9★ from 66 Google reviews. Clean designer AC rooms from ₹2,037/night, front parking & sea-view dining.",
    images: [
      {
        url: "/images/exterior/night-facade-signboard.jpg",
        width: 1600,
        height: 900,
        alt: "Shyam Beach Inn illuminated evening facade and signboard in Baliapanda, Puri",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Shyam Beach Inn | 4.9★ Coastal Hotel on New Marine Drive Rd, Puri",
    description:
      "Newly built spotless AC rooms near Golden Beach & Sagar Vihar, Puri. Free breakfast options & front car/bike parking. Call +91 96800 62522.",
    images: ["/images/exterior/night-facade-signboard.jpg"],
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
  const gaId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
  const gtmId = process.env.NEXT_PUBLIC_GTM_ID || "GTM-NJRV6VC7";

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
        <Script
          id="gtm-loader"
          src={`https://www.googletagmanager.com/gtm.js?id=${gtmId}`}
          strategy="afterInteractive"
        />
        <Script id="gtm-datalayer" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date());`}
        </Script>
        {gaId ? (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
              strategy="afterInteractive"
            />
            <Script id="ga4-init" strategy="afterInteractive">
              {`window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', '${gaId}');`}
            </Script>
          </>
        ) : null}
        <MotionProvider>
          <BookingProvider>
            <Navbar />
            <main className="flex-1 overflow-x-clip">{children}</main>
            <Footer />
            <StickyAvailabilityBar />
            <FloatingCta />
            <MobileBottomNav />
          </BookingProvider>
        </MotionProvider>
      </body>
    </html>
  );
}

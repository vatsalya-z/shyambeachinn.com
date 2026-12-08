import type { Metadata } from "next";
import Link from "next/link";
import { IoArrowBack, IoCall, IoHome } from "react-icons/io5";
import { HOTEL } from "@/data/hotel";

export const metadata: Metadata = {
  title: "Page Not Found",
  description:
    "The page you requested could not be found. Return to Shyam Beach Inn Puri to explore rooms, gallery photos, and direct bookings.",
  robots: {
    index: false,
    follow: true,
  },
};

export default function NotFound() {
  return (
    <section className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-20 text-center">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0F6D72]">
        404 · Page Not Found
      </p>
      <h1 className="mt-3 font-display text-4xl sm:text-5xl font-bold text-[#0B2239]">
        We Could Not Find That Page
      </h1>
      <p className="mt-4 text-sm sm:text-base text-[#526273] leading-relaxed">
        The link may have moved or been mistyped. Explore Shyam Beach Inn Puri rooms, verified photos, or contact our reception desk directly.
      </p>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/"
          className="inline-flex h-11 items-center gap-2 rounded-2xl bg-[#0B2239] px-5 text-sm font-semibold text-white hover:bg-[#0F6D72] transition"
        >
          <IoHome className="h-4 w-4 text-[#C9973E]" />
          Back to Home
        </Link>
        <Link
          href="/rooms"
          className="inline-flex h-11 items-center gap-2 rounded-2xl border border-[#E7E1D6] bg-white px-5 text-sm font-semibold text-[#0B2239] hover:border-[#0F6D72] transition"
        >
          Explore Rooms
        </Link>
        <Link
          href="/gallery"
          className="inline-flex h-11 items-center gap-2 rounded-2xl border border-[#E7E1D6] bg-white px-5 text-sm font-semibold text-[#0B2239] hover:border-[#0F6D72] transition"
        >
          Photo Gallery
        </Link>
        <Link
          href="/contact"
          className="inline-flex h-11 items-center gap-2 rounded-2xl border border-[#E7E1D6] bg-white px-5 text-sm font-semibold text-[#0B2239] hover:border-[#0F6D72] transition"
        >
          <IoArrowBack className="h-4 w-4 text-[#0F6D72]" />
          Contact &amp; Map
        </Link>
        <a
          href={HOTEL.phoneHref}
          className="inline-flex h-11 items-center gap-2 rounded-2xl bg-[#0F6D72] px-5 text-sm font-semibold text-white hover:bg-[#0B2239] transition"
        >
          <IoCall className="h-4 w-4" />
          Call {HOTEL.phoneDisplay}
        </a>
      </div>
    </section>
  );
}

"use client";

import React, { useId, useState } from "react";
import { FaCheckCircle, FaUsers, FaWhatsapp } from "react-icons/fa";
import {
  IoBed,
  IoCalendar,
  IoCall,
  IoPerson,
  IoSend,
} from "react-icons/io5";
import { HOTEL, ROOMS, getWhatsAppUrl } from "@/data/hotel";
import {
  trackContactClick,
  trackFormSubmit,
  trackGenerateLead,
} from "@/lib/analytics";

export function ContactForm() {
  const fieldId = useId();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [roomType, setRoomType] = useState(ROOMS[0].name);
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState("2 Adults");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<{
    referenceId: string;
    whatsappUrl: string;
  } | null>(null);

  const instantWhatsapp = getWhatsAppUrl(
    `Hello Shyam Beach Inn Puri,\nName: ${name.trim() || "Guest"}\nPhone: ${phone.trim() || "Not shared"}\nRoom: ${roomType}\nCheck-in: ${checkIn || "Flexible"}\nCheck-out: ${checkOut || "Flexible"}\nGuests: ${guests}${message.trim() ? `\nMessage: ${message.trim()}` : ""}`
  );

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (!name.trim() || phone.trim().length < 7) {
      setError("Please enter your full name and a valid mobile number.");
      return;
    }
    setSubmitting(true);
    let redirectUrl = instantWhatsapp;
    try {
      const res = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          phone: phone.trim(),
          roomType,
          checkIn,
          checkOut,
          guests,
          message: message.trim(),
        }),
      });
      const data = await res.json();
      if (res.ok && data.ok) {
        trackFormSubmit("contact_inquiry", roomType);
        trackGenerateLead("contact_form", roomType);
        redirectUrl = data.whatsappUrl || instantWhatsapp;
        setResult({
          referenceId: data.referenceId,
          whatsappUrl: redirectUrl,
        });
      } else {
        trackContactClick("whatsapp", "contact_form_fallback");
      }
    } catch {
      trackContactClick("whatsapp", "contact_form_fallback");
    } finally {
      setSubmitting(false);
    }

    window.location.assign(redirectUrl);
  }

  return (
    <div className="rounded-2xl sm:rounded-3xl bg-white border border-[#E7E1D6] border-t-4 border-t-[#0F6D72] p-5 sm:p-8 shadow-sm">
      <div className="text-center md:text-left">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0F6D72]/10 px-3 py-1 text-[10px] sm:text-xs font-semibold uppercase tracking-[0.15em] text-[#0F6D72]">
          Direct Booking &amp; Inquiry Form
        </span>
        <h2 className="mt-2.5 font-display text-2xl sm:text-3xl font-bold text-[#0B2239]">
          Send a Room or Family Stay Inquiry
        </h2>
        <p className="mt-1.5 text-xs sm:text-sm text-[#526273] leading-relaxed">
          Ask about Deluxe King rooms, glass-balcony rooms, 3/4-bed family suites, free breakfast plans, or front car &amp; bike parking.
        </p>
      </div>

      {result ? (
        <div className="mt-6 rounded-2xl bg-[#FAF8F4] border border-[#E7E1D6] p-5 sm:p-6 text-center space-y-4">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#0F6D72]/10 text-[#0F6D72]">
            <FaCheckCircle className="h-7 w-7" />
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#0F6D72]">
              Reference: {result.referenceId}
            </p>
            <h3 className="mt-1 font-display text-2xl font-bold text-[#0B2239]">
              Inquiry Received, {name}
            </h3>
            <p className="mt-2 text-xs sm:text-sm text-[#526273]">
              Tap below to send your inquiry straight to our reception desk on WhatsApp for immediate confirmation.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
            <a
              href={result.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full h-12 inline-flex items-center justify-center gap-2 rounded-2xl bg-[#25D366] hover:bg-[#1EB956] px-4 text-sm font-semibold text-white shadow-xs active:scale-[0.98] transition"
            >
              <FaWhatsapp className="h-4 w-4 text-white shrink-0" />
              <span>Confirm via WhatsApp</span>
            </a>
            <button
              type="button"
              onClick={() => setResult(null)}
              className="w-full h-12 inline-flex items-center justify-center rounded-2xl border border-[#E7E1D6] bg-white hover:border-[#0F6D72] px-4 text-sm font-semibold text-[#0B2239] active:scale-[0.98] transition cursor-pointer"
            >
              Send Another Inquiry
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
            <div>
              <label
                htmlFor={`${fieldId}-name`}
                className="flex items-center gap-1.5 text-xs font-semibold text-[#12202E] mb-1.5"
              >
                <IoPerson className="h-3.5 w-3.5 text-[#0F6D72]" aria-hidden="true" />
                <span>Guest Full Name *</span>
              </label>
              <input
                id={`${fieldId}-name`}
                name="name"
                type="text"
                autoComplete="name"
                required
                placeholder="Your full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full h-11 rounded-xl border border-[#E7E1D6] bg-[#FAF8F4] px-3.5 text-sm text-[#12202E] placeholder:text-[#526273]/60 focus:border-[#0F6D72] focus:bg-white focus:ring-2 focus:ring-[#0F6D72]/15 focus:outline-none transition"
              />
            </div>
            <div>
              <label
                htmlFor={`${fieldId}-phone`}
                className="flex items-center gap-1.5 text-xs font-semibold text-[#12202E] mb-1.5"
              >
                <IoCall className="h-3.5 w-3.5 text-[#0F6D72]" aria-hidden="true" />
                <span>Mobile / WhatsApp Number *</span>
              </label>
              <input
                id={`${fieldId}-phone`}
                name="phone"
                type="tel"
                autoComplete="tel"
                required
                placeholder="+91 98XXXXXXXX"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full h-11 rounded-xl border border-[#E7E1D6] bg-[#FAF8F4] px-3.5 text-sm text-[#12202E] placeholder:text-[#526273]/60 focus:border-[#0F6D72] focus:bg-white focus:ring-2 focus:ring-[#0F6D72]/15 focus:outline-none transition"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
            <div>
              <label
                htmlFor={`${fieldId}-room`}
                className="flex items-center gap-1.5 text-xs font-semibold text-[#12202E] mb-1.5"
              >
                <IoBed className="h-3.5 w-3.5 text-[#C9973E]" aria-hidden="true" />
                <span>Preferred Room Type</span>
              </label>
              <select
                id={`${fieldId}-room`}
                name="roomType"
                value={roomType}
                onChange={(e) => setRoomType(e.target.value)}
                className="w-full h-11 rounded-xl border border-[#E7E1D6] bg-[#FAF8F4] px-3.5 text-sm text-[#12202E] focus:border-[#0F6D72] focus:bg-white focus:ring-2 focus:ring-[#0F6D72]/15 focus:outline-none transition cursor-pointer"
              >
                {ROOMS.map((r) => (
                  <option key={r.slug} value={r.name}>
                    {r.name}
                  </option>
                ))}
                <option value="Multi-Room Family / Temple Group">
                  Multi-Room Family / Temple Group
                </option>
              </select>
            </div>
            <div>
              <label
                htmlFor={`${fieldId}-guests`}
                className="flex items-center gap-1.5 text-xs font-semibold text-[#12202E] mb-1.5"
              >
                <FaUsers className="h-3.5 w-3.5 text-[#0F6D72]" aria-hidden="true" />
                <span>Number of Guests</span>
              </label>
              <select
                id={`${fieldId}-guests`}
                name="guests"
                value={guests}
                onChange={(e) => setGuests(e.target.value)}
                className="w-full h-11 rounded-xl border border-[#E7E1D6] bg-[#FAF8F4] px-3.5 text-sm text-[#12202E] focus:border-[#0F6D72] focus:bg-white focus:ring-2 focus:ring-[#0F6D72]/15 focus:outline-none transition cursor-pointer"
              >
                <option>1 Adult</option>
                <option>2 Adults</option>
                <option>2 Adults + 1 Child</option>
                <option>3 Adults</option>
                <option>4 Guests (Family)</option>
                <option>5+ Guests (Group / Banquet)</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            <div>
              <label
                htmlFor={`${fieldId}-checkin`}
                className="flex items-center gap-1.5 text-xs font-semibold text-[#12202E] mb-1.5"
              >
                <IoCalendar className="h-3.5 w-3.5 text-[#0F6D72]" aria-hidden="true" />
                <span>Check-in Date</span>
              </label>
              <input
                id={`${fieldId}-checkin`}
                name="checkIn"
                type="date"
                value={checkIn}
                onChange={(e) => setCheckIn(e.target.value)}
                className="w-full h-11 rounded-xl border border-[#E7E1D6] bg-[#FAF8F4] px-3 text-sm text-[#12202E] focus:border-[#0F6D72] focus:bg-white focus:ring-2 focus:ring-[#0F6D72]/15 focus:outline-none transition"
              />
            </div>
            <div>
              <label
                htmlFor={`${fieldId}-checkout`}
                className="flex items-center gap-1.5 text-xs font-semibold text-[#12202E] mb-1.5"
              >
                <IoCalendar className="h-3.5 w-3.5 text-[#C9973E]" aria-hidden="true" />
                <span>Check-out Date</span>
              </label>
              <input
                id={`${fieldId}-checkout`}
                name="checkOut"
                type="date"
                value={checkOut}
                onChange={(e) => setCheckOut(e.target.value)}
                className="w-full h-11 rounded-xl border border-[#E7E1D6] bg-[#FAF8F4] px-3 text-sm text-[#12202E] focus:border-[#0F6D72] focus:bg-white focus:ring-2 focus:ring-[#0F6D72]/15 focus:outline-none transition"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor={`${fieldId}-message`}
              className="block text-xs font-semibold text-[#12202E] mb-1.5"
            >
              Special Requests / Train Arrival Time
            </label>
            <textarea
              id={`${fieldId}-message`}
              name="message"
              rows={3}
              placeholder="e.g., Need side sea-view room, glass balcony, free breakfast plan, or early train arrival..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full rounded-xl border border-[#E7E1D6] bg-[#FAF8F4] p-3.5 text-sm text-[#12202E] placeholder:text-[#526273]/60 focus:border-[#0F6D72] focus:bg-white focus:ring-2 focus:ring-[#0F6D72]/15 focus:outline-none transition"
            />
          </div>

          {error ? (
            <p className="rounded-xl bg-red-50 border border-red-200 px-3.5 py-2.5 text-xs text-red-700">
              {error}
            </p>
          ) : null}

          <div className="space-y-2.5 pt-2">
            <button
              type="submit"
              disabled={submitting}
              className="w-full h-12 inline-flex items-center justify-center gap-2 rounded-2xl bg-[#0B2239] px-6 text-sm font-semibold text-white shadow-xs hover:bg-[#0F6D72] disabled:opacity-60 active:scale-[0.98] transition cursor-pointer"
            >
              <IoSend className="h-4 w-4 text-[#C9973E] shrink-0" />
              <span>{submitting ? "Sending Inquiry..." : "Submit Direct Inquiry"}</span>
            </button>

            <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
              <a
                href={instantWhatsapp}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackContactClick("whatsapp", "contact_form")}
                className="w-full h-12 inline-flex items-center justify-center gap-2 rounded-2xl bg-[#25D366] hover:bg-[#1EB956] px-4 text-xs sm:text-sm font-semibold text-white shadow-xs active:scale-[0.98] transition"
              >
                <FaWhatsapp className="h-4 w-4 text-white shrink-0" />
                <span>WhatsApp Desk</span>
              </a>

              <a
                href={HOTEL.phoneHref}
                onClick={() => trackContactClick("phone", "contact_form")}
                className="w-full h-12 inline-flex items-center justify-center gap-2 rounded-2xl bg-[#0F6D72] hover:bg-[#0B2239] px-4 text-xs sm:text-sm font-semibold text-white shadow-xs active:scale-[0.98] transition"
              >
                <IoCall className="h-4 w-4 text-[#C9973E] shrink-0" />
                <span>Call Front Desk</span>
              </a>
            </div>
          </div>
        </form>
      )}
    </div>
  );
}

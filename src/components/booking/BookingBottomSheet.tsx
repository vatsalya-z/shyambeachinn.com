"use client";

import React, { useEffect, useId, useState } from "react";
import { FaCheckCircle, FaUsers, FaWhatsapp } from "react-icons/fa";
import { IoCalendar, IoCall, IoClose } from "react-icons/io5";
import { HOTEL, ROOMS, getWhatsAppUrl } from "@/data/hotel";
import type { BookingPrefill } from "@/components/booking/BookingProvider";
import {
  trackContactClick,
  trackFormSubmit,
  trackGenerateLead,
} from "@/lib/analytics";

interface BookingBottomSheetProps {
  isOpen: boolean;
  prefill: BookingPrefill;
  onClose: () => void;
}

export function BookingBottomSheet({
  isOpen,
  prefill,
  onClose,
}: BookingBottomSheetProps) {
  const fieldId = useId();
  const [roomType, setRoomType] = useState(prefill.roomName || ROOMS[0].name);
  const [checkIn, setCheckIn] = useState(prefill.checkIn || "");
  const [checkOut, setCheckOut] = useState(prefill.checkOut || "");
  const [guests, setGuests] = useState(prefill.guests || "2 Adults");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [confirmation, setConfirmation] = useState<{
    referenceId: string;
    whatsappUrl: string;
  } | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const whatsappDirectUrl = getWhatsAppUrl(
    `Hello Shyam Beach Inn Puri, I'd like to book:\n• Room: ${roomType}\n• Guests: ${guests}\n• Check-in: ${checkIn || "Flexible"}\n• Check-out: ${checkOut || "Flexible"}\n• Name: ${name || "Guest"}\n• Phone: ${phone || "Not shared"}${notes ? `\n• Note: ${notes}` : ""}`
  );

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (!name.trim() || phone.trim().length < 7) {
      setError("Please enter your name and a valid phone number.");
      return;
    }
    setSubmitting(true);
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
          message: notes.trim(),
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setError(data.error || "Could not submit inquiry. Please try WhatsApp or Call.");
      } else {
        trackFormSubmit("booking_sheet", roomType);
        trackGenerateLead("booking_sheet", roomType);
        setConfirmation({
          referenceId: data.referenceId,
          whatsappUrl: data.whatsappUrl || whatsappDirectUrl,
        });
      }
    } catch {
      setError("Network error. Please tap WhatsApp or Call directly.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-[#0B2239]/60 backdrop-blur-xs md:items-center md:p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Direct Booking & Room Inquiry"
      onClick={onClose}
    >
      <div
        className="animate-sheet-up relative w-full max-w-lg max-h-[92dvh] overflow-y-auto rounded-t-[28px] md:rounded-3xl bg-[#FAF8F4] border border-[#E7E1D6] shadow-2xl pb-[calc(1.25rem+env(safe-area-inset-bottom))]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Android Material 3 drag handle */}
        <div className="sticky top-0 z-10 bg-[#FAF8F4]/95 backdrop-blur-md px-5 pt-3 pb-3 border-b border-[#E7E1D6]">
          <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-[#526273]/30 md:hidden" />
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0F6D72]">
                Direct Hotel Desk · No Broker Fees
              </p>
              <h2 className="font-display text-2xl font-bold text-[#0B2239] leading-tight">
                Reserve at {HOTEL.name}
              </h2>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close booking sheet"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white border border-[#E7E1D6] text-[#12202E] active:scale-95 transition"
            >
              <IoClose className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="p-5">
          {confirmation ? (
            <div className="rounded-2xl bg-white border border-[#E7E1D6] p-5 text-center space-y-4">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50 text-[#16A34A]">
                <FaCheckCircle className="h-7 w-7" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#0F6D72]">
                  Inquiry Logged · {confirmation.referenceId}
                </p>
                <h3 className="mt-1 font-display text-2xl font-bold text-[#0B2239]">
                  Thank you, {name}
                </h3>
                <p className="mt-2 text-sm text-[#526273]">
                  For fastest room allocation (especially upper-floor side sea-view and glass-balcony rooms), send this request directly to our reception on WhatsApp or call us now.
                </p>
              </div>
              <div className="flex flex-col gap-2.5 pt-2">
                <a
                  href={confirmation.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackContactClick("whatsapp", "booking_sheet_confirmation")}
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-2xl bg-[#128C7E] px-5 text-sm font-semibold text-white shadow-sm active:scale-[0.98] transition"
                >
                  <FaWhatsapp className="h-4 w-4 text-white" />
                  Send Details on WhatsApp Now
                </a>
                <a
                  href={HOTEL.phoneHref}
                  onClick={() => trackContactClick("phone", "booking_sheet_confirmation")}
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-2xl border border-[#0B2239]/20 bg-white px-5 text-sm font-semibold text-[#0B2239] active:scale-[0.98] transition"
                >
                  <IoCall className="h-4 w-4 text-[#0284C7]" />
                  Call Front Desk ({HOTEL.phoneDisplay})
                </a>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label
                  htmlFor={`${fieldId}-room`}
                  className="block text-xs font-semibold text-[#12202E] mb-1.5"
                >
                  Room Preference
                </label>
                <select
                  id={`${fieldId}-room`}
                  name="roomType"
                  value={roomType}
                  onChange={(e) => setRoomType(e.target.value)}
                  className="w-full h-11 rounded-xl border border-[#E7E1D6] bg-white px-3.5 text-sm text-[#12202E] focus:border-[#0F6D72] focus:outline-none"
                >
                  {ROOMS.map((r) => (
                    <option key={r.slug} value={r.name}>
                      {r.name} (From ₹{r.startingTariff.toLocaleString("en-IN")})
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor={`${fieldId}-checkin`}
                    className="flex items-center gap-1.5 text-xs font-semibold text-[#12202E] mb-1.5"
                  >
                    <IoCalendar className="h-3.5 w-3.5 text-[#2563EB]" />
                    Check-in (10 AM)
                  </label>
                  <input
                    id={`${fieldId}-checkin`}
                    name="checkIn"
                    type="date"
                    value={checkIn}
                    onChange={(e) => setCheckIn(e.target.value)}
                    className="w-full h-11 rounded-xl border border-[#E7E1D6] bg-white px-3 text-sm text-[#12202E] focus:border-[#0F6D72] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor={`${fieldId}-checkout`}
                    className="flex items-center gap-1.5 text-xs font-semibold text-[#12202E] mb-1.5"
                  >
                    <IoCalendar className="h-3.5 w-3.5 text-[#2563EB]" />
                    Check-out (8 AM)
                  </label>
                  <input
                    id={`${fieldId}-checkout`}
                    name="checkOut"
                    type="date"
                    value={checkOut}
                    onChange={(e) => setCheckOut(e.target.value)}
                    className="w-full h-11 rounded-xl border border-[#E7E1D6] bg-white px-3 text-sm text-[#12202E] focus:border-[#0F6D72] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor={`${fieldId}-guests`}
                    className="flex items-center gap-1.5 text-xs font-semibold text-[#12202E] mb-1.5"
                  >
                    <FaUsers className="h-3.5 w-3.5 text-[#0F6D72]" />
                    Guests
                  </label>
                  <select
                    id={`${fieldId}-guests`}
                    name="guests"
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                    className="w-full h-11 rounded-xl border border-[#E7E1D6] bg-white px-3 text-sm text-[#12202E] focus:border-[#0F6D72] focus:outline-none"
                  >
                    <option>1 Adult</option>
                    <option>2 Adults</option>
                    <option>2 Adults + 1 Child</option>
                    <option>3 Adults</option>
                    <option>4 Guests (Family)</option>
                    <option>5+ Guests (Group)</option>
                  </select>
                </div>
                <div>
                  <label
                    htmlFor={`${fieldId}-phone`}
                    className="block text-xs font-semibold text-[#12202E] mb-1.5"
                  >
                    Phone / WhatsApp *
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
                    className="w-full h-11 rounded-xl border border-[#E7E1D6] bg-white px-3.5 text-sm text-[#12202E] focus:border-[#0F6D72] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor={`${fieldId}-name`}
                  className="block text-xs font-semibold text-[#12202E] mb-1.5"
                >
                  Full Name *
                </label>
                <input
                  id={`${fieldId}-name`}
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  placeholder="Enter guest name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full h-11 rounded-xl border border-[#E7E1D6] bg-white px-3.5 text-sm text-[#12202E] focus:border-[#0F6D72] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor={`${fieldId}-notes`}
                  className="block text-xs font-semibold text-[#12202E] mb-1.5"
                >
                  Special Requests (Optional)
                </label>
                <input
                  id={`${fieldId}-notes`}
                  name="notes"
                  type="text"
                  placeholder="e.g., side sea-view room, glass balcony, free breakfast plan"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full h-11 rounded-xl border border-[#E7E1D6] bg-white px-3.5 text-sm text-[#12202E] focus:border-[#0F6D72] focus:outline-none"
                />
              </div>

              {error ? (
                <p className="rounded-xl bg-red-50 border border-red-200 px-3 py-2 text-xs text-red-700">
                  {error}
                </p>
              ) : null}

              <div className="space-y-2.5 pt-1">
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full h-12 rounded-2xl bg-[#0B2239] text-sm font-semibold text-white shadow-sm hover:bg-[#13314f] disabled:opacity-60 active:scale-[0.98] transition"
                >
                  {submitting ? "Submitting Request..." : "Request Direct Room Availability"}
                </button>

                <div className="grid grid-cols-2 gap-2.5">
                  <a
                    href={whatsappDirectUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackContactClick("whatsapp", "booking_sheet")}
                    className="inline-flex h-11 items-center justify-center gap-1.5 rounded-2xl bg-[#128C7E] px-3 text-xs sm:text-sm font-semibold text-white active:scale-[0.98] transition"
                  >
                    <FaWhatsapp className="h-4 w-4 text-white" />
                    WhatsApp Now
                  </a>
                  <a
                    href={HOTEL.phoneHref}
                    onClick={() => trackContactClick("phone", "booking_sheet")}
                    className="inline-flex h-11 items-center justify-center gap-1.5 rounded-2xl border border-[#E7E1D6] bg-white px-3 text-xs sm:text-sm font-semibold text-[#0B2239] active:scale-[0.98] transition"
                  >
                    <IoCall className="h-4 w-4 text-[#0284C7]" />
                    Call {HOTEL.phoneDisplay}
                  </a>
                </div>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

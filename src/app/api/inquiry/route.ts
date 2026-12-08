import { NextResponse } from "next/server";
import { getWhatsAppUrl } from "@/data/hotel";

interface InquiryPayload {
  name?: string;
  phone?: string;
  roomType?: string;
  checkIn?: string;
  checkOut?: string;
  guests?: string;
  message?: string;
}

const NO_STORE_HEADERS = {
  "Cache-Control": "no-store",
  "X-Robots-Tag": "noindex, nofollow",
};

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as InquiryPayload;
    const name = (typeof body.name === "string" ? body.name : "").trim().slice(0, 120);
    const phone = (typeof body.phone === "string" ? body.phone : "").trim().slice(0, 32);
    const roomType = (
      typeof body.roomType === "string" && body.roomType.trim()
        ? body.roomType
        : "Deluxe King Room (Blue-Gold Marble)"
    )
      .trim()
      .slice(0, 120);
    const checkIn = (
      typeof body.checkIn === "string" && body.checkIn.trim()
        ? body.checkIn
        : "Flexible"
    )
      .trim()
      .slice(0, 40);
    const checkOut = (
      typeof body.checkOut === "string" && body.checkOut.trim()
        ? body.checkOut
        : "Flexible"
    )
      .trim()
      .slice(0, 40);
    const guests = (
      typeof body.guests === "string" && body.guests.trim()
        ? body.guests
        : "2 Adults"
    )
      .trim()
      .slice(0, 60);
    const message = (typeof body.message === "string" ? body.message : "")
      .trim()
      .slice(0, 1500);

    if (!name || name.length < 2) {
      return NextResponse.json(
        { ok: false, error: "Please provide a valid guest name." },
        { status: 400, headers: NO_STORE_HEADERS }
      );
    }

    const digits = phone.replace(/\D/g, "");
    if (digits.length < 7 || digits.length > 15) {
      return NextResponse.json(
        { ok: false, error: "Please provide a valid mobile or WhatsApp number." },
        { status: 400, headers: NO_STORE_HEADERS }
      );
    }

    const suffix = Math.floor(1000 + Math.random() * 9000);
    const referenceId = `SBI-${Date.now().toString().slice(-4)}${suffix}`;

    const summary = `Booking Inquiry ${referenceId}: ${name} (${phone}) — ${roomType} for ${guests}, Check-in: ${checkIn}, Check-out: ${checkOut}`;

    const whatsappUrl = getWhatsAppUrl(
      `Hello Shyam Beach Inn Puri (Ref: ${referenceId}),\nName: ${name}\nPhone: ${phone}\nRoom: ${roomType}\nGuests: ${guests}\nCheck-in: ${checkIn}\nCheck-out: ${checkOut}${message ? `\nNote: ${message}` : ""}`
    );

    return NextResponse.json(
      {
        ok: true,
        referenceId,
        summary,
        whatsappUrl,
      },
      { headers: NO_STORE_HEADERS }
    );
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400, headers: NO_STORE_HEADERS }
    );
  }
}

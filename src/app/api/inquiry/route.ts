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

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as InquiryPayload;
    const name = (body.name || "").trim();
    const phone = (body.phone || "").trim();
    const roomType = (body.roomType || "Deluxe King Room (Blue-Gold Marble)").trim();
    const checkIn = (body.checkIn || "Flexible").trim();
    const checkOut = (body.checkOut || "Flexible").trim();
    const guests = (body.guests || "2 Adults").trim();
    const message = (body.message || "").trim();

    if (!name || name.length < 2) {
      return NextResponse.json(
        { ok: false, error: "Please provide a valid guest name." },
        { status: 400 }
      );
    }

    const digits = phone.replace(/\D/g, "");
    if (digits.length < 7 || digits.length > 15) {
      return NextResponse.json(
        { ok: false, error: "Please provide a valid mobile or WhatsApp number." },
        { status: 400 }
      );
    }

    const suffix = Math.floor(1000 + Math.random() * 9000);
    const referenceId = `SBI-${Date.now().toString().slice(-4)}${suffix}`;

    const summary = `Booking Inquiry ${referenceId}: ${name} (${phone}) — ${roomType} for ${guests}, Check-in: ${checkIn}, Check-out: ${checkOut}`;

    const whatsappUrl = getWhatsAppUrl(
      `Hello Shyam Beach Inn Puri (Ref: ${referenceId}),\nName: ${name}\nPhone: ${phone}\nRoom: ${roomType}\nGuests: ${guests}\nCheck-in: ${checkIn}\nCheck-out: ${checkOut}${message ? `\nNote: ${message}` : ""}`
    );

    return NextResponse.json({
      ok: true,
      referenceId,
      summary,
      whatsappUrl,
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }
}

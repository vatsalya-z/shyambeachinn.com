"use client";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

const GA_ID = process.env.NEXT_PUBLIC_GA4_MEASUREMENT_ID?.trim() || "";
const GA_ID_PATTERN = /^G-[A-Z0-9]+$/i;

export function getGaMeasurementId(): string | null {
  return GA_ID_PATTERN.test(GA_ID) ? GA_ID : null;
}

export function isAnalyticsEnabled(): boolean {
  return typeof window !== "undefined" && typeof window.gtag === "function" && Boolean(getGaMeasurementId());
}

export function trackEvent(
  eventName: string,
  params: Record<string, string | number | boolean | undefined> = {}
) {
  if (!isAnalyticsEnabled() || !window.gtag) return;
  const cleanParams: Record<string, string | number | boolean> = {};
  for (const [k, v] of Object.entries(params)) {
    if (v !== undefined) cleanParams[k] = v;
  }
  window.gtag("event", eventName, cleanParams);
}

export function trackPageView(path: string, title?: string) {
  const id = getGaMeasurementId();
  if (!id || typeof window === "undefined" || !window.gtag) return;
  window.gtag("event", "page_view", {
    page_path: path,
    page_title: title || document.title,
    send_to: id,
  });
}

export function trackContactClick(
  channel: "whatsapp" | "phone" | "directions",
  source: string
) {
  trackEvent("contact_click", {
    contact_channel: channel,
    source_component: source,
  });
}

export function trackFormSubmit(formName: string, roomCategory?: string) {
  trackEvent("form_submit", {
    form_name: formName,
    room_category: roomCategory || "unspecified",
  });
}

export function trackGenerateLead(source: string, roomCategory?: string) {
  trackEvent("generate_lead", {
    lead_source: source,
    currency: "INR",
    room_category: roomCategory || "unspecified",
  });
}

export function trackViewRoom(roomName: string, startingTariff: number) {
  trackEvent("view_item", {
    currency: "INR",
    value: startingTariff,
    item_name: roomName,
    item_category: "HotelRoom",
  });
}

export function trackAvailabilitySearch(
  roomName: string,
  guests: string,
  variant: "inline" | "sticky"
) {
  trackEvent("view_search_results", {
    search_term: `${roomName} · ${guests}`,
    bar_variant: variant,
  });
}

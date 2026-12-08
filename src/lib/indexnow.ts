import { HOTEL } from "@/data/hotel";
import { PUBLIC_ROUTES } from "@/lib/seo";

const DEFAULT_INDEXNOW_KEY = "c8e4a9b2f1074d6ea5318c7d9b02f4e6";
const INDEXNOW_ENDPOINT = "https://api.indexnow.org/indexnow";
const COOLDOWN_MS = 10 * 60 * 1000;
const REQUEST_TIMEOUT_MS = 8000;
const MAX_BATCH_SIZE = 500;

const submissionHistory = new Map<string, number>();

export interface IndexNowConfig {
  configured: boolean;
  host: string;
  key: string;
  keyLocation: string;
  keySource: "env" | "default";
}

export interface IndexNowResult {
  ok: boolean;
  status: number;
  submittedUrls: string[];
  skippedUrls: string[];
  invalidUrls: string[];
  message: string;
}

export function getIndexNowConfig(): IndexNowConfig {
  const envKey = process.env.INDEXNOW_API_KEY?.trim();
  const key = envKey || DEFAULT_INDEXNOW_KEY;
  const host = new URL(HOTEL.domain).host;
  const keyLocation =
    process.env.INDEXNOW_KEY_LOCATION?.trim() || `${HOTEL.domain}/${key}.txt`;

  return {
    configured: /^[a-z0-9-]{8,128}$/i.test(key),
    host,
    key,
    keyLocation,
    keySource: envKey ? "env" : "default",
  };
}

export function getCanonicalSiteUrls(): string[] {
  return PUBLIC_ROUTES.map((route) =>
    route === "/" ? HOTEL.domain : `${HOTEL.domain}${route}`
  );
}

export function validateIndexNowUrls(rawUrls: string[]): {
  validUrls: string[];
  invalidUrls: string[];
} {
  const allowedHost = new URL(HOTEL.domain).host;
  const seen = new Set<string>();
  const validUrls: string[] = [];
  const invalidUrls: string[] = [];

  for (const raw of rawUrls.slice(0, MAX_BATCH_SIZE)) {
    const trimmed = typeof raw === "string" ? raw.trim() : "";
    if (!trimmed) continue;

    try {
      const candidate = trimmed.startsWith("/")
        ? `${HOTEL.domain}${trimmed === "/" ? "" : trimmed}`
        : trimmed;
      const parsed = new URL(candidate);
      if (
        parsed.protocol !== "https:" ||
        parsed.host !== allowedHost ||
        parsed.search ||
        parsed.hash ||
        parsed.pathname.startsWith("/api/") ||
        parsed.pathname.startsWith("/_next/")
      ) {
        invalidUrls.push(trimmed);
        continue;
      }

      const normalized =
        parsed.pathname === "/"
          ? HOTEL.domain
          : `${HOTEL.domain}${parsed.pathname.replace(/\/+$/, "")}`;

      if (!seen.has(normalized)) {
        seen.add(normalized);
        validUrls.push(normalized);
      }
    } catch {
      invalidUrls.push(trimmed);
    }
  }

  return { validUrls, invalidUrls };
}

async function postWithRetry(
  payload: Record<string, unknown>,
  attempts = 3
): Promise<{ status: number; bodyText: string }> {
  let lastError: unknown;
  for (let i = 0; i < attempts; i++) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
    try {
      const res = await fetch(INDEXNOW_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json; charset=utf-8",
        },
        body: JSON.stringify(payload),
        signal: controller.signal,
      });
      clearTimeout(timer);
      const bodyText = await res.text().catch(() => "");
      if (res.status < 500 && res.status !== 429) {
        return { status: res.status, bodyText };
      }
      lastError = new Error(`IndexNow HTTP ${res.status}: ${bodyText}`);
    } catch (err) {
      clearTimeout(timer);
      lastError = err;
    }

    if (i < attempts - 1) {
      await new Promise((r) => setTimeout(r, 400 * Math.pow(2, i)));
    }
  }

  throw lastError instanceof Error
    ? lastError
    : new Error("IndexNow submission failed");
}

export async function submitToIndexNow(
  urls: string[],
  options: { force?: boolean } = {}
): Promise<IndexNowResult> {
  const config = getIndexNowConfig();
  if (!config.configured) {
    return {
      ok: false,
      status: 500,
      submittedUrls: [],
      skippedUrls: [],
      invalidUrls: [],
      message: "IndexNow API key is not configured or invalid.",
    };
  }

  const { validUrls, invalidUrls } = validateIndexNowUrls(urls);
  const now = Date.now();
  const toSubmit: string[] = [];
  const skippedUrls: string[] = [];

  for (const url of validUrls) {
    const lastTs = submissionHistory.get(url);
    if (!options.force && lastTs && now - lastTs < COOLDOWN_MS) {
      skippedUrls.push(url);
    } else {
      toSubmit.push(url);
    }
  }

  if (toSubmit.length === 0) {
    return {
      ok: validUrls.length > 0,
      status: validUrls.length > 0 ? 200 : 400,
      submittedUrls: [],
      skippedUrls,
      invalidUrls,
      message:
        validUrls.length === 0
          ? "No valid public URLs supplied for IndexNow submission."
          : "All supplied URLs are within the 10-minute deduplication cooldown.",
    };
  }

  try {
    const { status, bodyText } = await postWithRetry({
      host: config.host,
      key: config.key,
      keyLocation: config.keyLocation,
      urlList: toSubmit,
    });

    const ok = status === 200 || status === 202;
    if (ok) {
      const ts = Date.now();
      for (const u of toSubmit) submissionHistory.set(u, ts);
    }

    return {
      ok,
      status,
      submittedUrls: ok ? toSubmit : [],
      skippedUrls,
      invalidUrls,
      message: ok
        ? `Submitted ${toSubmit.length} URL(s) to IndexNow (HTTP ${status}).`
        : `IndexNow returned HTTP ${status}${bodyText ? `: ${bodyText}` : ""}`,
    };
  } catch (err) {
    return {
      ok: false,
      status: 502,
      submittedUrls: [],
      skippedUrls,
      invalidUrls,
      message:
        err instanceof Error
          ? err.message
          : "Network error submitting URLs to IndexNow.",
    };
  }
}

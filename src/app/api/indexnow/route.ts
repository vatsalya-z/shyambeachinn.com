import { timingSafeEqual } from "node:crypto";
import { NextResponse } from "next/server";
import {
  getCanonicalSiteUrls,
  getIndexNowConfig,
  submitToIndexNow,
} from "@/lib/indexnow";

function isAuthorized(authHeader: string | null): {
  configured: boolean;
  valid: boolean;
} {
  const token = process.env.INDEXNOW_ADMIN_TOKEN?.trim();
  if (!token) {
    return { configured: false, valid: false };
  }
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return { configured: true, valid: false };
  }
  const provided = authHeader.slice("Bearer ".length).trim();
  const a = Buffer.from(provided);
  const b = Buffer.from(token);
  if (a.length !== b.length) {
    return { configured: true, valid: false };
  }
  return { configured: true, valid: timingSafeEqual(a, b) };
}

export async function GET() {
  const config = getIndexNowConfig();
  return NextResponse.json(
    {
      configured: config.configured,
      host: config.host,
      keyLocation: config.keyLocation,
      keySource: config.keySource,
      canonicalRouteCount: getCanonicalSiteUrls().length,
      authRequired: true,
      adminTokenConfigured: Boolean(process.env.INDEXNOW_ADMIN_TOKEN?.trim()),
    },
    {
      headers: {
        "Cache-Control": "no-store",
        "X-Robots-Tag": "noindex, nofollow",
      },
    }
  );
}

export async function POST(request: Request) {
  const auth = isAuthorized(request.headers.get("authorization"));
  if (!auth.configured) {
    return NextResponse.json(
      {
        ok: false,
        error:
          "INDEXNOW_ADMIN_TOKEN environment variable is not set on the server.",
      },
      { status: 503, headers: { "Cache-Control": "no-store" } }
    );
  }
  if (!auth.valid) {
    return NextResponse.json(
      { ok: false, error: "Unauthorized." },
      { status: 401, headers: { "Cache-Control": "no-store" } }
    );
  }

  try {
    const body = (await request.json().catch(() => ({}))) as {
      urls?: unknown;
      all?: boolean;
      force?: boolean;
    };

    const targetUrls = body.all
      ? getCanonicalSiteUrls()
      : Array.isArray(body.urls)
        ? body.urls.filter((u): u is string => typeof u === "string")
        : [];

    if (targetUrls.length === 0) {
      return NextResponse.json(
        {
          ok: false,
          error: "Provide `urls: string[]` or `all: true` in the JSON body.",
        },
        { status: 400, headers: { "Cache-Control": "no-store" } }
      );
    }

    const result = await submitToIndexNow(targetUrls, {
      force: Boolean(body.force),
    });
    return NextResponse.json(result, {
      status: result.ok ? 200 : result.status || 400,
      headers: { "Cache-Control": "no-store" },
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400, headers: { "Cache-Control": "no-store" } }
    );
  }
}

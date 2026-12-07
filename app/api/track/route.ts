// app/api/track/route.ts
import { NextRequest, NextResponse } from "next/server";
import { supabase } from "@/lib/supabase/server";

// Known bot UA substrings - extend as needed
const BOT_PATTERNS =
  /bot|crawl|spider|slurp|search|facebookexternalhit|preview|lighthouse|google-read-aloud|adsbot/i;

const MAX_PATH_LENGTH = 500;
const MAX_REFERRER_LENGTH = 500;

function cleanPath(value: unknown): string {
  if (typeof value !== "string" || !value.startsWith("/")) {
    return "/";
  }
  return value.slice(0, MAX_PATH_LENGTH);
}

function cleanReferrer(value: unknown): string | undefined {
  if (typeof value !== "string" || value.length === 0) {
    return undefined;
  }
  return value.slice(0, MAX_REFERRER_LENGTH);
}

export const runtime = "edge";

export async function POST(req: NextRequest) {
  try {
    const ua = req.headers.get("user-agent") ?? "";
    if (BOT_PATTERNS.test(ua)) {
      return NextResponse.json({ ok: true, skipped: "bot" });
    }

    const body = await req.json().catch(() => ({}));
    const path = cleanPath(body.path);
    const referrer = cleanReferrer(body.referrer);

    // Country from Vercel/Cloudflare header (no-op on local dev)
    const country =
      req.headers.get("x-vercel-ip-country") ??
      req.headers.get("cf-ipcountry") ??
      undefined;

    const { error } = await supabase.from("page_views").insert({
      path,
      referrer: referrer || null,
      country: country || null,
    });

    if (error) {
      // Don't surface DB errors to the client
      console.error("[track] supabase error:", error.message);
    }

    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error("[track] unexpected error:", e);
    return NextResponse.json({ ok: false }, { status: 500 });
  }
}

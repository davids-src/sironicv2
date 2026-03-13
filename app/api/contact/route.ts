import {NextResponse} from "next/server";

import {contactSchema} from "@/lib/validations/contact";

const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX = 5;

type RateLimitEntry = {
  hits: number;
  startedAt: number;
};

const globalForRateLimit = globalThis as typeof globalThis & {
  __sironicRateLimit?: Map<string, RateLimitEntry>;
};

const rateLimitStore = globalForRateLimit.__sironicRateLimit ?? new Map<string, RateLimitEntry>();
globalForRateLimit.__sironicRateLimit = rateLimitStore;

function getClientIp(request: Request) {
  const forwardedFor = request.headers.get("x-forwarded-for");
  if (forwardedFor) {
    return forwardedFor.split(",")[0]?.trim() ?? "unknown";
  }

  return request.headers.get("x-real-ip") ?? "unknown";
}

function isRateLimited(ip: string) {
  const now = Date.now();
  const existing = rateLimitStore.get(ip);

  if (!existing || now - existing.startedAt > RATE_LIMIT_WINDOW_MS) {
    rateLimitStore.set(ip, {hits: 1, startedAt: now});
    return false;
  }

  existing.hits += 1;
  rateLimitStore.set(ip, existing);
  return existing.hits > RATE_LIMIT_MAX;
}

export async function POST(request: Request) {
  const ip = getClientIp(request);
  if (isRateLimited(ip)) {
    return NextResponse.json({ok: false, message: "Too many requests"}, {status: 429});
  }

  const json = await request.json().catch(() => null);
  const parsed = contactSchema.safeParse(json);

  if (!parsed.success) {
    return NextResponse.json({ok: false, message: "Invalid payload"}, {status: 400});
  }

  if (parsed.data.honeypot?.trim().length) {
    return NextResponse.json({ok: false, message: "Spam detected"}, {status: 400});
  }

  return NextResponse.json({ok: true});
}

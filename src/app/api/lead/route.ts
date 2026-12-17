import { NextResponse } from "next/server";
import { formatLeadMessage } from "@/lib/lead/format-message";
import { createRateLimiter } from "@/lib/lead/rate-limit";
import { leadRequestSchema, MIN_FILL_MS, type LeadErrorCode, type LeadResponse } from "@/lib/lead/schema";
import { resolveChatId, sendTelegramMessage } from "@/lib/lead/telegram";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// 5 requests per IP per 10 minutes (LEAD_RATE_LIMIT overrides the count, e.g. for e2e tests)
const limiter = createRateLimiter({ limit: Number(process.env.LEAD_RATE_LIMIT) || 5, windowMs: 10 * 60 * 1000 });

function reply(body: LeadResponse, status = 200, headers?: Record<string, string>) {
  return NextResponse.json(body, { status, headers: { "Cache-Control": "no-store", ...headers } });
}
const fail = (error: LeadErrorCode, status: number, headers?: Record<string, string>) =>
  reply({ ok: false, error }, status, headers);

function clientIp(req: Request): string {
  const fwd = req.headers.get("x-forwarded-for");
  return fwd?.split(",")[0]?.trim() || req.headers.get("x-real-ip") || "unknown";
}

export async function POST(req: Request) {
  let json: unknown;
  try {
    json = await req.json();
  } catch {
    return fail("bad_request", 400);
  }

  const parsed = leadRequestSchema.safeParse(json);
  if (!parsed.success) return fail("validation", 422);
  const lead = parsed.data;

  // Spam: honeypot filled or the form was submitted faster than a human can type
  if ((lead.website && lead.website.trim() !== "") || lead.elapsedMs < MIN_FILL_MS) {
    return fail("spam", 400);
  }

  const rl = limiter.check(clientIp(req));
  if (!rl.allowed) return fail("rate_limited", 429, { "Retry-After": String(rl.retryAfterSec) });

  const token = process.env.TELEGRAM_BOT_TOKEN?.trim();
  const chatId = resolveChatId(lead.branch);
  if (!token || !chatId) {
    // Demo without a bot configured: accept so the UX can be shown, but say so.
    if (process.env.NEXT_PUBLIC_DEMO !== "false") return reply({ ok: true, demo: true });
    console.error("[lead] Telegram is not configured");
    return fail("not_configured", 503);
  }

  try {
    const res = await sendTelegramMessage({
      token,
      chatId,
      text: formatLeadMessage(lead),
      apiBase: process.env.TELEGRAM_API_BASE || undefined,
    });
    if (!res.ok) {
      // never log the token or the request URL
      console.error(`[lead] Telegram responded with status ${res.status}`);
      return fail("telegram_failed", 502);
    }
  } catch (e) {
    console.error(`[lead] Telegram request failed: ${(e as Error).name}`);
    return fail("telegram_failed", 502);
  }

  return reply({ ok: true });
}

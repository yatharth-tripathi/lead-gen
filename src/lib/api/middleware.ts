import { NextRequest } from "next/server";
import { RateLimitError, ValidationError } from "./errors";

// Simple in-memory rate limiter (swap with Upstash Redis in production)
const rateLimitStore = new Map<string, { count: number; resetAt: number }>();

export async function checkRateLimit(
  req: NextRequest,
  opts: { maxRequests: number; windowMs: number }
) {
  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0] ||
    req.headers.get("x-real-ip") ||
    "unknown";
  const key = `${ip}:${req.nextUrl.pathname}`;
  const now = Date.now();

  const entry = rateLimitStore.get(key);

  if (!entry || now > entry.resetAt) {
    rateLimitStore.set(key, { count: 1, resetAt: now + opts.windowMs });
    return;
  }

  entry.count++;
  if (entry.count > opts.maxRequests) {
    throw new RateLimitError();
  }
}

export function validatePagination(params: URLSearchParams) {
  const page = Math.max(1, parseInt(params.get("page") || "1", 10));
  const limit = Math.min(100, Math.max(1, parseInt(params.get("limit") || "20", 10)));
  const offset = (page - 1) * limit;
  return { page, limit, offset };
}

export function validateUuid(id: string) {
  const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
  if (!uuidRegex.test(id)) {
    throw new ValidationError("Invalid ID format");
  }
}

export async function verifyWebhookSignature(req: NextRequest, body: string) {
  const secret = process.env.WEBHOOK_SECRET;
  if (!secret) return; // skip verification if no secret configured

  const signature = req.headers.get("x-webhook-signature");
  if (!signature) {
    throw new ValidationError("Missing webhook signature");
  }

  const crypto = await import("crypto");
  const hmac = crypto.createHmac("sha256", secret);
  const expected = `sha256=${hmac.update(body).digest("hex")}`;

  const sigBuffer = Buffer.from(signature);
  const expectedBuffer = Buffer.from(expected);

  if (sigBuffer.length !== expectedBuffer.length || !crypto.timingSafeEqual(sigBuffer, expectedBuffer)) {
    throw new ValidationError("Invalid webhook signature");
  }
}

export const corsHeaders: Record<string, string> = {
  "Access-Control-Allow-Origin": process.env.NEXT_PUBLIC_APP_URL || "*",
  "Access-Control-Allow-Methods": "GET, POST, PATCH, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Webhook-Signature",
  "Access-Control-Max-Age": "86400",
};

export function createRequestLogger(req: NextRequest) {
  const start = Date.now();
  const method = req.method;
  const path = req.nextUrl.pathname;

  return {
    log(status: number) {
      const duration = Date.now() - start;
      console.log(`[API] ${method} ${path} ${status} ${duration}ms`);
    },
  };
}

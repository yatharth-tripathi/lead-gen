import crypto from "crypto";
import { headers } from "next/headers";

// Webhook signature verification using HMAC
export function verifyWebhookSignature(
  payload: string | Buffer,
  signature: string,
  secret: string
): boolean {
  try {
    const hmac = crypto.createHmac("sha256", secret);
    const digest = hmac.update(payload).digest("hex");
    const expectedSignature = `sha256=${digest}`;

    // Constant-time comparison to prevent timing attacks
    return crypto.timingSafeEqual(
      Buffer.from(signature),
      Buffer.from(expectedSignature)
    );
  } catch (error) {
    console.error("Webhook signature verification failed:", error);
    return false;
  }
}

// Generate webhook signature
export function generateWebhookSignature(
  payload: string | Buffer,
  secret: string
): string {
  const hmac = crypto.createHmac("sha256", secret);
  const digest = hmac.update(payload).digest("hex");
  return `sha256=${digest}`;
}

// Verify GitHub-style webhook signature
export function verifyGitHubWebhook(
  payload: string | Buffer,
  signature: string,
  secret: string
): boolean {
  try {
    const hmac = crypto.createHmac("sha256", secret);
    const digest = "sha256=" + hmac.update(payload).digest("hex");

    return crypto.timingSafeEqual(
      Buffer.from(signature),
      Buffer.from(digest)
    );
  } catch (error) {
    console.error("GitHub webhook verification failed:", error);
    return false;
  }
}

// Verify Stripe-style webhook signature
export function verifyStripeWebhook(
  payload: string,
  signature: string,
  secret: string
): boolean {
  try {
    const elements = signature.split(",");
    const timestamp = elements.find((e) => e.startsWith("t="))?.split("=")[1];
    const sig = elements.find((e) => e.startsWith("v1="))?.split("=")[1];

    if (!timestamp || !sig) {
      return false;
    }

    const signedPayload = `${timestamp}.${payload}`;
    const hmac = crypto.createHmac("sha256", secret);
    const digest = hmac.update(signedPayload).digest("hex");

    return crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(digest));
  } catch (error) {
    console.error("Stripe webhook verification failed:", error);
    return false;
  }
}

// Generate secure random token
export function generateSecureToken(length: number = 32): string {
  return crypto.randomBytes(length).toString("hex");
}

// Generate API key
export function generateApiKey(): string {
  const prefix = "pk_live_";
  const randomPart = crypto.randomBytes(32).toString("hex");
  return `${prefix}${randomPart}`;
}

// Hash API key for storage
export function hashApiKey(apiKey: string): string {
  return crypto.createHash("sha256").update(apiKey).digest("hex");
}

// Verify API key
export function verifyApiKey(apiKey: string, hashedKey: string): boolean {
  const hash = hashApiKey(apiKey);
  return crypto.timingSafeEqual(Buffer.from(hash), Buffer.from(hashedKey));
}

// Sanitize input to prevent XSS
export function sanitizeInput(input: string): string {
  return input
    .replace(/[<>]/g, "") // Remove HTML tags
    .trim();
}

// Validate email format
export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

// Validate URL format
export function isValidUrl(url: string): boolean {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
}

// Check if IP is in allowed list
export function isIpAllowed(ip: string, allowedIps: string[]): boolean {
  return allowedIps.includes(ip);
}

// Get client IP from request headers
export function getClientIp(headersList: Headers): string {
  const forwarded = headersList.get("x-forwarded-for");
  const realIp = headersList.get("x-real-ip");
  const cfConnectingIp = headersList.get("cf-connecting-ip");

  return (
    cfConnectingIp ||
    forwarded?.split(",")[0] ||
    realIp ||
    "127.0.0.1"
  );
}

// Generate CSRF token
export function generateCsrfToken(): string {
  return crypto.randomBytes(32).toString("base64");
}

// Verify CSRF token
export function verifyCsrfToken(token: string, sessionToken: string): boolean {
  try {
    return crypto.timingSafeEqual(
      Buffer.from(token),
      Buffer.from(sessionToken)
    );
  } catch {
    return false;
  }
}

// Password strength checker
export interface PasswordStrength {
  score: number; // 0-4
  feedback: string[];
}

export function checkPasswordStrength(password: string): PasswordStrength {
  const feedback: string[] = [];
  let score = 0;

  if (password.length >= 8) score++;
  if (password.length >= 12) score++;
  if (/[a-z]/.test(password) && /[A-Z]/.test(password)) score++;
  if (/\d/.test(password)) score++;
  if (/[^a-zA-Z0-9]/.test(password)) score++;

  if (password.length < 8) feedback.push("Password should be at least 8 characters");
  if (!/[a-z]/.test(password)) feedback.push("Add lowercase letters");
  if (!/[A-Z]/.test(password)) feedback.push("Add uppercase letters");
  if (!/\d/.test(password)) feedback.push("Add numbers");
  if (!/[^a-zA-Z0-9]/.test(password)) feedback.push("Add special characters");

  // Common password check
  const commonPasswords = ["password", "123456", "qwerty", "admin"];
  if (commonPasswords.some((p) => password.toLowerCase().includes(p))) {
    feedback.push("Avoid common passwords");
    score = Math.max(0, score - 2);
  }

  return { score: Math.min(4, score), feedback };
}

// Encrypt sensitive data
export function encrypt(text: string, key: string): string {
  const algorithm = "aes-256-gcm";
  const iv = crypto.randomBytes(16);
  const salt = crypto.randomBytes(64);
  const keyBuffer = crypto.pbkdf2Sync(key, salt, 100000, 32, "sha256");

  const cipher = crypto.createCipheriv(algorithm, keyBuffer, iv);
  const encrypted = Buffer.concat([cipher.update(text, "utf8"), cipher.final()]);
  const tag = cipher.getAuthTag();

  return Buffer.concat([salt, iv, tag, encrypted]).toString("base64");
}

// Decrypt sensitive data
export function decrypt(encryptedData: string, key: string): string {
  const algorithm = "aes-256-gcm";
  const data = Buffer.from(encryptedData, "base64");

  const salt = data.subarray(0, 64);
  const iv = data.subarray(64, 80);
  const tag = data.subarray(80, 96);
  const encrypted = data.subarray(96);

  const keyBuffer = crypto.pbkdf2Sync(key, salt, 100000, 32, "sha256");

  const decipher = crypto.createDecipheriv(algorithm, keyBuffer, iv);
  decipher.setAuthTag(tag);

  return decipher.update(encrypted) + decipher.final("utf8");
}

// Security headers configuration
export const securityHeaders = {
  // Content Security Policy
  "Content-Security-Policy": [
    "default-src 'self'",
    "script-src 'self' 'unsafe-eval' 'unsafe-inline' https://vercel.live",
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: https: blob:",
    "font-src 'self' data:",
    "connect-src 'self' https://*.vercel.com https://*.google.com https://*.googleapis.com",
    "frame-ancestors 'none'",
    "base-uri 'self'",
    "form-action 'self'",
  ].join("; "),

  // Prevent MIME type sniffing
  "X-Content-Type-Options": "nosniff",

  // Enable XSS filter
  "X-XSS-Protection": "1; mode=block",

  // Prevent clickjacking
  "X-Frame-Options": "DENY",

  // Referrer policy
  "Referrer-Policy": "strict-origin-when-cross-origin",

  // Permissions policy
  "Permissions-Policy": "camera=(), microphone=(), geolocation=()",

  // HSTS (HTTP Strict Transport Security)
  "Strict-Transport-Security": "max-age=31536000; includeSubDomains; preload",
};

// Apply security headers to response
export function applySecurityHeaders(headers: Headers): void {
  Object.entries(securityHeaders).forEach(([key, value]) => {
    headers.set(key, value);
  });
}

// Rate limit response headers
export function getRateLimitHeaders(
  limit: number,
  remaining: number,
  reset: number
): Record<string, string> {
  return {
    "X-RateLimit-Limit": limit.toString(),
    "X-RateLimit-Remaining": remaining.toString(),
    "X-RateLimit-Reset": reset.toString(),
  };
}

// Check if request is from a bot/crawler
export function isBot(userAgent: string | null): boolean {
  if (!userAgent) return false;

  const botPatterns = [
    /bot/i,
    /spider/i,
    /crawler/i,
    /curl/i,
    /wget/i,
    /python/i,
    /scrapy/i,
  ];

  return botPatterns.some((pattern) => pattern.test(userAgent));
}

// Validate origin for CORS
export function isValidOrigin(origin: string | null): boolean {
  if (!origin) return false;

  const allowedOrigins = process.env.ALLOWED_ORIGINS?.split(",") || [
    process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000",
  ];

  return allowedOrigins.includes(origin);
}

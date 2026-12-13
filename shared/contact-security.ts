import type { ContactEmailData } from "./contact-email";

export const MAX_CONTACT_REQUEST_BYTES = 16 * 1024;
export const MAX_TURNSTILE_TOKEN_LENGTH = 2048;
const CONTACT_RATE_WINDOW_MS = 60_000;
const CONTACT_RATE_WINDOW_LIMIT = 5;
const MAX_CONTACT_RATE_BUCKETS = 1024;
const contactRateBuckets = new Map<string, { count: number; resetAt: number }>();

const FIELD_LIMITS = {
  name: 120,
  email: 254,
  company: 120,
  projectType: 80,
  budget: 40,
  description: 5000,
} as const;
const PROJECT_TYPES = new Set(["", "Product Landing Page", "Label & Packaging Design", "Advertising Posters", "Other"]);
const BUDGETS = new Set(["", "under-1500", "1500-3500", "3500-6500", "6500-10000", "10000+"]);

export type ParsedContactPayload =
  | { ok: true; data: ContactEmailData; turnstileToken: string }
  | { ok: false; reason: "invalid_payload" | "missing_required" | "invalid_email" | "field_too_long" | "invalid_characters" | "missing_token" };

function stringValue(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

function hasDisallowedControlCharacters(value: string): boolean {
  return /[\u0000-\u001F\u007F]/.test(value);
}

function hasDisallowedDescriptionCharacters(value: string): boolean {
  return /[\u0000-\u0009\u000B-\u001F\u007F]/.test(value);
}

export function parseContactPayload(value: unknown): ParsedContactPayload {
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    return { ok: false, reason: "invalid_payload" };
  }

  const payload = value as Record<string, unknown>;
  const data: ContactEmailData = {
    name: stringValue(payload.name),
    email: stringValue(payload.email),
    company: stringValue(payload.company),
    projectType: stringValue(payload.projectType),
    budget: stringValue(payload.budget),
    description: stringValue(payload.description).replace(/\r\n?/g, "\n"),
  };
  const turnstileToken = stringValue(payload.turnstileToken);

  if (!data.name || !data.email || !data.description) {
    return { ok: false, reason: "missing_required" };
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    return { ok: false, reason: "invalid_email" };
  }

  if (!PROJECT_TYPES.has(data.projectType) || !BUDGETS.has(data.budget)) {
    return { ok: false, reason: "invalid_payload" };
  }

  if (
    data.name.length > FIELD_LIMITS.name ||
    data.email.length > FIELD_LIMITS.email ||
    data.company.length > FIELD_LIMITS.company ||
    data.projectType.length > FIELD_LIMITS.projectType ||
    data.budget.length > FIELD_LIMITS.budget ||
    data.description.length > FIELD_LIMITS.description ||
    turnstileToken.length > MAX_TURNSTILE_TOKEN_LENGTH
  ) {
    return { ok: false, reason: "field_too_long" };
  }

  if (
    [data.name, data.email, data.company, data.projectType, data.budget].some(hasDisallowedControlCharacters) ||
    hasDisallowedDescriptionCharacters(data.description) ||
    !turnstileToken
  ) {
    return { ok: false, reason: !turnstileToken ? "missing_token" : "invalid_characters" };
  }

  return { ok: true, data, turnstileToken };
}

export type TurnstileVerificationResult = "valid" | "invalid" | "unavailable" | "unconfigured";

export function consumeContactRateLimit(key: string, now = Date.now()): { allowed: boolean; retryAfterSeconds: number } {
  const bucket = contactRateBuckets.get(key);

  if (!bucket || now >= bucket.resetAt) {
    if (contactRateBuckets.size >= MAX_CONTACT_RATE_BUCKETS) {
      contactRateBuckets.forEach((entry, entryKey) => {
        if (now >= entry.resetAt) contactRateBuckets.delete(entryKey);
      });
    }

    if (contactRateBuckets.size >= MAX_CONTACT_RATE_BUCKETS) {
      return { allowed: false, retryAfterSeconds: 60 };
    }

    contactRateBuckets.set(key, { count: 1, resetAt: now + CONTACT_RATE_WINDOW_MS });
    return { allowed: true, retryAfterSeconds: 0 };
  }

  if (bucket.count >= CONTACT_RATE_WINDOW_LIMIT) {
    return { allowed: false, retryAfterSeconds: Math.max(1, Math.ceil((bucket.resetAt - now) / 1000)) };
  }

  bucket.count += 1;
  return { allowed: true, retryAfterSeconds: 0 };
}

type SiteverifyResponse = {
  success?: boolean;
  hostname?: string;
  action?: string;
};

type FetchLike = typeof fetch;

export async function verifyTurnstileToken(
  token: string,
  secret: string,
  expectedHostname: string,
  fetcher: FetchLike = fetch,
): Promise<TurnstileVerificationResult> {
  if (!secret) return "unconfigured";
  if (!token || token.length > MAX_TURNSTILE_TOKEN_LENGTH) return "invalid";

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 5000);

  try {
    const response = await fetcher("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ secret, response: token }),
      signal: controller.signal,
    });

    if (!response.ok) return "unavailable";

    const result = (await response.json()) as SiteverifyResponse;
    if (result.success !== true) return "invalid";
    if (result.hostname !== expectedHostname || result.action !== "contact_form") return "invalid";

    return "valid";
  } catch {
    return "unavailable";
  } finally {
    clearTimeout(timeout);
  }
}

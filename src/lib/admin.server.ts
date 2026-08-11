/**
 * Server-only helpers for the internal order dashboard.
 * The passcode lives in ADMIN_DASHBOARD_PASSCODE and never reaches the browser.
 * On success we hand back a short-lived HMAC-signed token the client stores in
 * sessionStorage and replays on every admin request.
 */

const SESSION_MS = 1000 * 60 * 60 * 8;

function getPasscode(): string {
  const value = process.env["ADMIN_DASHBOARD_PASSCODE"];
  if (!value) throw new Error("Admin dashboard is not configured");
  return value;
}

function timingSafeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i += 1) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

async function sign(payload: string): Promise<string> {
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(`airone-admin:${getPasscode()}`),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const sig = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(payload));
  return Array.from(new Uint8Array(sig))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

/** Simple in-process throttle. Resets when the worker recycles. */
const attempts = new Map<string, { count: number; until: number }>();

export function checkRateLimit(bucket = "global"): void {
  const now = Date.now();
  const entry = attempts.get(bucket);
  if (entry && entry.until > now && entry.count >= 8) {
    throw new Error("Too many attempts. Try again in a few minutes.");
  }
  if (!entry || entry.until <= now) attempts.set(bucket, { count: 0, until: now + 1000 * 60 * 10 });
}

export function noteFailedAttempt(bucket = "global"): void {
  const entry = attempts.get(bucket);
  if (entry) entry.count += 1;
}

export async function createAdminSession(passcode: string): Promise<string | null> {
  const expected = getPasscode();
  if (!timingSafeEqual(passcode, expected)) return null;
  const expires = Date.now() + SESSION_MS;
  return `${expires}.${await sign(String(expires))}`;
}

export async function assertAdminSession(token: string | undefined): Promise<void> {
  if (!token) throw new Error("Not authorized");
  const [expiresRaw, signature] = token.split(".");
  const expires = Number(expiresRaw);
  if (!expiresRaw || !signature || !Number.isFinite(expires)) throw new Error("Not authorized");
  if (expires < Date.now()) throw new Error("Session expired. Enter the passcode again.");
  if (!timingSafeEqual(await sign(expiresRaw), signature)) throw new Error("Not authorized");
}

// Single-password admin auth. The session is a `<expiry>.<hmac>` string stored
// in an HttpOnly cookie and verified with Web Crypto, which works in both the
// Node and Edge runtimes (middleware).

export const ADMIN_COOKIE = "vx_admin_session";
export const SESSION_MAX_AGE_SECONDS = 60 * 60 * 12; // 12 hours

const encoder = new TextEncoder();

function toBase64Url(bytes: Uint8Array): string {
  let binary = "";
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

async function hmac(secret: string, message: string): Promise<string> {
  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const signature = await crypto.subtle.sign("HMAC", key, encoder.encode(message));
  return toBase64Url(new Uint8Array(signature));
}

/** Length-safe, data-independent string comparison. */
function safeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i += 1) {
    diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return diff === 0;
}

export function getAuthSecret(): string | null {
  return process.env.AUTH_SECRET || null;
}

export function getAdminPassword(): string | null {
  return process.env.ADMIN_PASSWORD || null;
}

/** True when the dashboard has been configured with the env vars it needs. */
export function isAuthConfigured(): boolean {
  return Boolean(getAuthSecret() && getAdminPassword());
}

export async function createSessionToken(nowMs: number): Promise<string> {
  const secret = getAuthSecret();
  if (!secret) throw new Error("AUTH_SECRET is not set");
  const expiry = String(nowMs + SESSION_MAX_AGE_SECONDS * 1000);
  return `${expiry}.${await hmac(secret, expiry)}`;
}

export async function verifySessionToken(
  token: string | undefined,
  nowMs: number
): Promise<boolean> {
  const secret = getAuthSecret();
  if (!secret || !token) return false;

  const separator = token.lastIndexOf(".");
  if (separator <= 0) return false;

  const expiry = token.slice(0, separator);
  const signature = token.slice(separator + 1);
  if (!/^\d+$/.test(expiry)) return false;
  if (Number(expiry) < nowMs) return false;

  return safeEqual(signature, await hmac(secret, expiry));
}

export async function verifyPassword(candidate: string): Promise<boolean> {
  const password = getAdminPassword();
  if (!password) return false;
  // Hash both sides so the comparison length never leaks the real password length.
  const secret = getAuthSecret() ?? password;
  return safeEqual(await hmac(secret, candidate), await hmac(secret, password));
}

// In-memory JWT cache shared by the auth client and the authenticated fetch
// helper. Tokens are never written to localStorage or sessionStorage.

type CachedToken = {
  token: string;
  expiresAt: number;
};

// Treat a token as expired slightly early so it is not sent while it is about
// to expire mid-request.
const EXPIRY_SKEW_MS = 30_000;
const FALLBACK_TTL_MS = 30_000;
const FAILURE_COOLDOWN_MS = 3_000;

let cachedToken: CachedToken | null = null;
let retryAfter = 0;

function decodeExpiry(token: string): number | null {
  try {
    const payloadPart = token.split(".")[1];

    if (!payloadPart) return null;

    const base64 = payloadPart.replace(/-/g, "+").replace(/_/g, "/");
    const padded = base64.padEnd(Math.ceil(base64.length / 4) * 4, "=");
    const payload = JSON.parse(atob(padded)) as { exp?: unknown };

    return typeof payload.exp === "number" ? payload.exp * 1000 : null;
  } catch {
    return null;
  }
}

export function readAuthToken(): string | null {
  if (!cachedToken) return null;

  if (cachedToken.expiresAt <= Date.now() + EXPIRY_SKEW_MS) {
    cachedToken = null;
    return null;
  }

  return cachedToken.token;
}

export function cacheAuthToken(token: string): void {
  const expiry = decodeExpiry(token);

  cachedToken = {
    token,
    expiresAt: expiry ?? Date.now() + FALLBACK_TTL_MS,
  };
}

export function canRequestAuthToken(): boolean {
  return Date.now() >= retryAfter;
}

export function markAuthTokenFailure(): void {
  retryAfter = Date.now() + FAILURE_COOLDOWN_MS;
}

export function clearAuthToken(): void {
  cachedToken = null;
  retryAfter = 0;
}

import {
  cacheAuthToken,
  canRequestAuthToken,
  clearAuthToken,
  markAuthTokenFailure,
  readAuthToken,
} from "./auth-token";

// Reuse a single in-flight token request so several API calls that start at
// the same time do not each ask Better Auth for a token.
let pendingTokenRequest: Promise<string | null> | null = null;

async function requestAuthToken(): Promise<string | null> {
  // The auth client is browser-only in this flow. Server components only use
  // public API routes, so they do not need a token.
  if (typeof window === "undefined") return null;

  try {
    const { authClient } = await import("./auth-client");
    const result = await authClient.token({
      fetchOptions: { credentials: "include" },
    });
    const token = result.data?.token;

    if (typeof token === "string" && token) {
      cacheAuthToken(token);
      return token;
    }
  } catch {
    // No active session or the token endpoint is unavailable. Callers fall
    // back to an unauthenticated request instead of crashing the page.
  }

  markAuthTokenFailure();
  return null;
}

export async function getAuthToken(): Promise<string | null> {
  const cached = readAuthToken();
  if (cached) return cached;

  if (!canRequestAuthToken()) return null;

  if (!pendingTokenRequest) {
    pendingTokenRequest = requestAuthToken().finally(() => {
      pendingTokenRequest = null;
    });
  }

  return pendingTokenRequest;
}

export function resetAuthToken(): void {
  clearAuthToken();
}

function withAuthHeader(
  init: RequestInit,
  token: string | null
): RequestInit {
  const headers = new Headers(init.headers);

  if (token) {
    headers.set("Authorization", `Bearer ${token}`);
  }

  return {
    credentials: "include",
    ...init,
    headers,
  };
}

/**
 * Fetch wrapper that attaches a Better Auth JWT as a Bearer token when one is
 * available. It keeps the session cookie for the token endpoint, retries once
 * after a 401 with a fresh token, and never logs token values.
 */
export async function authFetch(
  input: RequestInfo | URL,
  init: RequestInit = {}
): Promise<Response> {
  const token = await getAuthToken();
  const response = await fetch(input, withAuthHeader(init, token));

  if (response.status !== 401 || !token) return response;

  resetAuthToken();
  const retryToken = await getAuthToken();

  if (!retryToken) return response;

  return fetch(input, withAuthHeader(init, retryToken));
}

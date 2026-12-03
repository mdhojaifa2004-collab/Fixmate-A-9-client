
import { authFetch } from "./auth-fetch";

// Express backend-এর single source of truth।
export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5000";

export type ApiError = {
  status: number;
  message: string;
};

function extractMessage(
  payload: unknown,
  fallback: string
): string {
  if (
    typeof payload === "object" &&
    payload !== null &&
    "message" in payload &&
    typeof (payload as { message: unknown }).message === "string" &&
    (payload as { message: string }).message
  ) {
    return (payload as { message: string }).message;
  }

  return fallback;
}

export function getApiErrorMessage(
  error: unknown,
  fallback: string
): string {
  if (error instanceof Error && error.message) return error.message;

  if (typeof error === "object" && error !== null && "message" in error) {
    return extractMessage(error, fallback);
  }

  return fallback;
}

async function toApiError(
  path: string,
  response: Response
): Promise<ApiError> {
  const fallback = `Request to ${path} failed (${response.status})`;

  let payload: unknown = null;

  try {
    payload = await response.json();
  } catch {
    // Non-JSON response
  }

  return {
    status: response.status,
    message: extractMessage(payload, fallback),
  };
}

// GET request
export async function apiGet<T>(path: string): Promise<T> {
  const response = await authFetch(`${API_BASE_URL}${path}`, {
    method: "GET",
    credentials: "include",
    headers: {
      Accept: "application/json",
    },
  });

  if (!response.ok) {
    throw await toApiError(path, response);
  }

  return (await response.json()) as T;
}

// POST request
export async function apiPost<T>(
  path: string,
  body: unknown
): Promise<T> {
  const response = await authFetch(`${API_BASE_URL}${path}`, {
    method: "POST",
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify(body),
  });

  if (!response.ok) {
    throw await toApiError(path, response);
  }

  return (await response.json()) as T;
}

// PATCH request
export async function apiPatch<T>(
  path: string,
  body: unknown
): Promise<T> {
  const response = await authFetch(`${API_BASE_URL}${path}`, {
    method: "PATCH",
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify(body),
  });

  if (!response.ok) {
    throw await toApiError(path, response);
  }

  return (await response.json()) as T;
}

// DELETE request
export async function apiDelete<T>(path: string): Promise<T> {
  const response = await authFetch(`${API_BASE_URL}${path}`, {
    method: "DELETE",
    credentials: "include",
    headers: {
      Accept: "application/json",
    },
  });

  if (!response.ok) {
    throw await toApiError(path, response);
  }

  return (await response.json()) as T;
}

// Express backend-এর single source of truth।
// `.env`-এ NEXT_PUBLIC_API_URL থাকলে সেটি ব্যবহার হবে, না থাকলে localhost:5000।
export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5000";

export type ApiError = {
  status: number;
  message: string;
};

/** GET request পাঠিয়ে JSON ফেরত দেয়, ব্যর্থ হলে ApiError throw করে। */
export async function apiGet<T>(path: string): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: { Accept: "application/json" },
  });

  if (!response.ok) {
    const error: ApiError = {
      status: response.status,
      message: `Request to ${path} failed (${response.status})`,
    };
    throw error;
  }

  return (await response.json()) as T;
}

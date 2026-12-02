import { API_BASE_URL } from "@/lib/api";
import { authFetch } from "@/lib/auth-fetch";

export const MAX_PROFILE_PHOTO_BYTES = 5 * 1024 * 1024;

export const MAX_PROFILE_PHOTO_LABEL = "5MB";

export const ALLOWED_PROFILE_PHOTO_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
] as const;

/**
 * Returns a human readable error when the selected file cannot be uploaded,
 * or null when the file is acceptable.
 */
export function getProfilePhotoError(file: File): string | null {
  if (
    !ALLOWED_PROFILE_PHOTO_TYPES.includes(
      file.type as (typeof ALLOWED_PROFILE_PHOTO_TYPES)[number]
    )
  ) {
    return "Please select a JPG, PNG or WEBP image.";
  }

  if (file.size > MAX_PROFILE_PHOTO_BYTES) {
    return `Image size must be less than ${MAX_PROFILE_PHOTO_LABEL}.`;
  }

  if (file.size === 0) {
    return "The selected image is empty.";
  }

  return null;
}

type ProfilePhotoResponse = {
  success?: boolean;
  photo?: string;
  message?: string;
};

/**
 * Uploads the image through the Express backend, which stores it on ImgBB
 * with the server-only API key and saves the URL on the logged-in user's
 * own profile document. Returns the saved photo URL.
 */
export async function uploadProfilePhoto(file: File): Promise<string> {
  const formData = new FormData();
  formData.append("image", file);

  const response = await authFetch(`${API_BASE_URL}/api/profile/photo`, {
    method: "POST",
    body: formData,
    credentials: "include",
  });

  let result: ProfilePhotoResponse | null = null;

  try {
    result = (await response.json()) as ProfilePhotoResponse;
  } catch {
    result = null;
  }

  if (!response.ok || !result?.success || !result.photo) {
    throw new Error(result?.message || "Image upload failed");
  }

  return result.photo;
}

/**
 * Two uppercase initials from the user's display name, used when no photo
 * has been uploaded yet.
 */
export function getInitials(name: string | null | undefined): string {
  const words = (name ?? "")
    .trim()
    .split(/\s+/)
    .filter(Boolean);

  if (words.length === 0) return "FM";

  const letters = words
    .slice(0, 2)
    .map((word) => word.charAt(0).toUpperCase())
    .join("");

  return letters.length > 0 ? letters : "FM";
}

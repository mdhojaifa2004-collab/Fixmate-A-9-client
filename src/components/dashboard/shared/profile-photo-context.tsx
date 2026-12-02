"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { API_BASE_URL } from "@/lib/api";
import { authFetch } from "@/lib/auth-fetch";
import { useSession } from "@/lib/auth-client";
import {
  getProfilePhotoError,
  uploadProfilePhoto,
} from "@/lib/profile-photo";

type ProfilePhotoState = {
  name: string;
  email: string;
  role: string;
  photo: string | null;
};

export type UploadPhotoResult =
  | { ok: true; photo: string }
  | { ok: false; error: string };

type ProfilePhotoContextValue = ProfilePhotoState & {
  isLoadingProfile: boolean;
  isUploadingPhoto: boolean;
  photoError: string | null;
  uploadPhoto: (file: File) => Promise<UploadPhotoResult>;
  clearPhotoError: () => void;
};

const EMPTY_STATE: ProfilePhotoState = {
  name: "",
  email: "",
  role: "",
  photo: null,
};

const ProfilePhotoContext =
  createContext<ProfilePhotoContextValue | null>(null);

type ProfileResponse = {
  success?: boolean;
  user?: {
    name?: string;
    email?: string;
    role?: string;
    photo?: string;
  };
};

/**
 * One shared profile source for every dashboard (customer, technician and
 * admin). It is mounted once in the dashboard layout, so the navbar avatar
 * of all three roles is driven by the same state and the same upload call.
 */
export function ProfilePhotoProvider({ children }: { children: ReactNode }) {
  const { data: session } = useSession();

  const [state, setState] = useState<ProfilePhotoState>(EMPTY_STATE);
  const [isLoadingProfile, setIsLoadingProfile] = useState(true);
  const [isUploadingPhoto, setIsUploadingPhoto] = useState(false);
  const [photoError, setPhotoError] = useState<string | null>(null);

  // The saved photo must survive a page refresh, so it is read from the
  // backend profile of the logged-in user on mount.
  useEffect(() => {
    let isActive = true;

    const loadProfile = async () => {
      try {
        const response = await authFetch(`${API_BASE_URL}/api/profile`, {
          method: "GET",
          credentials: "include",
          cache: "no-store",
          headers: { Accept: "application/json" },
        });

        if (!response.ok) return;

        const result = (await response.json()) as ProfileResponse;
        const user = result.user;

        if (!result.success || !user || !isActive) return;

        setState({
          name: user.name ?? "",
          email: user.email ?? "",
          role: user.role ?? "",
          photo: user.photo ? user.photo : null,
        });
      } catch {
        // The session values below remain as the fallback.
      } finally {
        if (isActive) setIsLoadingProfile(false);
      }
    };

    loadProfile();

    return () => {
      isActive = false;
    };
  }, []);

  const uploadPhoto = useCallback(
    async (file: File): Promise<UploadPhotoResult> => {
      const validationError = getProfilePhotoError(file);

      if (validationError) {
        setPhotoError(validationError);
        return { ok: false, error: validationError };
      }

      setIsUploadingPhoto(true);
      setPhotoError(null);

      try {
        const photoUrl = await uploadProfilePhoto(file);

        // Update the navbar avatar immediately, no logout needed.
        setState((previous) => ({ ...previous, photo: photoUrl }));

        return { ok: true, photo: photoUrl };
      } catch (error) {
        const message =
          error instanceof Error && error.message
            ? error.message
            : "Image upload failed";

        setPhotoError(message);

        return { ok: false, error: message };
      } finally {
        setIsUploadingPhoto(false);
      }
    },
    []
  );

  const clearPhotoError = useCallback(() => {
    setPhotoError(null);
  }, []);

  const sessionRole = (session?.user as { role?: string } | undefined)?.role;

  const value = useMemo<ProfilePhotoContextValue>(
    () => ({
      name: state.name || session?.user?.name || "",
      email: state.email || session?.user?.email || "",
      role: state.role || sessionRole || "",
      photo: state.photo,
      isLoadingProfile,
      isUploadingPhoto,
      photoError,
      uploadPhoto,
      clearPhotoError,
    }),
    [
      state,
      session?.user?.name,
      session?.user?.email,
      sessionRole,
      isLoadingProfile,
      isUploadingPhoto,
      photoError,
      uploadPhoto,
      clearPhotoError,
    ]
  );

  return (
    <ProfilePhotoContext.Provider value={value}>
      {children}
    </ProfilePhotoContext.Provider>
  );
}

export function useProfilePhoto(): ProfilePhotoContextValue {
  const context = useContext(ProfilePhotoContext);

  if (!context) {
    throw new Error(
      "useProfilePhoto must be used inside a ProfilePhotoProvider"
    );
  }

  return context;
}

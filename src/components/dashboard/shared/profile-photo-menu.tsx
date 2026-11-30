"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import {
  Camera,
  Check,
  ImageUp,
  Loader2,
  ShieldCheck,
  UserRound,
} from "lucide-react";
import { useProfilePhoto } from "@/components/dashboard/shared/profile-photo-context";
import { getInitials, MAX_PROFILE_PHOTO_LABEL } from "@/lib/profile-photo";

const PROFILE_ROUTES: Record<string, string> = {
  customer: "/dashboard/customer-dashboard/profile",
  technician: "/dashboard/technician-dashboard/profile",
  admin: "/dashboard/admin-dashboard/profile",
};

const ROLE_LABELS: Record<string, string> = {
  customer: "Customer",
  technician: "Service Provider",
  admin: "Administrator",
};

type ProfilePhotoMenuProps = {
  /** Hide the name/role text block on layouts that render it themselves. */
  showDetails?: boolean;
};

/**
 * Single navbar avatar + photo upload control shared by the customer,
 * technician and admin dashboards. All state comes from
 * ProfilePhotoProvider, so there is exactly one upload implementation.
 */
export function ProfilePhotoMenu({ showDetails = true }: ProfilePhotoMenuProps) {
  const {
    name,
    email,
    role,
    photo,
    isUploadingPhoto,
    photoError,
    uploadPhoto,
    clearPhotoError,
  } = useProfilePhoto();

  const [isOpen, setIsOpen] = useState(false);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  const containerRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const closeMenu = useCallback(() => {
    setIsOpen(false);
    clearPhotoError();
  }, [clearPhotoError]);

  useEffect(() => {
    if (!isOpen) return;

    const handlePointerDown = (event: MouseEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) {
        closeMenu();
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeMenu();
    };

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, closeMenu]);

  // Release the local preview object URL when it is replaced or unmounted.
  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  const handleFileChange = async (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];

    // Allow selecting the same file again later.
    event.target.value = "";

    if (!file) return;

    // Preview the chosen image immediately, before it finishes uploading.
    setPreviewUrl(URL.createObjectURL(file));

    const result = await uploadPhoto(file);

    setPreviewUrl(null);

    if (result.ok) {
      toast.success("Profile photo updated successfully!");
      setIsOpen(false);
    }

    // Failures stay visible inside the open menu via photoError.
  };

  const roleLabel = ROLE_LABELS[role] ?? "";
  const profileHref = PROFILE_ROUTES[role] ?? null;
  const initials = getInitials(name);
  const avatarSource = isUploadingPhoto && previewUrl ? previewUrl : photo;

  return (
    <div ref={containerRef} className="relative">
      <div className="flex items-center gap-3">
        {showDetails && (
          <div className="hidden text-right sm:block">
            <p className="text-sm font-medium text-[#F8FAFC]">
              {name || "FixMate User"}
            </p>
            <p className="text-xs text-[#94A3B8]">{roleLabel}</p>
          </div>
        )}

        <button
          type="button"
          onClick={() => (isOpen ? closeMenu() : setIsOpen(true))}
          aria-haspopup="menu"
          aria-expanded={isOpen}
          aria-label="Profile photo options"
          className="group relative flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#6366F1] font-semibold text-white ring-2 ring-transparent transition hover:ring-[#6366F1]/50 focus:outline-none focus-visible:ring-[#6366F1]"
        >
          {avatarSource ? (
            <img
              src={avatarSource}
              alt="Profile photo"
              className="h-full w-full object-cover"
            />
          ) : (
            <span className="text-sm">{initials}</span>
          )}

          {isUploadingPhoto ? (
            <span className="absolute inset-0 flex items-center justify-center bg-black/60">
              <Loader2 size={18} className="animate-spin" />
            </span>
          ) : (
            <span className="absolute inset-0 flex items-center justify-center bg-black/45 opacity-0 transition group-hover:opacity-100 group-focus-visible:opacity-100">
              <Camera size={16} />
            </span>
          )}
        </button>
      </div>

      {isOpen && (
        <div
          role="menu"
          className="absolute right-0 top-full z-50 mt-3 w-64 overflow-hidden rounded-2xl border border-[#293449] bg-[#151D2E] shadow-2xl shadow-black/40"
        >
          <div className="border-b border-[#293449] px-4 py-3">
            <p className="truncate text-sm font-semibold text-[#F8FAFC]">
              {name || "FixMate User"}
            </p>
            <p className="mt-0.5 truncate text-xs text-[#94A3B8]">{email}</p>

            {roleLabel && (
              <span className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-[#6366F1]/15 px-2.5 py-1 text-[11px] font-semibold text-[#A5B4FC]">
                <ShieldCheck size={12} />
                {roleLabel}
              </span>
            )}
          </div>

          <div className="p-2">
            <button
              type="button"
              role="menuitem"
              onClick={() => fileInputRef.current?.click()}
              disabled={isUploadingPhoto}
              className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-[#F8FAFC] transition hover:bg-[#1c2940] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isUploadingPhoto ? (
                <Loader2 size={18} className="animate-spin text-[#A5B4FC]" />
              ) : photo ? (
                <ImageUp size={18} className="text-[#A5B4FC]" />
              ) : (
                <Camera size={18} className="text-[#A5B4FC]" />
              )}

              {isUploadingPhoto
                ? "Uploading..."
                : photo
                  ? "Change photo"
                  : "Upload photo"}
            </button>

            {profileHref && (
              <Link
                href={profileHref}
                role="menuitem"
                onClick={closeMenu}
                className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-[#F8FAFC] transition hover:bg-[#1c2940]"
              >
                <UserRound size={18} className="text-[#A5B4FC]" />
                View profile
              </Link>
            )}
          </div>

          {photoError ? (
            <p className="border-t border-[#293449] px-4 py-3 text-xs leading-5 text-[#FCA5A5]">
              {photoError}
            </p>
          ) : (
            <p className="flex items-center gap-1.5 border-t border-[#293449] px-4 py-2.5 text-[11px] text-[#64748B]">
              <Check size={12} />
              JPG, PNG or WEBP. Maximum {MAX_PROFILE_PHOTO_LABEL}.
            </p>
          )}

          <input
            ref={fileInputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={handleFileChange}
            className="hidden"
          />
        </div>
      )}
    </div>
  );
}

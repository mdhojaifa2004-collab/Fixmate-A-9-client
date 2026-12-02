
"use client";

import { useEffect, useRef, useState } from "react";
import { useProfilePhoto } from "@/components/dashboard/shared/profile-photo-context";
import {
  apiGet,
  apiPatch,
  getApiErrorMessage,
} from "@/lib/api";
import { toast } from "sonner";

type ProfileData = {
  name: string;
  email: string;
  phone: string;
  address: string;
  gender: string;
  dateOfBirth: string;
  bio: string;
};

type ProfileResponse = {
  success: boolean;
  user: {
    name?: string;
    email?: string;
    phone?: string;
    address?: string;
    gender?: string;
    dateOfBirth?: string;
    bio?: string;
  };
};

const initialProfile: ProfileData = {
  name: "",
  email: "",
  phone: "",
  address: "",
  gender: "",
  dateOfBirth: "",
  bio: "",
};

export default function CustomerProfilePage() {
  const [profile, setProfile] = useState<ProfileData>(initialProfile);
  const [savedProfile, setSavedProfile] =
    useState<ProfileData>(initialProfile);

  const [isEditing, setIsEditing] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [message, setMessage] = useState("");

  const {
    photo,
    isUploadingPhoto: isUploading,
    uploadPhoto,
  } = useProfilePhoto();

  const fileInputRef = useRef<HTMLInputElement>(null);

  // Load the logged-in customer's profile from the backend.
  useEffect(() => {
    let cancelled = false;

    const loadProfile = async () => {
      try {
        const data = await apiGet<ProfileResponse>("/api/profile");

        if (cancelled) return;

        const user = data.user;

        const loadedProfile: ProfileData = {
          name: user.name || "",
          email: user.email || "",
          phone: user.phone || "",
          address: user.address || "",
          gender: user.gender || "",
          dateOfBirth: user.dateOfBirth
            ? user.dateOfBirth.slice(0, 10)
            : "",
          bio: user.bio || "",
        };

        setProfile(loadedProfile);
        setSavedProfile(loadedProfile);
      } catch (error) {
        if (cancelled) return;

        const errorMessage = getApiErrorMessage(
          error,
          "Could not load your profile."
        );

        setMessage(errorMessage);
        toast.error(errorMessage);
      } finally {
        if (!cancelled) {
          setIsLoading(false);
        }
      }
    };

    loadProfile();

    return () => {
      cancelled = true;
    };
  }, []);

  // Update the form state when an input changes.
  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;

    setProfile((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Upload the profile image through the shared upload system.
  const handlePhotoChange = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];

    e.target.value = "";

    if (!file) return;

    setMessage("");

    try {
      const result = await uploadPhoto(file);

      if (result.ok) {
        setMessage("Profile photo uploaded successfully!");
        toast.success("Profile photo uploaded successfully!");
      } else {
        setMessage(result.error);
        toast.error(result.error);
      }
    } catch (error) {
      const errorMessage = getApiErrorMessage(
        error,
        "Could not upload your profile photo."
      );

      setMessage(errorMessage);
      toast.error(errorMessage);
    }
  };

  // Save profile information to the backend.
  const handleSave = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    if (!profile.name.trim()) {
      setMessage("Full name is required.");
      toast.error("Full name is required.");
      return;
    }

    if (!profile.phone.trim()) {
      setMessage("Phone number is required.");
      toast.error("Phone number is required.");
      return;
    }

    if (isUploading) {
      toast.error("Please wait until your photo upload finishes.");
      return;
    }

    setIsSaving(true);
    setMessage("");

    try {
      const data = await apiPatch<ProfileResponse>("/api/profile", {
        name: profile.name.trim(),
        phone: profile.phone.trim(),
        address: profile.address,
        gender: profile.gender,
        dateOfBirth: profile.dateOfBirth,
        bio: profile.bio,
      });

      const user = data.user;

      // Use the data returned by the backend as the saved profile.
      const updatedProfile: ProfileData = {
        name: user.name || "",
        email: user.email || profile.email,
        phone: user.phone || "",
        address: user.address || "",
        gender: user.gender || "",
        dateOfBirth: user.dateOfBirth
          ? user.dateOfBirth.slice(0, 10)
          : "",
        bio: user.bio || "",
      };

      setProfile(updatedProfile);
      setSavedProfile(updatedProfile);
      setIsEditing(false);
      setMessage("Profile updated successfully!");

      toast.success("Profile updated successfully!");
    } catch (error) {
      const errorMessage = getApiErrorMessage(
        error,
        "Could not update your profile."
      );

      setMessage(errorMessage);
      toast.error(errorMessage);
    } finally {
      setIsSaving(false);
    }
  };

  // Restore the last successfully saved profile.
  const handleCancel = () => {
    setProfile(savedProfile);
    setIsEditing(false);
    setMessage("");
  };

  const completionFields = [
    profile.name,
    profile.phone,
    profile.address,
    profile.gender,
    profile.dateOfBirth,
    profile.bio,
    photo,
  ];

  const completedFields = completionFields.filter(
    (field) => Boolean(field && String(field).trim())
  ).length;

  const completion = Math.round(
    (completedFields / completionFields.length) * 100
  );

  const inputClass =
    "w-full rounded-xl border border-[#293449] bg-[#090F1D] px-4 py-3 text-sm text-[#F8FAFC] outline-none transition placeholder:text-[#64748B] focus:border-[#6366F1] focus:ring-2 focus:ring-[#6366F1]/20 disabled:cursor-not-allowed disabled:opacity-60";

  const labelClass =
    "mb-2 block text-sm font-medium text-[#CBD5E1]";

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      {/* Page Heading */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-2xl font-bold text-[#F8FAFC]">
            My Profile
          </h2>
          <p className="mt-1 text-sm text-[#94A3B8]">
            Manage your personal information and account details.
          </p>
        </div>

        {!isEditing && (
          <button
            type="button"
            disabled={isLoading}
            onClick={() => {
              setIsEditing(true);
              setMessage("");
            }}
            className="flex items-center justify-center gap-2 rounded-xl bg-[#6366F1] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#5558E8] disabled:opacity-50"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 20h9" />
              <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L8 18l-4 1 1-4Z" />
            </svg>
            Edit Profile
          </button>
        )}
      </div>

      {/* Feedback */}
      {message && (
        <div
          className={`rounded-xl border px-4 py-3 text-sm ${
            message.includes("successfully")
              ? "border-[#22C55E]/30 bg-[#22C55E]/10 text-[#22C55E]"
              : "border-[#EF4444]/30 bg-[#EF4444]/10 text-[#EF4444]"
          }`}
        >
          {message}
        </div>
      )}

      {isLoading ? (
        <div className="rounded-2xl border border-[#293449] bg-[#151D2E] p-8 text-center text-sm text-[#94A3B8]">
          Loading your profile...
        </div>
      ) : (
        <form onSubmit={handleSave} className="space-y-6">
          {/* Profile Overview */}
          <section className="overflow-hidden rounded-2xl border border-[#293449] bg-[#151D2E]">
            <div className="border-b border-[#293449] px-5 py-5 sm:px-7">
              <h3 className="font-semibold text-[#F8FAFC]">
                Profile Overview
              </h3>
              <p className="mt-1 text-xs text-[#94A3B8]">
                Your personal profile information.
              </p>
            </div>

            <div className="flex flex-col gap-6 p-5 sm:flex-row sm:items-center sm:p-7">
              {/* Profile Photo */}
              <div className="relative mx-auto sm:mx-0">
                <div className="flex h-28 w-28 items-center justify-center overflow-hidden rounded-full border-4 border-[#293449] bg-[#6366F1]/20 text-3xl font-bold text-[#A5B4FC]">
                  {photo ? (
                    <img
                      src={photo}
                      alt="Profile"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    profile.name.charAt(0).toUpperCase() || "S"
                  )}
                </div>

                {isEditing && (
                  <>
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      disabled={isUploading || isSaving}
                      aria-label="Change profile photo"
                      className="absolute bottom-0 right-0 flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#151D2E] bg-[#6366F1] text-white transition hover:bg-[#5558E8] disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      {isUploading ? (
                        <span className="text-xs">...</span>
                      ) : (
                        <svg
                          width="17"
                          height="17"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                        >
                          <path d="M12 20h9" />
                          <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L8 18l-4 1 1-4Z" />
                        </svg>
                      )}
                    </button>

                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      onChange={handlePhotoChange}
                      className="hidden"
                    />
                  </>
                )}
              </div>

              <div className="flex-1 text-center sm:text-left">
                <h3 className="text-xl font-bold text-[#F8FAFC]">
                  {profile.name || "Your Name"}
                </h3>

                <p className="mt-1 text-sm text-[#94A3B8]">
                  {profile.email}
                </p>

                <p className="mt-3 inline-flex rounded-full border border-[#6366F1]/30 bg-[#6366F1]/10 px-3 py-1 text-xs font-medium text-[#A5B4FC]">
                  Customer Account
                </p>

                {isEditing && (
                  <p className="mt-3 text-xs text-[#64748B]">
                    {isUploading
                      ? "Uploading your photo..."
                      : "JPG, PNG or WEBP. Maximum size 5MB."}
                  </p>
                )}
              </div>
            </div>
          </section>

          {/* Profile Completion */}
          <section className="rounded-2xl border border-[#293449] bg-[#151D2E] p-5 sm:p-7">
            <div className="mb-3 flex items-center justify-between">
              <div>
                <h3 className="font-semibold text-[#F8FAFC]">
                  Profile Completion
                </h3>
                <p className="mt-1 text-xs text-[#94A3B8]">
                  Complete your information to improve your profile.
                </p>
              </div>

              <span className="text-lg font-bold text-[#A5B4FC]">
                {completion}%
              </span>
            </div>

            <div className="h-2 overflow-hidden rounded-full bg-[#293449]">
              <div
                className="h-full rounded-full bg-[#6366F1] transition-all duration-500"
                style={{ width: `${completion}%` }}
              />
            </div>
          </section>

          {/* Personal Information */}
          <section className="rounded-2xl border border-[#293449] bg-[#151D2E]">
            <div className="border-b border-[#293449] px-5 py-5 sm:px-7">
              <h3 className="font-semibold text-[#F8FAFC]">
                Personal Information
              </h3>
              <p className="mt-1 text-xs text-[#94A3B8]">
                Update your personal details.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-5 p-5 sm:grid-cols-2 sm:p-7">
              <div>
                <label className={labelClass}>Full Name</label>
                <input
                  name="name"
                  value={profile.name}
                  onChange={handleChange}
                  disabled={!isEditing || isSaving}
                  placeholder="Enter your full name"
                  className={inputClass}
                />
              </div>

              <div>
                <label className={labelClass}>Email Address</label>
                <input
                  type="email"
                  value={profile.email}
                  readOnly
                  className={inputClass}
                />
                <p className="mt-1 text-xs text-[#64748B]">
                  Email cannot be changed here.
                </p>
              </div>

              <div>
                <label className={labelClass}>Phone Number</label>
                <input
                  type="tel"
                  name="phone"
                  value={profile.phone}
                  onChange={handleChange}
                  disabled={!isEditing || isSaving}
                  placeholder="+880 1XXXXXXXXX"
                  className={inputClass}
                />
              </div>

              <div>
                <label className={labelClass}>Gender</label>
                <select
                  name="gender"
                  value={profile.gender}
                  onChange={handleChange}
                  disabled={!isEditing || isSaving}
                  className={inputClass}
                >
                  <option value="">Select Gender</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Prefer not to say">
                    Prefer not to say
                  </option>
                </select>
              </div>

              <div>
                <label className={labelClass}>Date of Birth</label>
                <input
                  type="date"
                  name="dateOfBirth"
                  value={profile.dateOfBirth}
                  onChange={handleChange}
                  disabled={!isEditing || isSaving}
                  className={inputClass}
                />
              </div>

              <div>
                <label className={labelClass}>Area / City</label>
                <input
                  name="address"
                  value={profile.address}
                  onChange={handleChange}
                  disabled={!isEditing || isSaving}
                  placeholder="Enter your area or city"
                  className={inputClass}
                />
              </div>

              <div className="sm:col-span-2">
                <label className={labelClass}>About Me / Bio</label>
                <textarea
                  name="bio"
                  value={profile.bio}
                  onChange={handleChange}
                  disabled={!isEditing || isSaving}
                  rows={4}
                  maxLength={300}
                  placeholder="Write a short description about yourself..."
                  className={`${inputClass} resize-none`}
                />
                <p className="mt-1 text-right text-xs text-[#64748B]">
                  {profile.bio.length}/300 characters
                </p>
              </div>
            </div>
          </section>

          {/* Account Information */}
          <section className="rounded-2xl border border-[#293449] bg-[#151D2E] p-5 sm:p-7">
            <h3 className="font-semibold text-[#F8FAFC]">
              Account Information
            </h3>

            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-[#293449] bg-[#090F1D] p-4">
                <p className="text-xs text-[#94A3B8]">Account Type</p>
                <p className="mt-2 text-sm font-semibold text-[#F8FAFC]">
                  Customer
                </p>
              </div>

              <div className="rounded-xl border border-[#293449] bg-[#090F1D] p-4">
                <p className="text-xs text-[#94A3B8]">Account Status</p>
                <p className="mt-2 flex items-center gap-2 text-sm font-semibold text-[#22C55E]">
                  <span className="h-2 w-2 rounded-full bg-[#22C55E]" />
                  Active
                </p>
              </div>
            </div>
          </section>

          {/* Action Buttons */}
          {isEditing && (
            <div className="flex flex-col-reverse justify-end gap-3 sm:flex-row">
              <button
                type="button"
                onClick={handleCancel}
                disabled={isUploading || isSaving}
                className="rounded-xl border border-[#293449] px-6 py-3 text-sm font-semibold text-[#CBD5E1] transition hover:bg-[#151D2E] disabled:opacity-50"
              >
                Cancel
              </button>

              <button
                type="submit"
                disabled={isUploading || isSaving}
                className="rounded-xl bg-[#6366F1] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#5558E8] disabled:cursor-not-allowed disabled:opacity-50"
              >
                {isSaving ? "Saving..." : "Save Changes"}
              </button>
            </div>
          )}
        </form>
      )}
    </div>
  );
}

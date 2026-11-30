
"use client";

import { useEffect, useRef, useState } from "react";
import {
  User,
  Mail,
  Phone,
  ShieldCheck,
  Camera,
  Save,
  MapPin,
  FileText,
  Lock,
} from "lucide-react";
import { toast } from "sonner";

type AdminProfile = {
  name: string;
  email: string;
  phone: string;
  role: string;
  address: string;
  bio: string;
  photo: string;
};

const initialProfile: AdminProfile = {
  name: "",
  email: "",
  phone: "",
  role: "Administrator",
  address: "",
  bio: "",
  photo: "",
};

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

export default function AdminProfilePage() {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [profile, setProfile] = useState<AdminProfile>(initialProfile);
  const [originalProfile, setOriginalProfile] =
    useState<AdminProfile>(initialProfile);

  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [isUploading, setIsUploading] = useState(false);

  // Load logged-in admin profile
  useEffect(() => {
    const loadProfile = async () => {
      try {
        const response = await fetch(`${API_URL}/api/profile`, {
          method: "GET",
          credentials: "include",
        });

        const result = await response.json();

        if (!response.ok || !result.success) {
          throw new Error(result.message || "Failed to load profile.");
        }

        const data = result.user || result.profile;

        if (!data) {
          throw new Error("Profile data not found.");
        }

        const loadedProfile: AdminProfile = {
          name: data.name || "",
          email: data.email || "",
          phone: data.phone || "",
          role: data.role || "Administrator",
          address: data.address || "",
          bio: data.bio || "",
          photo: data.photo || "",
        };

        setProfile(loadedProfile);
        setOriginalProfile(loadedProfile);
      } catch (error) {
        toast.error(
          error instanceof Error
            ? error.message
            : "Unable to load admin profile."
        );
      } finally {
        setIsLoading(false);
      }
    };

    loadProfile();
  }, []);

  // Handle input changes
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;

    setProfile((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Upload admin profile photo through backend to ImgBB
  const handleImageChange = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
      toast.error("Please select a JPG, PNG or WEBP image.");
      e.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      toast.error("Image size must be less than 5MB.");
      e.target.value = "";
      return;
    }

    const formData = new FormData();
    formData.append("image", file);

    setIsUploading(true);

    try {
      const response = await fetch(`${API_URL}/api/profile/photo`, {
        method: "POST",
        credentials: "include",
        body: formData,
      });

      const result = await response.json();

      if (!response.ok || !result.success || !result.photo) {
        throw new Error(result.message || "Photo upload failed.");
      }

      setProfile((prev) => ({
        ...prev,
        photo: result.photo,
      }));

      toast.success("Profile photo uploaded successfully!");
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Failed to upload profile photo."
      );
    } finally {
      setIsUploading(false);
      e.target.value = "";
    }
  };

  // Save admin profile information
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!profile.name.trim() || !profile.phone.trim()) {
      toast.error("Name and phone number are required.");
      return;
    }

    if (isUploading) {
      toast.error("Please wait until photo upload finishes.");
      return;
    }

    setIsSaving(true);

    try {
      const response = await fetch(`${API_URL}/api/profile`, {
        method: "PATCH",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: profile.name,
          phone: profile.phone,
          address: profile.address,
          bio: profile.bio,
          photo: profile.photo,
        }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Profile update failed.");
      }

      const updatedData = result.user || result.profile || {};

      const updatedProfile: AdminProfile = {
        ...profile,
        ...updatedData,
      };

      setProfile(updatedProfile);
      setOriginalProfile(updatedProfile);

      toast.success("Admin profile updated successfully!");
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Profile update failed."
      );
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading) {
    return (
      <div className="py-20 text-center text-slate-400">
        Loading admin profile...
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl space-y-7">
      {/* Heading */}
      <div>
        <h2 className="text-2xl font-bold">Admin Profile</h2>
        <p className="mt-2 text-sm text-slate-400">
          Manage your account information and profile details.
        </p>
      </div>

      {/* Profile Card */}
      <section className="rounded-2xl border border-[#253044] bg-[#151e30] p-6 sm:p-8">
        <div className="flex flex-col items-center gap-5 sm:flex-row">
          <div className="relative">
            <div className="flex h-28 w-28 items-center justify-center overflow-hidden rounded-full border-4 border-[#293449] bg-indigo-500/10 text-3xl font-bold text-indigo-400">
              {profile.photo ? (
                <img
                  src={profile.photo}
                  alt="Admin profile"
                  className="h-full w-full object-cover"
                />
              ) : (
                profile.name.charAt(0).toUpperCase() || "A"
              )}
            </div>

            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              disabled={isUploading || isSaving}
              className="absolute bottom-0 right-0 flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#151e30] bg-indigo-600 text-white transition hover:bg-indigo-500 disabled:cursor-not-allowed disabled:opacity-50"
              aria-label="Upload profile image"
            >
              {isUploading ? (
                <span className="text-xs">...</span>
              ) : (
                <Camera size={16} />
              )}
            </button>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={handleImageChange}
              disabled={isUploading || isSaving}
              className="hidden"
            />
          </div>

          <div className="text-center sm:text-left">
            <h3 className="text-xl font-bold">
              {profile.name || "Admin User"}
            </h3>

            <p className="mt-1 text-sm text-slate-400">
              {profile.email}
            </p>

            <span className="mt-3 inline-flex items-center gap-2 rounded-full bg-indigo-500/10 px-3 py-1.5 text-xs font-semibold text-indigo-400">
              <ShieldCheck size={14} />
              {profile.role}
            </span>

            <p className="mt-3 text-xs text-slate-500">
              {isUploading
                ? "Uploading profile photo..."
                : "JPG, PNG or WEBP. Maximum file size 5MB."}
            </p>
          </div>
        </div>
      </section>

      {/* Profile Form */}
      <form
        onSubmit={handleSubmit}
        className="rounded-2xl border border-[#253044] bg-[#151e30] p-6 sm:p-8"
      >
        <div className="mb-7">
          <h3 className="text-lg font-bold">Personal Information</h3>
          <p className="mt-1 text-sm text-slate-400">
            Update your personal details.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {/* Full Name */}
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-300">
              Full Name
            </label>
            <div className="relative">
              <User
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500"
              />
              <input
                name="name"
                value={profile.name}
                onChange={handleChange}
                disabled={isSaving || isUploading}
                required
                className="w-full rounded-xl border border-[#293449] bg-[#101827] py-3 pl-10 pr-4 text-sm text-white outline-none focus:border-indigo-500 disabled:cursor-not-allowed disabled:opacity-60"
                placeholder="Enter your name"
              />
            </div>
          </div>

          {/* Email */}
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-300">
              Email Address
            </label>
            <div className="relative">
              <Mail
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500"
              />
              <input
                type="email"
                value={profile.email}
                readOnly
                className="w-full cursor-not-allowed rounded-xl border border-[#293449] bg-[#0b1220] py-3 pl-10 pr-4 text-sm text-slate-500 outline-none"
              />
              <Lock
                size={15}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-600"
              />
            </div>
            <p className="mt-1 text-xs text-slate-500">
              Email cannot be changed here.
            </p>
          </div>

          {/* Phone */}
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-300">
              Phone Number
            </label>
            <div className="relative">
              <Phone
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500"
              />
              <input
                name="phone"
                value={profile.phone}
                onChange={handleChange}
                disabled={isSaving || isUploading}
                className="w-full rounded-xl border border-[#293449] bg-[#101827] py-3 pl-10 pr-4 text-sm text-white outline-none focus:border-indigo-500 disabled:cursor-not-allowed disabled:opacity-60"
                placeholder="Enter phone number"
              />
            </div>
          </div>

          {/* Role */}
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-300">
              Account Role
            </label>
            <div className="relative">
              <ShieldCheck
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500"
              />
              <input
                value={profile.role}
                readOnly
                className="w-full cursor-not-allowed rounded-xl border border-[#293449] bg-[#0b1220] py-3 pl-10 pr-4 text-sm text-slate-500 outline-none"
              />
            </div>
          </div>

          {/* Address */}
          <div className="md:col-span-2">
            <label className="mb-2 block text-sm font-medium text-slate-300">
              Address
            </label>
            <div className="relative">
              <MapPin
                size={18}
                className="absolute left-3 top-3.5 text-slate-500"
              />
              <input
                name="address"
                value={profile.address}
                onChange={handleChange}
                disabled={isSaving || isUploading}
                className="w-full rounded-xl border border-[#293449] bg-[#101827] py-3 pl-10 pr-4 text-sm text-white outline-none focus:border-indigo-500 disabled:cursor-not-allowed disabled:opacity-60"
                placeholder="Enter your address"
              />
            </div>
          </div>

          {/* Bio */}
          <div className="md:col-span-2">
            <label className="mb-2 block text-sm font-medium text-slate-300">
              About Me
            </label>
            <div className="relative">
              <FileText
                size={18}
                className="absolute left-3 top-3.5 text-slate-500"
              />
              <textarea
                name="bio"
                value={profile.bio}
                onChange={handleChange}
                disabled={isSaving || isUploading}
                rows={4}
                maxLength={300}
                className="w-full resize-none rounded-xl border border-[#293449] bg-[#101827] py-3 pl-10 pr-4 text-sm text-white outline-none focus:border-indigo-500 disabled:cursor-not-allowed disabled:opacity-60"
                placeholder="Write something about yourself..."
              />
            </div>
            <p className="mt-1 text-right text-xs text-slate-500">
              {profile.bio.length}/300 characters
            </p>
          </div>
        </div>

        {/* Save Button */}
        <div className="mt-8 flex justify-end border-t border-[#253044] pt-6">
          <button
            type="submit"
            disabled={isSaving || isUploading}
            className="flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-indigo-500 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Save size={17} />
            {isUploading
              ? "Uploading Photo..."
              : isSaving
                ? "Saving..."
                : "Save Changes"}
          </button>
        </div>
      </form>
    </div>
  );
}

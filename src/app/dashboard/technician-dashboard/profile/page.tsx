
"use client";

import { useEffect, useRef, useState } from "react";
import {
  UserRound,
  Mail,
  Phone,
  MapPin,
  BriefcaseBusiness,
  Camera,
  Save,
  Pencil,
  X,
} from "lucide-react";
import { toast } from "sonner";

type Profile = {
  name: string;
  email: string;
  phone: string;
  address: string;
  experience: string;
  skills: string;
  bio: string;
  photo: string;
};

const initialProfile: Profile = {
  name: "",
  email: "",
  phone: "",
  address: "",
  experience: "",
  skills: "",
  bio: "",
  photo: "",
};

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

export default function TechnicianProfilePage() {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [isEditing, setIsEditing] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [isUploading, setIsUploading] = useState(false);

  const [profile, setProfile] = useState<Profile>(initialProfile);
  const [originalProfile, setOriginalProfile] =
    useState<Profile>(initialProfile);

  // Load logged-in technician profile
  useEffect(() => {
    const loadProfile = async () => {
      try {
        const response = await fetch(`${API_URL}/api/profile`, {
          method: "GET",
          credentials: "include",
        });

        const result = await response.json();

        if (!response.ok || !result.success) {
          throw new Error(result.message || "Failed to load profile");
        }

        const data = result.user || result.profile;

        if (!data) {
          throw new Error("Profile data not found");
        }

        const loadedProfile: Profile = {
          name: data.name || "",
          email: data.email || "",
          phone: data.phone || "",
          address: data.address || "",
          experience: data.experience || "",
          skills: data.skills || "",
          bio: data.bio || "",
          photo: data.photo || "",
        };

        setProfile(loadedProfile);
        setOriginalProfile(loadedProfile);
      } catch (error) {
        toast.error(
          error instanceof Error
            ? error.message
            : "Unable to load profile"
        );
      } finally {
        setIsLoading(false);
      }
    };

    loadProfile();
  }, []);

  // Handle profile input changes
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;

    setProfile((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Upload profile photo through backend to ImgBB
  const handlePhotoChange = async (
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

      // Store the ImgBB URL returned by backend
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

  // Save technician profile
  const handleSave = async () => {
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
          experience: profile.experience,
          skills: profile.skills,
          bio: profile.bio,
          photo: profile.photo,
        }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Profile update failed.");
      }

      const updatedData = result.user || result.profile || {};

      const updatedProfile: Profile = {
        ...profile,
        ...updatedData,
      };

      setProfile(updatedProfile);
      setOriginalProfile(updatedProfile);
      setIsEditing(false);

      toast.success("Profile updated successfully!");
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

  // Cancel editing and restore saved data
  const handleCancel = () => {
    setProfile(originalProfile);
    setIsEditing(false);
  };

  const inputClass =
    "mt-2 w-full rounded-xl border border-[#293449] bg-[#090F1D] px-4 py-3 text-sm text-[#F8FAFC] outline-none transition focus:border-[#6366F1] disabled:cursor-not-allowed disabled:opacity-60";

  const labelClass = "text-sm font-medium text-[#CBD5E1]";

  if (isLoading) {
    return (
      <div className="py-20 text-center text-[#94A3B8]">
        Loading profile...
      </div>
    );
  }

  return (
    <div className="space-y-7">
      {/* Page Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-[#F8FAFC]">
            My Profile
          </h1>
          <p className="mt-1 text-sm text-[#94A3B8]">
            Manage your personal information and professional details.
          </p>
        </div>

        {!isEditing ? (
          <button
            type="button"
            onClick={() => setIsEditing(true)}
            className="flex items-center justify-center gap-2 rounded-xl bg-[#6366F1] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#5558E8]"
          >
            <Pencil size={17} />
            Edit Profile
          </button>
        ) : (
          <div className="flex gap-2">
            <button
              type="button"
              onClick={handleCancel}
              disabled={isSaving || isUploading}
              className="flex items-center gap-2 rounded-xl border border-[#293449] px-4 py-3 text-sm text-[#CBD5E1] hover:bg-[#1B263A] disabled:opacity-50"
            >
              <X size={17} />
              Cancel
            </button>

            <button
              type="button"
              onClick={handleSave}
              disabled={isSaving || isUploading}
              className="flex items-center gap-2 rounded-xl bg-[#6366F1] px-5 py-3 text-sm font-semibold text-white hover:bg-[#5558E8] disabled:cursor-not-allowed disabled:opacity-60"
            >
              <Save size={17} />
              {isUploading
                ? "Uploading Photo..."
                : isSaving
                  ? "Saving..."
                  : "Save Changes"}
            </button>
          </div>
        )}
      </div>

      {/* Profile Card */}
      <div className="rounded-2xl border border-[#293449] bg-[#151D2E] p-6">
        <div className="flex flex-col items-center gap-5 sm:flex-row">
          <div className="relative">
            {profile.photo ? (
              <img
                src={profile.photo}
                alt="Technician profile"
                className="h-24 w-24 rounded-2xl border border-[#293449] object-cover"
              />
            ) : (
              <div className="flex h-24 w-24 items-center justify-center rounded-2xl bg-[#6366F1]/20 text-3xl font-bold text-[#A5B4FC]">
                {profile.name.charAt(0).toUpperCase() || "T"}
              </div>
            )}

            {isEditing && (
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                disabled={isUploading || isSaving}
                className="absolute -bottom-2 -right-2 rounded-full border-4 border-[#151D2E] bg-[#6366F1] p-2 text-white disabled:cursor-not-allowed disabled:opacity-50"
                aria-label="Upload profile photo"
              >
                {isUploading ? (
                  <span className="text-xs">...</span>
                ) : (
                  <Camera size={16} />
                )}
              </button>
            )}

            <input
              ref={fileInputRef}
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={handlePhotoChange}
              disabled={isUploading || isSaving}
              className="hidden"
            />
          </div>

          <div className="text-center sm:text-left">
            <h2 className="text-xl font-bold text-[#F8FAFC]">
              {profile.name || "Your Name"}
            </h2>
            <p className="mt-1 text-sm text-[#94A3B8]">
              Professional Technician
            </p>
            <span className="mt-3 inline-flex rounded-full bg-[#22C55E]/15 px-3 py-1 text-xs font-medium text-[#22C55E]">
              Active Account
            </span>

            {isEditing && (
              <p className="mt-2 text-xs text-[#64748B]">
                {isUploading
                  ? "Uploading photo..."
                  : "JPG, PNG or WEBP. Maximum size 5MB."}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Personal Information */}
      <div className="rounded-2xl border border-[#293449] bg-[#151D2E] p-5 sm:p-6">
        <div className="mb-6">
          <h2 className="text-lg font-semibold text-[#F8FAFC]">
            Personal Information
          </h2>
          <p className="mt-1 text-sm text-[#94A3B8]">
            Your basic contact information.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          <div>
            <label className={labelClass}>
              <UserRound size={15} className="mr-2 inline" />
              Full Name
            </label>
            <input
              name="name"
              value={profile.name}
              onChange={handleChange}
              disabled={!isEditing || isSaving || isUploading}
              className={inputClass}
            />
          </div>

          <div>
            <label className={labelClass}>
              <Mail size={15} className="mr-2 inline" />
              Email Address
            </label>
            <input
              value={profile.email}
              disabled
              className={inputClass}
            />
            <p className="mt-1 text-xs text-[#64748B]">
              Email address cannot be changed here.
            </p>
          </div>

          <div>
            <label className={labelClass}>
              <Phone size={15} className="mr-2 inline" />
              Phone Number
            </label>
            <input
              name="phone"
              value={profile.phone}
              onChange={handleChange}
              disabled={!isEditing || isSaving || isUploading}
              className={inputClass}
            />
          </div>

          <div>
            <label className={labelClass}>
              <MapPin size={15} className="mr-2 inline" />
              Address
            </label>
            <input
              name="address"
              value={profile.address}
              onChange={handleChange}
              disabled={!isEditing || isSaving || isUploading}
              className={inputClass}
            />
          </div>
        </div>
      </div>

      {/* Professional Information */}
      <div className="rounded-2xl border border-[#293449] bg-[#151D2E] p-5 sm:p-6">
        <div className="mb-6">
          <h2 className="text-lg font-semibold text-[#F8FAFC]">
            Professional Information
          </h2>
          <p className="mt-1 text-sm text-[#94A3B8]">
            Share your experience and professional skills.
          </p>
        </div>

        <div className="space-y-5">
          <div>
            <label className={labelClass}>
              <BriefcaseBusiness size={15} className="mr-2 inline" />
              Experience
            </label>
            <input
              name="experience"
              value={profile.experience}
              onChange={handleChange}
              disabled={!isEditing || isSaving || isUploading}
              className={inputClass}
            />
          </div>

          <div>
            <label className={labelClass}>Professional Skills</label>
            <input
              name="skills"
              value={profile.skills}
              onChange={handleChange}
              disabled={!isEditing || isSaving || isUploading}
              className={inputClass}
              placeholder="Example: AC Repair, Electrical Work"
            />
          </div>

          <div>
            <label className={labelClass}>About Me</label>
            <textarea
              name="bio"
              value={profile.bio}
              onChange={handleChange}
              disabled={!isEditing || isSaving || isUploading}
              rows={5}
              className={`${inputClass} resize-none`}
              placeholder="Write something about your professional experience..."
            />
          </div>
        </div>
      </div>

      {/* Save Button */}
      {isEditing && (
        <div className="flex justify-end">
          <button
            type="button"
            onClick={handleSave}
            disabled={isSaving || isUploading}
            className="flex items-center gap-2 rounded-xl bg-[#6366F1] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#5558E8] disabled:cursor-not-allowed disabled:opacity-60"
          >
            <Save size={17} />
            {isUploading
              ? "Uploading Photo..."
              : isSaving
                ? "Saving..."
                : "Save Profile"}
          </button>
        </div>
      )}
    </div>
  );
}

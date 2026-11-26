
"use client";

import { useRef, useState } from "react";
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

export default function AdminProfilePage() {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [profile, setProfile] = useState({
    name: "Admin User",
    email: "admin@fixmate.com",
    phone: "+880 1700-000000",
    role: "Administrator",
    address: "Narsingdi, Bangladesh",
    bio: "Managing and monitoring the FixMate platform.",
  });

  const [profileImage, setProfileImage] = useState("");
  const [message, setMessage] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value,
    });
  };

  const handleImageChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setMessage("Please select a valid image.");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setMessage("Image size must be less than 5MB.");
      return;
    }

    const reader = new FileReader();

    reader.onloadend = () => {
      setProfileImage(reader.result as string);
      setMessage("");
    };

    reader.readAsDataURL(file);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Backend API connection will be added later.
    setMessage("Profile changes saved locally for this demo.");
  };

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
              {profileImage ? (
                <img
                  src={profileImage}
                  alt="Admin profile"
                  className="h-full w-full object-cover"
                />
              ) : (
                profile.name.charAt(0).toUpperCase()
              )}
            </div>

            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="absolute bottom-0 right-0 flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#151e30] bg-indigo-600 text-white transition hover:bg-indigo-500"
              aria-label="Upload profile image"
            >
              <Camera size={16} />
            </button>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="hidden"
            />
          </div>

          <div className="text-center sm:text-left">
            <h3 className="text-xl font-bold">{profile.name}</h3>
            <p className="mt-1 text-sm text-slate-400">
              {profile.email}
            </p>

            <span className="mt-3 inline-flex items-center gap-2 rounded-full bg-indigo-500/10 px-3 py-1.5 text-xs font-semibold text-indigo-400">
              <ShieldCheck size={14} />
              {profile.role}
            </span>

            <p className="mt-3 text-xs text-slate-500">
              JPG, PNG or WEBP. Maximum file size 5MB.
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
                required
                className="w-full rounded-xl border border-[#293449] bg-[#101827] py-3 pl-10 pr-4 text-sm text-white outline-none focus:border-indigo-500"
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
                className="w-full rounded-xl border border-[#293449] bg-[#101827] py-3 pl-10 pr-4 text-sm text-white outline-none focus:border-indigo-500"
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
                className="w-full rounded-xl border border-[#293449] bg-[#101827] py-3 pl-10 pr-4 text-sm text-white outline-none focus:border-indigo-500"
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
                rows={4}
                className="w-full resize-none rounded-xl border border-[#293449] bg-[#101827] py-3 pl-10 pr-4 text-sm text-white outline-none focus:border-indigo-500"
                placeholder="Write something about yourself..."
              />
            </div>
          </div>
        </div>

        {/* Message */}
        {message && (
          <div className="mt-5 rounded-xl border border-indigo-500/20 bg-indigo-500/10 px-4 py-3 text-sm text-indigo-300">
            {message}
          </div>
        )}

        {/* Save Button */}
        <div className="mt-8 flex justify-end border-t border-[#253044] pt-6">
          <button
            type="submit"
            className="flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-indigo-500"
          >
            <Save size={17} />
            Save Changes
          </button>
        </div>
      </form>
    </div>
  );
}

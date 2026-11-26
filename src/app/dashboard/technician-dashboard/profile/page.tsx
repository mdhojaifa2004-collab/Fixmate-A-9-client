
"use client";

import { useRef, useState } from "react";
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

export default function TechnicianProfilePage() {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [isEditing, setIsEditing] = useState(false);
  const [message, setMessage] = useState("");

  const [profile, setProfile] = useState({
    name: "Rahim Ahmed",
    email: "rahim@example.com",
    phone: "01712345678",
    address: "Narsingdi, Bangladesh",
    experience: "3 Years",
    skills: "AC Repair, Electrical Work, Home Appliance Repair",
    bio: "Experienced technician providing reliable home appliance repair and maintenance services.",
    photo: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setProfile((prev) => ({ ...prev, [name]: value }));
  };

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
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
      setProfile((prev) => ({
        ...prev,
        photo: reader.result as string,
      }));
    };

    reader.readAsDataURL(file);
  };

  const handleSave = () => {
    if (!profile.name.trim() || !profile.phone.trim()) {
      setMessage("Name and phone number are required.");
      return;
    }

    setIsEditing(false);
    setMessage("Profile updated successfully!");

    setTimeout(() => setMessage(""), 3000);
  };

  const inputClass =
    "mt-2 w-full rounded-xl border border-[#293449] bg-[#090F1D] px-4 py-3 text-sm text-[#F8FAFC] outline-none transition focus:border-[#6366F1] disabled:cursor-not-allowed disabled:opacity-60";

  const labelClass = "text-sm font-medium text-[#CBD5E1]";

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
            onClick={() => setIsEditing(true)}
            className="flex items-center justify-center gap-2 rounded-xl bg-[#6366F1] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#5558E8]"
          >
            <Pencil size={17} />
            Edit Profile
          </button>
        ) : (
          <div className="flex gap-2">
            <button
              onClick={() => setIsEditing(false)}
              className="flex items-center gap-2 rounded-xl border border-[#293449] px-4 py-3 text-sm text-[#CBD5E1] hover:bg-[#1B263A]"
            >
              <X size={17} />
              Cancel
            </button>

            <button
              onClick={handleSave}
              className="flex items-center gap-2 rounded-xl bg-[#6366F1] px-5 py-3 text-sm font-semibold text-white hover:bg-[#5558E8]"
            >
              <Save size={17} />
              Save Changes
            </button>
          </div>
        )}
      </div>

      {message && (
        <div className="rounded-xl border border-[#22C55E]/30 bg-[#22C55E]/10 px-4 py-3 text-sm text-[#22C55E]">
          {message}
        </div>
      )}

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
                {profile.name.charAt(0).toUpperCase()}
              </div>
            )}

            {isEditing && (
              <button
                onClick={() => fileInputRef.current?.click()}
                className="absolute -bottom-2 -right-2 rounded-full border-4 border-[#151D2E] bg-[#6366F1] p-2 text-white"
                aria-label="Upload profile photo"
              >
                <Camera size={16} />
              </button>
            )}

            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handlePhotoChange}
              className="hidden"
            />
          </div>

          <div className="text-center sm:text-left">
            <h2 className="text-xl font-bold text-[#F8FAFC]">
              {profile.name}
            </h2>
            <p className="mt-1 text-sm text-[#94A3B8]">
              Professional Technician
            </p>
            <span className="mt-3 inline-flex rounded-full bg-[#22C55E]/15 px-3 py-1 text-xs font-medium text-[#22C55E]">
              Active Account
            </span>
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
              disabled={!isEditing}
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
              disabled={!isEditing}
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
              disabled={!isEditing}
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
              disabled={!isEditing}
              className={inputClass}
            />
          </div>

          <div>
            <label className={labelClass}>Professional Skills</label>
            <input
              name="skills"
              value={profile.skills}
              onChange={handleChange}
              disabled={!isEditing}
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
              disabled={!isEditing}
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
            onClick={handleSave}
            className="flex items-center gap-2 rounded-xl bg-[#6366F1] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#5558E8]"
          >
            <Save size={17} />
            Save Profile
          </button>
        </div>
      )}
    </div>
  );
}

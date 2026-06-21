"use client";
import { useModalStore } from "@/store/useModalStore";
import Modal from "./Modal";
import { useState } from "react";
import Image from "next/image";
import { User } from "@/types/user";
import axios from "axios";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";

interface profileModalProps {
  userProfile: User;
}

export default function ProfileModal({ userProfile }: profileModalProps) {
  const inputStyles =
    "bg-surface border border-border rounded-lg px-3 py-2 text-white text-sm focus:outline-none";

  const { closeEditProfile, isEditProfileOpen } = useModalStore();
  const router = useRouter();

  const [avatarFile, setAvatarFile] = useState<null | File>(null);
  const [avatarPreview, setAvatarPreview] = useState(userProfile.image);
  const [name, setName] = useState(userProfile.name);
  const [username, setUsername] = useState(userProfile.username);
  const [bio, setBio] = useState(userProfile.bio);
  const [loading, setLoading] = useState(false);

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setAvatarFile(file);
    const previewURL = URL.createObjectURL(file);
    setAvatarPreview(previewURL);
  };

  const handleSubmit = async () => {
    if (!username || !name) {
      toast.error("Username and Name fields are required!");
      return;
    }
    setLoading(true);
    try {
      const formdata = new FormData();
      formdata.append("name", name || "");
      formdata.append("username", username || "");
      formdata.append("bio", bio || "");
      if (avatarFile) {
        formdata.append("image", avatarFile);
      }

      await axios.patch("/api/profile/update", formdata);
      router.refresh();
      closeEditProfile();
      toast.success("Profile updated successfully");
    } catch (error) {
      if (axios.isAxiosError(error)) {
        console.error(error);
        alert(error.response?.data?.message || "Failed to update profile");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal
      title="Edit Profile"
      onClose={closeEditProfile}
      isOpen={isEditProfileOpen}
    >
      <div className="space-y-6 mt-4">
        <div className="flex items-center gap-4">
          <div className="relative w-16 h-16 rounded-full overflow-hidden">
            <Image
              src={avatarPreview || "/images/avatar.png"}
              alt="avatar"
              fill
              className="object-cover"
            />
          </div>

          <label className="text-sm text-white cursor-pointer hover-underline">
            Change Avatar
            <input
              className="hidden"
              type="file"
              accept="images/*"
              onChange={handleAvatarChange}
            />
          </label>
        </div>
        <div className="flex flex-col gap-1">
          <label className="text-xs text-text-muted">Name</label>
          <input
            type="text"
            placeholder="@Name"
            value={name || ""}
            onChange={(e) => setName(e.target.value)}
            className={inputStyles}
          />
        </div>
        <div className="flex flex-col gap-1">
          <label className="text-xs text-text-muted">Username</label>
          <input
            type="text"
            placeholder="@Username"
            value={username || ""}
            onChange={(e) => setUsername(e.target.value)}
            className={inputStyles}
          />
        </div>
        <div className="flex flex-col gap-1">
          <label className="text-xs text-text-muted">Bio</label>
          <textarea
            rows={3}
            value={bio || ""}
            onChange={(e) => setBio(e.target.value)}
            className={`resize-none ${inputStyles}`}
          />
        </div>

        <div className="flex justify-end">
          <button
          disabled={loading}
            onClick={handleSubmit}
            className="bg-white text-black text-sm font-semibold px-4 py-2 rounded-lg hover:opacity-90 transition cursor-pointer"
          >
            {loading ? "Saving.." : "Save"}
          </button>
        </div>
      </div>
    </Modal>
  );
}

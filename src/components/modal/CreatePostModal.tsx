"use client";
import { useModalStore } from "@/store/useModalStore";
import Modal from "./Modal";
import { authClient } from "@/lib/auth-client";
import Avatar from "../ui/Avatar";
import AutoSizeTextarea from "../ui/AutoSizeTextarea";
import { useRef, useState } from "react";
import { ImageIcon, Smile, X } from "lucide-react";
import Image from "next/image";
import EmojiPicker, { EmojiClickData, Theme } from "emoji-picker-react";
import PostButton from "../ui/PostButton";
import axios from "axios";
import { useQueryClient } from "@tanstack/react-query";

export default function CreatePostModal() {
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [content, setContent] = useState("");
  const [imagePreview, setImagePreview] = useState<null | string>(null);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const { isCreatePostOpen, closeCreatePost } = useModalStore();
  const { data: session } = authClient.useSession();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const queryClient = useQueryClient();

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setImageFile(file);
    setImagePreview(URL.createObjectURL(file));
  };

  const removeImage = () => setImagePreview(null);

  const handleEmojiClick = (emojiData: EmojiClickData) =>
    setContent((prev) => prev + emojiData.emoji);

  const handleSubmit = async () => {
    try {
      setLoading(true);
      const formData = new FormData();
      if (content) formData.append("content", content);
      if (imageFile) formData.append("image", imageFile);

      await axios.post("/api/posts", formData);
      setContent("");
      setImageFile(null);
      setImagePreview(null);
      queryClient.invalidateQueries({ queryKey: ["posts"] });
      closeCreatePost();
    } catch (error) {
      console.error("CREATE_POST_ERROR", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal
      title="Create Post"
      onClose={closeCreatePost}
      isOpen={isCreatePostOpen}
    >
      <div className="flex items-start gap-3 mt-3">
        <Avatar
          imgSrc={session?.user.image || "/images/avatar.png"}
          alt={session?.user.name || ""}
          width={40}
          height={40}
        />
        <div className="w-full">
          <p className="text-black font-bold mb-2">{session?.user.name}</p>
          <AutoSizeTextarea
            placeholder="Write something..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="border-2 border-black  bg-white text-black font-bold shadow-[4px_4px_0px_0px_black]"
          />
          {imagePreview && (
            <div className="relative mt-3 border-4 border-black overflow-hidden w-full h-64 shadow-[6px_6px_0px_0px_black]">
              <Image
                src={imagePreview}
                alt="preview-image"
                fill
                className="object-cover"
              />
              <button
                onClick={removeImage}
                className="absolute top-2 right-2 bg-black text-white border-2 border-white p-1 font-bold"
              >
                <X size={16} />
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="flex items-center gap-3 text-black my-3 relative">
        <button
          onClick={() => fileInputRef.current?.click()}
          className="border-2 border-black p-2 hover:bg-black hover:text-white transition font-bold shadow-[3px_3px_0px_0px_black]"
        >
          <ImageIcon size={20} />
        </button>
        <input
          onChange={handleImageChange}
          type="file"
          accept="image/*"
          hidden
          ref={fileInputRef}
        />
        <button
          onClick={() => setShowEmojiPicker((prev) => !prev)}
          className="border-2 border-black p-2 hover:bg-black hover:text-white transition font-bold shadow-[3px_3px_0px_0px_black]"
        >
          <Smile size={20} />
        </button>
        {showEmojiPicker && (
          <div className="absolute bottom-20 z-50 border-4 border-black bg-white shadow-[6px_6px_0px_0px_black]">
            <EmojiPicker theme={Theme.LIGHT} onEmojiClick={handleEmojiClick} />
          </div>
        )}
      </div>

      <div className="flex justify-end">
        <PostButton
          title={loading ? "Posting..." : "Post"}
          onClick={handleSubmit}
          disabled={loading}
          className="bg-white text-black border-2 border-black font-bold px-4 py-2 hover:bg-black hover:text-white transition shadow-[4px_4px_0px_0px_black]"
        />
      </div>
    </Modal>
  );
}

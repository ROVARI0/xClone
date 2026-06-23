"use client";
import { useModalStore } from "@/store/useModalStore";
import Modal from "./Modal";
import { useState } from "react";
import { usePostStore } from "@/store/usePostStore";
import Feed from "../feed/Feed";
import { authClient } from "@/lib/auth-client";
import Avatar from "../ui/Avatar";
import AutoSizeTextarea from "../ui/AutoSizeTextarea";
import PostButton from "../ui/PostButton";
import { useQueryClient } from "@tanstack/react-query";
import axios from "axios";

export default function ReplyModal() {
  const { closeReplyPost, isReplyPostOpen } = useModalStore();
  const { selectedPost } = usePostStore();
  const [content, setContent] = useState("");
  const { data: session } = authClient.useSession();
  const [loading, setLoading] = useState(false);
  const queryClient = useQueryClient();

  const handleReply = async () => {
    if (!content.trim() || !selectedPost) return;

    try {
      setLoading(true);
      await axios.post("/api/comments", {
        content,
        postId: selectedPost.id,
      });
      setContent("");
      closeReplyPost();
      queryClient.invalidateQueries({ queryKey: ["post"] });
    } catch (error) {
      console.error("COMMENT_ERROR:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal title="Reply" isOpen={isReplyPostOpen} onClose={closeReplyPost}>
      <div className="bg-white text-black border-4 border-black p-6 shadow-[6px_6px_0px_0px_black] space-y-4">
        {selectedPost && (
          <div className="border-2 border-black shadow-[4px_4px_0px_0px_black]">
            <Feed post={selectedPost} />
          </div>
        )}

        <div className="flex items-start gap-3 mt-3">
          <Avatar
            imgSrc={session?.user.image || "/images/avatar.png"}
            alt="avatar"
            width={40}
            height={40}
          />
          <div className="w-full">
            <p className="text-black font-bold mb-2">{session?.user.name}</p>
            <AutoSizeTextarea
              placeholder="Write something..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="border-2 border-black bg-white text-black font-bold shadow-[4px_4px_0px_0px_black]"
            />
          </div>
          <div className="flex justify-end">
            <PostButton
              title={loading ? "Replying..." : "Reply"}
              onClick={handleReply}
              disabled={loading || !content.trim()}
              className="bg-white text-black border-2 border-black font-bold px-4 py-2 hover:bg-black hover:text-white transition shadow-[4px_4px_0px_0px_black]"
            />
          </div>
        </div>
      </div>
    </Modal>
  );
}

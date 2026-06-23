"use client";
import { useModalStore } from "@/store/useModalStore";
import { usePostStore } from "@/store/usePostStore";
import { Post } from "@/types/post";
import { MessageCircle } from "lucide-react";
import LikeButton from "./LikeButton";

export default function PostActions({ post }: { post: Post }) {
  const { openReplyPost } = useModalStore();
  const { setSelectedPost } = usePostStore();

  return (
    <div className="flex items-center gap-4 text-sm mt-3">
      {/* Like button */}
      <LikeButton
        postId={post.id}
        initialCount={post._count.like}
        initialLiked={post.like.length > 0}
      />

      {/* Reply button */}
      <div
        onClick={() => {
          openReplyPost();
          setSelectedPost(post);
        }}
        className="flex items-center gap-2 px-3 py-2 border-2 border-black bg-white text-black font-bold shadow-[4px_4px_0px_0px_black] cursor-pointer transition hover:bg-black hover:text-white"
      >
        <MessageCircle size={20} />
        <span>{post._count.comments}</span>
      </div>
    </div>
  );
}

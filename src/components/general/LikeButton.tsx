"use client";
import axios from "axios";
import { Heart } from "lucide-react";
import { useState } from "react";

interface LikeButtonProps {
  postId: string;
  initialLiked: boolean;
  initialCount: number;
}

export default function LikeButton({
  postId,
  initialCount,
  initialLiked,
}: LikeButtonProps) {
  const [liked, setLiked] = useState(initialLiked);
  const [count, setCount] = useState(initialCount);
  const [loading, setLoading] = useState(false);

  const handleLike = async () => {
    if (loading) return;

    try {
      setLoading(true);
      const res = await axios.post("/api/posts/like", { postId });

      const likedState = res.data.liked;
      setLiked(likedState);
      setCount((prev) => (likedState ? prev + 1 : prev - 1));
    } catch (error) {
      console.error("LIKE_ERROR:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      onClick={handleLike}
      disabled={loading}
      className={`flex items-center gap-2 px-3 py-2 border-2 border-black font-bold text-sm transition shadow-[4px_4px_0px_0px_black] 
        ${liked ? "bg-pink-500 text-white" : "bg-white text-black hover:bg-black hover:text-white"}`}
    >
      <Heart
        size={18}
        className={liked ? "fill-white" : "fill-none"}
      />
      <span>{count}</span>
    </button>
  );
}

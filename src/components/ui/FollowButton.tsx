"use client";
import axios from "axios";
import { useRouter } from "next/navigation";
import { useState } from "react";

interface FollowButtonProps {
  userId: string;
  isFollowing?: boolean;
}

export default function FollowButton({
  userId,
  isFollowing,
}: FollowButtonProps) {
  const [following, setFollowing] = useState(isFollowing);
  const [loading, setLoading] = useState(false);

  const router = useRouter();

  const handleFollow = async () => {
    try {
      setLoading(true);

      const res = await axios.post("/api/users/follow", {
        userId,
      });
      setFollowing(res.data.following);
      router.refresh();
    } catch (error) {
      console.error("FOLLOW_ERROR", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      disabled={loading}
      onClick={handleFollow}
      className={`w-full py-3 px-6 rounded-lg font-semibold border ${
        following ? "text-white bg-transparent" : "bg-white text-black"
      }`}
    >
      {loading ? "..." : following ? "Following" : "Follow"}
    </button>
  );
}

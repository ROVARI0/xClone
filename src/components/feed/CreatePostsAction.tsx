"use client";

import Link from "next/link";
import Avatar from "../ui/Avatar";
import { authClient } from "@/lib/auth-client";
import PostButton from "../ui/PostButton";
import { useModalStore } from "@/store/useModalStore";

export default function CreatePostsAction() {
  const { data: session } = authClient.useSession();
  const { openCreatePost } = useModalStore();
  return (
    <div className="flex items-center gap-4 border-b-2 border-black py-2">
      <Link href="/profile">
        <Avatar
          imgSrc={session?.user.image || "/images/avatar.png"}
          alt={session?.user.name || ""}
          width={40}
          height={40}
        />
      </Link>
      <div className="w-full flex justify-between items-center">
        <p
          onClick={openCreatePost}
          className="text-black font-bold text-sm cursor-pointer hover:bg-black hover:text-white border-2 border-black px-2 py-1 transition"
        >
          What&apos;s new?
        </p>
        <PostButton title={"Post"} onClick={openCreatePost} />
      </div>
    </div>
  );
}

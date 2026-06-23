import { Post } from "@/types/post";
import Avatar from "../ui/Avatar";
import Link from "next/link";
import moment from "moment";
import { Ellipsis } from "lucide-react";
import Image from "next/image";
import PostActions from "../general/PostActions";

interface FeedProps {
  post: Post;
  action?: boolean;
}

export default function Feed({ post, action }: FeedProps) {
  return (
    <div className="border-4 border-black p-6 space-y-4 bg-white shadow-[6px_6px_0px_0px_black]">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Avatar
            imgSrc={post.author.image || "/images/avatar.png"}
            alt={post.author.name || "avatar"}
            width={40}
            height={40}
          />
          <Link
            href={post.author.username || ""}
            className="text-black font-bold text-sm hover:bg-black hover:text-white px-2 py-1 border-2 border-black transition"
          >
            {post.author.username}
          </Link>

          <span className="text-black text-xs font-semibold">
            {moment(post.createdAt).fromNow()}
          </span>
        </div>
        <Ellipsis
          size={20}
          className="text-black cursor-pointer hover:bg-black hover:text-white border-2 border-black rounded p-1 transition"
        />
      </div>

      <Link href={`/feed/${post.id}`} className="space-y-3">
        {post.content && (
          <p className="text-black font-bold text-sm leading-relaxed">
            {post.content}
          </p>
        )}
        {post.image && (
          <div className="relative h-80 aspect-square border-4 border-black overflow-hidden shadow-[4px_4px_0px_0px_black]">
            <Image
              src={post.image}
              alt="post image"
              fill
              className="object-cover"
            />
          </div>
        )}
      </Link>

      {action && <PostActions post={post} />}
    </div>
  );
}

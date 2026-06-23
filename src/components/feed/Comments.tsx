import { getComments } from "@/server-actions/getComments";
import Avatar from "../ui/Avatar";
import Link from "next/link";
import moment from "moment";

export default async function Comments({ postId }: { postId: string }) {
  const comments = await getComments(postId);

  if (!comments.length) {
    return (
     <div className="text-black font-bold text-sm py-4 border-2 border-black bg-white shadow-[4px_4px_0px_0px_black] pl-6">
  No comments yet
</div>

    );
  }

  return (
    <>
      {comments.map((comment) => {
        return (
          <div
            key={comment.id}
            className="border-4 border-black bg-white p-4 mb-4 shadow-[6px_6px_0px_0px_black]"
          >
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-3">
                <Avatar
                  height={40}
                  width={40}
                  alt="avatar"
                  imgSrc={comment.author.image || "/images/avatar.png"}
                />
                <Link
                  className="text-black font-bold text-sm hover:bg-black hover:text-white px-2 py-1 border-2 border-black transition"
                  href={`/${comment.author.username}`}
                >
                  {comment.author.username}
                </Link>
                <span className="text-xs font-semibold text-black">
                  {moment(comment.createdAt).fromNow()}
                </span>
              </div>
            </div>
            <p className="text-black font-bold text-sm leading-relaxed">
              {comment.content}
            </p>
          </div>
        );
      })}
    </>
  );
}

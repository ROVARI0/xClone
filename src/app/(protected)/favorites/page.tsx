import Feed from "@/components/feed/Feed";
import Container from "@/components/layouts/Container";
import LoadingSpinner from "@/components/loading/LoadingSpinner";
import { getLikedPosts } from "@/server-actions/getLikedPosts";
import { Heart } from "lucide-react";
import { Suspense } from "react";

async function FavoritesContent() {
  const posts = await getLikedPosts();

  if (posts.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-14 space-y-4 border-4 border-black bg-white shadow-[6px_6px_0px_0px_black]">
        <Heart
          size={36}
          className="mb-3 text-black"
        />
        <p className="text-sm font-bold text-black">You have no favorite posts</p>
      </div>
    );
  }

  return (
    <>
      {posts.map((post) => (
        <Feed key={post.id} post={post} action />
      ))}
    </>
  );
}

export default function FavoritesPage() {
  return (
    <Container title="Favorites">
      <Suspense
        fallback={
          <div className="flex justify-center items-center py-10 border-4 border-black bg-white shadow-[6px_6px_0px_0px_black]">
            <LoadingSpinner />
            <p className="ml-3 text-black font-bold">Loading favorites...</p>
          </div>
        }
      >
        <FavoritesContent />
      </Suspense>
    </Container>
  );
}

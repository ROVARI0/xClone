"use client";
import { useModalStore } from "@/store/useModalStore";
import Avatar from "../ui/Avatar";
import { User } from "@/types/user";
import FollowButton from "../ui/FollowButton";

interface profileCardProps {
  userProfile: User;
  currentUserId: string;
}

export default function ProfileCard({
  userProfile,
  currentUserId,
}: profileCardProps) {
  const { openEditProfile } = useModalStore();
  const isOwnProfile = userProfile.id === currentUserId;

  return (
    <div className="bg-white border-4 border-black p-6 shadow-[6px_6px_0px_0px_black] space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xl font-bold text-black">{userProfile.name}</p>
          <p className="text-sm text-black mt-1">@{userProfile.username}</p>
        </div>

        <Avatar
          imgSrc={userProfile.image || "/images/avatar.png"}
          alt={userProfile.name || ""}
          width={80}
          height={80}
        />
      </div>

      <div className="flex gap-4 items-center text-sm font-bold text-black">
        <p className="px-2 py-1 border-2 border-black shadow-[3px_3px_0px_0px_black]">
          {userProfile._count.followers} Followers
        </p>
        <p className="px-2 py-1 border-2 border-black shadow-[3px_3px_0px_0px_black]">
          {userProfile._count.following} Following
        </p>
        <p className="px-2 py-1 border-2 border-black shadow-[3px_3px_0px_0px_black]">
          {userProfile._count.posts} Posts
        </p>
      </div>

      {userProfile.bio ? (
        <p className="text-black font-semibold my-6 text-sm">{userProfile.bio}</p>
      ) : isOwnProfile ? (
        <p
          className="text-black text-sm my-4 cursor-pointer border-2 border-black px-2 py-1 font-bold hover:bg-black hover:text-white transition"
          onClick={openEditProfile}
        >
          Add bio
        </p>
      ) : null}

      {isOwnProfile ? (
        <button
          onClick={openEditProfile}
          className="w-full py-2 border-2 border-black bg-white text-black font-bold shadow-[4px_4px_0px_0px_black] hover:bg-black hover:text-white transition"
        >
          Edit Profile
        </button>
      ) : (
        <FollowButton
          userId={userProfile.id}
          isFollowing={userProfile.isFollowing ?? false}
        />
      )}
    </div>
  );
}

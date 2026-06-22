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
    <>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xl text-white font-semibold">{userProfile.name}</p>
          <p className="text-sm text-white/70 mt-1">@{userProfile.username}</p>
        </div>

        <Avatar
          imgSrc={userProfile.image || "/images/avatar.png"}
          alt={userProfile.name || ""}
          width={80}
          height={80}
        />
      </div>
      <div className="flex gap-2 items-center text-sm text-text-muted my-4">
        <p>{userProfile._count.followers} Followers</p>
        <p>{userProfile._count.following} Following</p>
        <p>{userProfile._count.posts} Posts</p>
      </div>

      {userProfile.bio ? (
        <p className="text-white/80 my-6 text-sm">{userProfile.bio}</p>
      ) : isOwnProfile ? (
        <p
          className="text-blue-500 text-sm my-4 cursor-pointer"
          onClick={openEditProfile}
        >
          Add bio
        </p>
      ) : null}

      {isOwnProfile ? (
        <button
          onClick={openEditProfile}
          className="w-full py-1 border border-border text-white/90 rounded-lg cursor-pointer"
        >
          Edit Profile
        </button>
      ) : (
   <FollowButton userId={userProfile.id} isFollowing={userProfile.isFollowing}/>
      )}
    </>
  );
}

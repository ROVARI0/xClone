import prisma from "@/lib/prisma";
import { getCurrentUser } from "@/server-actions/getCurrentUser";
import {
  CloudinaryUploadResult,
  deleteFromCloudinary,
  uploadToCloudinary,
} from "@/services/cloudinary";
import { NextResponse } from "next/server";

export async function PATCH(req: Request) {
  try {
    const currentUser = await getCurrentUser();

    if (!currentUser?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    const formData = await req.formData();

    const username = formData.get("username") as string;
    const name = formData.get("name") as string;
    const bio = formData.get("bio") as string;
    const avatarFile = formData.get("image") as File | null;

    let imageData: null | CloudinaryUploadResult = null;

    //if the user uploaded an image then we upload the image to cloudinary
    if (avatarFile && avatarFile.size > 0) {
      imageData = await uploadToCloudinary(avatarFile);
    }
    if (imageData && currentUser.imagePublicId) {
      await deleteFromCloudinary(currentUser.imagePublicId);
    }
    //check for username availability
    if (username) {
      const formattedUsername = username.toLowerCase();

      const existingUser = await prisma.user.findUnique({
        where: { username: formattedUsername },
      });

      if (existingUser && existingUser.id !== currentUser.id) {
        return NextResponse.json(
          { error: "Username already taken" },
          { status: 400 },
        );
      }
    }
    const updatedUser = await prisma.user.update({
      where: { id: currentUser.id },
      data: {
        ...(username && { username: username.toLowerCase() }),
        ...(name && { name }),
        ...(bio && { bio }),
        ...(imageData && {
          image: imageData.secure_url,
          imagePublicId: imageData.public_id,
        }),
      },
    });
    return NextResponse.json(updatedUser);
  } catch (error) {
    console.error("PROFILE_UPDATE_ERROR:", error);
  }

  return NextResponse.json(
    { error: "Failed to update profile" },
    { status: 500 },
  );
}

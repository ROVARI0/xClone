import { getCurrentUser } from "@/server-actions/getCurrentUser";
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

    let imageData = null;

    //if the user uploaded an image then we upload the image to cloudinary
    if (avatarFile && avatarFile.size > 0) {
    }
  } catch (error) {
    console.error("PROFILE_UPDATE_ERROR:", error);
  }

  return NextResponse.json(
    { error: "Failed to update profile" },
    { status: 500 },
  );
}

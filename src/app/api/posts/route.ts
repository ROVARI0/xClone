import prisma from "@/lib/prisma";
import { getCurrentUser } from "@/server-actions/getCurrentUser";
import {
  CloudinaryUploadResult,
  uploadToCloudinary,
} from "@/services/cloudinary";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const currentUser = await getCurrentUser();

    if (!currentUser?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const formData = await req.formData();
    const content = formData.get("content") as string | null;
    const imageFile = formData.get("image") as File | null;

    let imageData: null | CloudinaryUploadResult = null;

    if (imageFile) {
      imageData = await uploadToCloudinary(imageFile);
    }

    if (!content && !imageFile) {
      return NextResponse.json(
        { error: "Post cannot be empty" },
        { status: 400 },
      );
    }

    const post = await prisma.post.create({
      data: {
        content: content || null,
        image: imageData?.secure_url || null,
        authorId: currentUser.id,
      },
      include: {
        author: {
          select: {
            id: true,
            username: true,
            name: true,
            image: true,
          },
        },
      },
    });

    return NextResponse.json(post);
    // You would normally handle saving the post here
  } catch (error) {
    console.error("CREATE_POST_ERROR:", error);
    return NextResponse.json(
      { error: "Failed to create post" },
      { status: 500 },
    );
  }
}

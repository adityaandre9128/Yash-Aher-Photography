import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/authOptions";
import { connectToDatabase } from "@/lib/mongodb";
import PortfolioItem from "@/models/PortfolioItem";
import { deleteCloudinaryAsset } from "@/lib/cloudinary";
import { revalidatePath } from "next/cache";

// PATCH /api/portfolio/:id — admin only, edit title/description/category/featured
export async function PATCH(request, { params }) {
  const session = await getServerSession(authOptions);
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const update = {};

    ["title", "description", "category", "order"].forEach((key) => {
      if (body[key] !== undefined) update[key] = body[key];
    });
    if (body.isFeatured !== undefined) update.isFeatured = Boolean(body.isFeatured);

    await connectToDatabase();
    const updated = await PortfolioItem.findByIdAndUpdate(params.id, update, {
      new: true,
    }).lean();

    if (!updated) {
      return NextResponse.json({ error: "Portfolio item not found." }, { status: 404 });
    }

    revalidatePath("/");
    revalidatePath("/services");
    return NextResponse.json({ item: updated });
  } catch (err) {
    console.error("[PATCH /api/portfolio/:id]", err);
    return NextResponse.json({ error: "Failed to update portfolio item." }, { status: 500 });
  }
}

// DELETE /api/portfolio/:id — admin only, also removes the Cloudinary asset
export async function DELETE(request, { params }) {
  const session = await getServerSession(authOptions);
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    await connectToDatabase();
    const item = await PortfolioItem.findById(params.id);

    if (!item) {
      return NextResponse.json({ error: "Portfolio item not found." }, { status: 404 });
    }

    if (item.cloudinaryPublicId) {
      await deleteCloudinaryAsset(
        item.cloudinaryPublicId,
        item.mediaType === "video" ? "video" : "image"
      );
    }

    await item.deleteOne();

    revalidatePath("/");
    revalidatePath("/services");
    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("[DELETE /api/portfolio/:id]", err);
    return NextResponse.json({ error: "Failed to delete portfolio item." }, { status: 500 });
  }
}

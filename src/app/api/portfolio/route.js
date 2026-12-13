import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/authOptions";
import { connectToDatabase } from "@/lib/mongodb";
import PortfolioItem from "@/models/PortfolioItem";

import { revalidatePath } from "next/cache";

const CATEGORIES = ["wedding", "pre-wedding", "car-delivery", "vastu-shanti", "model-shoot", "birthday", "baby-shower", "cars"];

// GET /api/portfolio?category=wedding&featured=true — public
export async function GET(request) {
  try {
    await connectToDatabase();
    const { searchParams } = new URL(request.url);
    const category = searchParams.get("category");
    const featured = searchParams.get("featured");
    const limit = parseInt(searchParams.get("limit") || "0", 10);

    const query = {};
    if (category && CATEGORIES.includes(category)) {
      query.category = category;
    } else {
      // Only the three supported categories are ever shown publicly.
      query.category = { $in: CATEGORIES };
    }
    if (featured === "true") {
      query.isFeatured = true;
    }

    let cursor = PortfolioItem.find(query).sort({ order: 1, createdAt: -1 });
    if (limit > 0) cursor = cursor.limit(limit);

    const items = await cursor.lean();
    return NextResponse.json({ items });
  } catch (err) {
    console.error("[GET /api/portfolio]", err);
    return NextResponse.json({ error: "Failed to load portfolio." }, { status: 500 });
  }
}

// POST /api/portfolio — admin only, create a new portfolio item
// (the actual file was already uploaded to Cloudinary client-side;
// this just persists the metadata + returned Cloudinary URL/public_id)
export async function POST(request) {
  const session = await getServerSession(authOptions);
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();

    if (!body.title || !body.category || !CATEGORIES.includes(body.category)) {
      return NextResponse.json({ error: "Title and a valid category are required." }, { status: 400 });
    }
    if (!body.cloudinaryUrl && !body.externalVideoUrl) {
      return NextResponse.json(
        { error: "Provide either an uploaded media URL or an external video URL." },
        { status: 400 }
      );
    }

    await connectToDatabase();

    const item = await PortfolioItem.create({
      title: body.title.trim(),
      description: body.description?.trim() || "",
      category: body.category,
      mediaType: body.mediaType === "video" ? "video" : "image",
      cloudinaryPublicId: body.cloudinaryPublicId || "",
      cloudinaryUrl: body.cloudinaryUrl || "",
      thumbnailUrl: body.thumbnailUrl || body.cloudinaryUrl || "",
      externalVideoUrl: body.externalVideoUrl || "",
      isFeatured: Boolean(body.isFeatured),
      order: body.order || 0,
    });

    revalidatePath("/");
    revalidatePath("/services");
    return NextResponse.json({ item }, { status: 201 });
  } catch (err) {
    console.error("[POST /api/portfolio]", err);
    return NextResponse.json({ error: "Failed to create portfolio item." }, { status: 500 });
  }
}

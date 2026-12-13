import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/authOptions";
import cloudinary, { CLOUDINARY_FOLDERS } from "@/lib/cloudinary";

// POST /api/cloudinary-signature — admin only
// Signs an upload request server-side so the API secret never reaches
// the browser. The admin dashboard uses the returned signature to
// upload directly to Cloudinary from the client.
export async function POST(request) {
  const session = await getServerSession(authOptions);
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { category = "wedding" } = await request.json().catch(() => ({}));
    const folder = CLOUDINARY_FOLDERS[category] || CLOUDINARY_FOLDERS.wedding;
    const timestamp = Math.round(Date.now() / 1000);

    const paramsToSign = { timestamp, folder };
    const signature = cloudinary.utils.api_sign_request(
      paramsToSign,
      process.env.CLOUDINARY_API_SECRET
    );

    return NextResponse.json({
      signature,
      timestamp,
      folder,
      apiKey: process.env.CLOUDINARY_API_KEY,
      cloudName: process.env.CLOUDINARY_CLOUD_NAME,
    });
  } catch (err) {
    console.error("[POST /api/cloudinary-signature]", err);
    return NextResponse.json({ error: "Failed to sign upload." }, { status: 500 });
  }
}

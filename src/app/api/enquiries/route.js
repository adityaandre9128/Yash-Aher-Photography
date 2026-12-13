import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/authOptions";
import { connectToDatabase } from "@/lib/mongodb";
import Enquiry from "@/models/Enquiry";

const SHOOT_TYPES = ["wedding", "pre-wedding", "cars"];

function validate(body) {
  const errors = {};

  if (!body.fullName || body.fullName.trim().length < 2) {
    errors.fullName = "Please enter your full name.";
  }
  if (!body.phone || body.phone.trim().length < 7) {
    errors.phone = "Please enter a valid phone number.";
  }
  if (!body.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.email)) {
    errors.email = "Please enter a valid email address.";
  }
  if (!body.shootType || !SHOOT_TYPES.includes(body.shootType)) {
    errors.shootType = "Please select a shoot type.";
  }

  return errors;
}

// POST /api/enquiries — public booking form submission
export async function POST(request) {
  try {
    const body = await request.json();
    const errors = validate(body);

    if (Object.keys(errors).length > 0) {
      return NextResponse.json({ success: false, errors }, { status: 400 });
    }

    await connectToDatabase();

    const enquiry = await Enquiry.create({
      fullName: body.fullName.trim(),
      phone: body.phone.trim(),
      email: body.email.trim().toLowerCase(),
      shootType: body.shootType,
      eventDate: body.eventDate ? new Date(body.eventDate) : undefined,
      location: body.location?.trim() || "",
      budget: body.budget || "not-sure",
      message: body.message?.trim() || "",
    });

    return NextResponse.json(
      { success: true, id: enquiry._id.toString() },
      { status: 201 }
    );
  } catch (err) {
    console.error("[POST /api/enquiries]", err);
    return NextResponse.json(
      { success: false, error: "Something went wrong. Please try again or contact us on WhatsApp." },
      { status: 500 }
    );
  }
}

// GET /api/enquiries — admin only, list all enquiries
export async function GET(request) {
  const session = await getServerSession(authOptions);
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    await connectToDatabase();
    const { searchParams } = new URL(request.url);
    const status = searchParams.get("status");

    const query = status && status !== "all" ? { status } : {};
    const enquiries = await Enquiry.find(query).sort({ createdAt: -1 }).lean();

    return NextResponse.json({ enquiries });
  } catch (err) {
    console.error("[GET /api/enquiries]", err);
    return NextResponse.json({ error: "Failed to load enquiries." }, { status: 500 });
  }
}

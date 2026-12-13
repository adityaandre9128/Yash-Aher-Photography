import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/authOptions";
import { connectToDatabase } from "@/lib/mongodb";
import Enquiry from "@/models/Enquiry";

const VALID_STATUSES = ["new", "contacted", "confirmed", "closed"];

// PATCH /api/enquiries/:id — update status (admin only)
export async function PATCH(request, { params }) {
  const session = await getServerSession(authOptions);
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    if (!VALID_STATUSES.includes(body.status)) {
      return NextResponse.json({ error: "Invalid status." }, { status: 400 });
    }

    await connectToDatabase();
    const updated = await Enquiry.findByIdAndUpdate(
      params.id,
      { status: body.status },
      { new: true }
    ).lean();

    if (!updated) {
      return NextResponse.json({ error: "Enquiry not found." }, { status: 404 });
    }

    return NextResponse.json({ enquiry: updated });
  } catch (err) {
    console.error("[PATCH /api/enquiries/:id]", err);
    return NextResponse.json({ error: "Failed to update enquiry." }, { status: 500 });
  }
}

// DELETE /api/enquiries/:id — admin only
export async function DELETE(request, { params }) {
  const session = await getServerSession(authOptions);
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    await connectToDatabase();
    const deleted = await Enquiry.findByIdAndDelete(params.id);

    if (!deleted) {
      return NextResponse.json({ error: "Enquiry not found." }, { status: 404 });
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("[DELETE /api/enquiries/:id]", err);
    return NextResponse.json({ error: "Failed to delete enquiry." }, { status: 500 });
  }
}

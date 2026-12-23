import { NextResponse } from "next/server";
import { adminDb } from "@/config/firebaseAdminConfig";
import { isAdmin } from "@/lib/auth";

export async function PATCH(req, { params }) {
  try {
    if (!(await isAdmin())) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { shortlisted } = await req.json();
    if (typeof shortlisted !== "boolean") {
      return NextResponse.json(
        { error: "shortlisted must be true or false" },
        { status: 400 },
      );
    }

    const { id } = await params;
    await adminDb
      .collection("career-applications")
      .doc(id)
      .update({ shortlisted });
    return NextResponse.json({ id, shortlisted });
  } catch (error) {
    console.error("Shortlist error:", error);
    return NextResponse.json({ error: "Failed to update" }, { status: 500 });
  }
}

export async function DELETE(req, { params }) {
  try {
    if (!(await isAdmin())) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = await params;
    await adminDb.collection("career-applications").doc(id).delete();
    return NextResponse.json({ message: "Application deleted" });
  } catch (error) {
    console.error("Delete error:", error);
    return NextResponse.json({ error: "Failed to delete" }, { status: 500 });
  }
}

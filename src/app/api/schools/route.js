import { NextResponse } from "next/server";
import db from "@/lib/db";

export async function GET() {
  try {
    const rows = db.prepare("SELECT * FROM schools").all();
    return NextResponse.json(rows);
  } catch (error) {
    console.error("❌ Error fetching schools:", error);
    return NextResponse.json(
      { success: false, message: "Error fetching schools" },
      { status: 500 }
    );
  }
}

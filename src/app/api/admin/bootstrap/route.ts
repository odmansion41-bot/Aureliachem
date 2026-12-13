import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { getAdminBootstrapData } from "@/lib/content";

export const dynamic = "force-dynamic";
export const maxDuration = 30;

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const data = await getAdminBootstrapData(session);
    const res = NextResponse.json(data);
    res.headers.set("Cache-Control", "no-store");
    return res;
  } catch (err) {
    console.error("Admin bootstrap error:", err);
    return NextResponse.json(
      { error: "Failed to load admin dashboard data." },
      { status: 500 }
    );
  }
}

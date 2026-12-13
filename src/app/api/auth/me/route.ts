import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    const res = NextResponse.json({ authenticated: false }, { status: 401 });
    res.headers.set("Cache-Control", "no-store");
    return res;
  }
  const res = NextResponse.json({ authenticated: true, user: session });
  res.headers.set("Cache-Control", "no-store");
  return res;
}

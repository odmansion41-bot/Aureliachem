import { NextResponse } from "next/server";
import { detachSessionCookie } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  const res = NextResponse.json({ ok: true });
  detachSessionCookie(res, req);
  res.headers.set("Cache-Control", "no-store");
  return res;
}

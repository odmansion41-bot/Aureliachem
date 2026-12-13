import { NextResponse } from "next/server";
import { db } from "@/db";
import { notifications } from "@/db/schema";
import { eq } from "drizzle-orm";
import { getAdminSession } from "@/lib/auth";
import { getNotifications } from "@/lib/content";

export const dynamic = "force-dynamic";

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const rows = await getNotifications(100);
  const res = NextResponse.json(
    rows.map((n) => ({
      id: n.id,
      type: n.type,
      title: n.title,
      message: n.message,
      linkTab: n.linkTab,
      entityId: n.entityId,
      isRead: n.isRead,
      createdAt: n.createdAt.toISOString(),
    }))
  );
  res.headers.set("Cache-Control", "no-store");
  return res;
}

export async function PATCH() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  await db.update(notifications).set({ isRead: true }).where(eq(notifications.isRead, false));
  return NextResponse.json({ ok: true });
}

export async function DELETE() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  await db.delete(notifications).where(eq(notifications.isRead, true));
  return NextResponse.json({ ok: true });
}

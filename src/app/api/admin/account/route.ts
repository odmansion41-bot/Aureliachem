import { NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/db";
import { adminUsers } from "@/db/schema";
import { eq } from "drizzle-orm";
import {
  getAdminSession,
  verifyPassword,
  hashPassword,
  createSessionToken,
  attachSessionCookie,
} from "@/lib/auth";
import { createNotification } from "@/lib/notifications";

export const dynamic = "force-dynamic";

const accountSchema = z.object({
  currentPassword: z.string().min(1, "Current password is required"),
  newUsername: z.string().trim().min(3).max(60).optional(),
  displayName: z.string().trim().min(1).max(100).optional(),
  newPassword: z.string().min(6, "New password must be at least 6 characters").max(120).optional().or(z.literal("")),
});

export async function PUT(req: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const parsed = accountSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid input" },
        { status: 400 }
      );
    }

    const [user] = await db
      .select()
      .from(adminUsers)
      .where(eq(adminUsers.id, session.userId))
      .limit(1);

    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    const ok = await verifyPassword(parsed.data.currentPassword, user.passwordHash);
    if (!ok) {
      return NextResponse.json(
        { error: "Current password is incorrect." },
        { status: 400 }
      );
    }

    const nextUsername = parsed.data.newUsername || user.username;
    const nextDisplay = parsed.data.displayName || user.displayName;
    const nextHash =
      parsed.data.newPassword && parsed.data.newPassword.length >= 6
        ? await hashPassword(parsed.data.newPassword)
        : user.passwordHash;

    const [updated] = await db
      .update(adminUsers)
      .set({
        username: nextUsername,
        displayName: nextDisplay,
        passwordHash: nextHash,
        updatedAt: new Date(),
      })
      .where(eq(adminUsers.id, user.id))
      .returning({
        id: adminUsers.id,
        username: adminUsers.username,
        displayName: adminUsers.displayName,
      });

    const token = await createSessionToken({
      userId: updated.id,
      username: updated.username,
      displayName: updated.displayName,
    });

    await createNotification({
      type: "security",
      title: "Admin credentials updated",
      message: `Account @${updated.username} credentials or display name were updated.`,
      linkTab: "security",
    });

    const res = NextResponse.json({ ok: true, token, user: updated });
    attachSessionCookie(res, token, req);
    res.headers.set("Cache-Control", "no-store");
    return res;
  } catch (err) {
    console.error("Account update error:", err);
    return NextResponse.json(
      { error: "Failed to update account credentials." },
      { status: 500 }
    );
  }
}

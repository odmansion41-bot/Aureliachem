import { NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/db";
import { adminUsers } from "@/db/schema";
import { sql, count } from "drizzle-orm";
import {
  verifyPassword,
  createSessionToken,
  attachSessionCookie,
} from "@/lib/auth";
import { ensureSeeded, getAdminBootstrapData } from "@/lib/content";
import { seedDatabase } from "@/db/seed";
import { createNotification } from "@/lib/notifications";

export const dynamic = "force-dynamic";
export const maxDuration = 30;

const loginSchema = z.object({
  username: z.string().trim().min(1, "Username is required"),
  password: z.string().min(1, "Password is required"),
});

export async function POST(req: Request) {
  try {
    await ensureSeeded();

    let body: unknown;
    try {
      body = await req.json();
    } catch {
      return NextResponse.json(
        { error: "Invalid request payload." },
        { status: 400 }
      );
    }

    const parsed = loginSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Please enter both username and password." },
        { status: 400 }
      );
    }

    // Guarantee default admin exists if table was ever emptied
    const [{ value: userCount }] = await db
      .select({ value: count() })
      .from(adminUsers);
    if (userCount === 0) {
      await seedDatabase();
    }

    const { username, password } = parsed.data;
    const normalizedUsername = username.toLowerCase();

    const rows = await db
      .select()
      .from(adminUsers)
      .where(sql`lower(${adminUsers.username}) = ${normalizedUsername}`)
      .limit(1);

    const user = rows[0];
    if (!user) {
      return NextResponse.json(
        { error: "Invalid username or password." },
        { status: 401 }
      );
    }

    let valid = await verifyPassword(password, user.passwordHash);
    if (!valid && password.trim() !== password && password.trim().length > 0) {
      valid = await verifyPassword(password.trim(), user.passwordHash);
    }
    if (!valid) {
      return NextResponse.json(
        { error: "Invalid username or password." },
        { status: 401 }
      );
    }

    const token = await createSessionToken({
      userId: user.id,
      username: user.username,
      displayName: user.displayName,
    });

    await createNotification({
      type: "security",
      title: "Admin signed in",
      message: `${user.displayName} (@${user.username}) signed in to the CMS Admin Panel.`,
      linkTab: "security",
    });

    // Include full bootstrap data in the login response so the Admin Dashboard
    // opens instantaneously in a single round-trip with zero redirect loops
    // (even in browsers/iframes that block third-party cookies or storage).
    const bootstrap = await getAdminBootstrapData({
      username: user.username,
      displayName: user.displayName,
    });

    const res = NextResponse.json({
      ok: true,
      token,
      user: {
        id: user.id,
        username: user.username,
        displayName: user.displayName,
      },
      bootstrap,
    });
    attachSessionCookie(res, token, req);
    res.headers.set("Cache-Control", "no-store");
    return res;
  } catch (err) {
    console.error("Login error:", err);
    return NextResponse.json(
      { error: "Authentication service error. Please try again." },
      { status: 500 }
    );
  }
}

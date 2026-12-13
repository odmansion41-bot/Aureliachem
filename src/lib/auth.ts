import { SignJWT, jwtVerify } from "jose";
import { cookies, headers } from "next/headers";
import type { NextResponse } from "next/server";
import bcrypt from "bcryptjs";

export const SESSION_COOKIE_NAME = "aureliachem_admin_session";
const SESSION_MAX_AGE_SECONDS = 60 * 60 * 24 * 7; // 7 days

function getSecretKey(): Uint8Array {
  const secret =
    process.env.SESSION_SECRET ||
    process.env.AUTH_SECRET ||
    "aureliachem-global-cms-session-secret-key-2026-v1";
  return new TextEncoder().encode(secret);
}

export interface AdminSessionPayload {
  userId: number;
  username: string;
  displayName: string;
}

export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 10);
}

export async function verifyPassword(
  password: string,
  hash: string
): Promise<boolean> {
  return bcrypt.compare(password, hash);
}

export async function createSessionToken(
  payload: AdminSessionPayload
): Promise<string> {
  return new SignJWT({ ...payload })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("7d")
    .sign(getSecretKey());
}

export async function verifySessionToken(
  token: string
): Promise<AdminSessionPayload | null> {
  try {
    const { payload } = await jwtVerify(token, getSecretKey());
    if (
      typeof payload.userId === "number" &&
      Number.isFinite(payload.userId) &&
      typeof payload.username === "string"
    ) {
      return {
        userId: payload.userId,
        username: payload.username,
        displayName:
          typeof payload.displayName === "string"
            ? payload.displayName
            : "Site Administrator",
      };
    }
    return null;
  } catch {
    return null;
  }
}

export async function getAdminSession(): Promise<AdminSessionPayload | null> {
  // 1. Check HttpOnly session cookie first
  try {
    const cookieStore = await cookies();
    const cookieToken = cookieStore.get(SESSION_COOKIE_NAME)?.value;
    if (cookieToken) {
      const session = await verifySessionToken(cookieToken);
      if (session) return session;
    }
  } catch {
    // Ignore cookie access errors outside request context
  }

  // 2. Fallback to Authorization: Bearer <token> (supports cross-site iframes
  //    and browsers that block third-party cookies in embedded previews)
  try {
    const headerStore = await headers();
    const authHeader = headerStore.get("authorization");
    if (authHeader && /^bearer\s+/i.test(authHeader)) {
      const bearerToken = authHeader.replace(/^bearer\s+/i, "").trim();
      if (bearerToken) {
        return await verifySessionToken(bearerToken);
      }
    }
  } catch {
    // Ignore header access errors outside request context
  }

  return null;
}

export function isHttpsRequest(req?: Request): boolean {
  if (process.env.COOKIE_SECURE === "true") return true;
  if (!req) return false;

  const forwardedProto = req.headers.get("x-forwarded-proto");
  if (forwardedProto) {
    const first = forwardedProto.split(",")[0]?.trim().toLowerCase();
    if (first === "https") return true;
  }

  const forwarded = req.headers.get("forwarded");
  if (forwarded && /proto=https/i.test(forwarded)) return true;

  const origin = req.headers.get("origin");
  if (origin?.startsWith("https://")) return true;

  const referer = req.headers.get("referer");
  if (referer?.startsWith("https://")) return true;

  if (req.url.startsWith("https://")) return true;

  return false;
}

function getCookieOptions(req?: Request) {
  const https = isHttpsRequest(req);
  if (https) {
    // SameSite=None + Secure + Partitioned (CHIPS) allows the session cookie
    // to work both standalone and inside cross-site HTTPS preview iframes.
    return {
      httpOnly: true,
      sameSite: "none" as const,
      secure: true,
      partitioned: true,
      path: "/",
      maxAge: SESSION_MAX_AGE_SECONDS,
    };
  }
  return {
    httpOnly: true,
    sameSite: "lax" as const,
    secure: false,
    path: "/",
    maxAge: SESSION_MAX_AGE_SECONDS,
  };
}

export function attachSessionCookie(
  res: NextResponse,
  token: string,
  req?: Request
): void {
  res.cookies.set(SESSION_COOKIE_NAME, token, getCookieOptions(req));
}

export function detachSessionCookie(res: NextResponse, req?: Request): void {
  const opts = getCookieOptions(req);
  res.cookies.set(SESSION_COOKIE_NAME, "", {
    ...opts,
    maxAge: 0,
    expires: new Date(0),
  });
}

export async function setSessionCookie(
  token: string,
  req?: Request
): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE_NAME, token, getCookieOptions(req));
}

export async function clearSessionCookie(req?: Request): Promise<void> {
  const cookieStore = await cookies();
  const opts = getCookieOptions(req);
  cookieStore.set(SESSION_COOKIE_NAME, "", {
    ...opts,
    maxAge: 0,
    expires: new Date(0),
  });
}

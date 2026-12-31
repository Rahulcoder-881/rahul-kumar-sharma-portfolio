import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { SignJWT } from "jose";
import bcrypt from "bcryptjs";
import {
  SESSION_AUDIENCE,
  SESSION_COOKIE_NAME,
  SESSION_ISSUER,
  verifySessionToken,
  type AdminSessionPayload,
} from "@/lib/auth-edge";
import { isSessionSecretConfigured } from "@/lib/env";
import { isSecureRequest } from "@/lib/security";

const SESSION_DURATION_SECONDS = 60 * 60 * 24 * 7; // 7 days

// Precomputed dummy bcrypt hash (cost 12) for uniform timing when user is not found
const DUMMY_PASSWORD_HASH =
  "$2b$12$CwTycUXWue0Thq9StjUM0uJ8u9k3fJ2X7zL3c4a5q1G6M9nK0pR2S";

function getSigningKey(): Uint8Array {
  const secret = process.env.SESSION_SECRET?.trim();
  if (!isSessionSecretConfigured() || !secret) {
    throw new Error(
      "SESSION_SECRET is missing or too short (minimum 32 characters required)."
    );
  }
  return new TextEncoder().encode(secret);
}

export async function hashPassword(plain: string): Promise<string> {
  return bcrypt.hash(plain, 12);
}

export async function verifyPassword(plain: string, hash: string): Promise<boolean> {
  return bcrypt.compare(plain, hash);
}

export async function verifyDummyPassword(plain: string): Promise<void> {
  await bcrypt.compare(plain, DUMMY_PASSWORD_HASH).catch(() => false);
}

export async function signSessionToken(payload: AdminSessionPayload): Promise<string> {
  const key = getSigningKey();
  return new SignJWT({
    email: payload.email,
    name: payload.name,
    role: payload.role,
  })
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(payload.sub)
    .setIssuer(SESSION_ISSUER)
    .setAudience(SESSION_AUDIENCE)
    .setIssuedAt()
    .setExpirationTime(`${SESSION_DURATION_SECONDS}s`)
    .sign(key);
}

export async function setSessionCookie(token: string, request?: Request): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: isSecureRequest(request),
    path: "/",
    maxAge: SESSION_DURATION_SECONDS,
  });
}

export async function clearSessionCookie(request?: Request): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE_NAME, "", {
    httpOnly: true,
    sameSite: "lax",
    secure: isSecureRequest(request),
    path: "/",
    maxAge: 0,
  });
}

export async function getSession(): Promise<AdminSessionPayload | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  return verifySessionToken(token);
}

export async function requireAdmin(): Promise<AdminSessionPayload> {
  const session = await getSession();
  if (!session) {
    redirect("/admin/login");
  }
  return session;
}

export async function assertAdminApi(): Promise<AdminSessionPayload | null> {
  return getSession();
}

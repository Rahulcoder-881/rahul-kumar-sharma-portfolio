import { jwtVerify } from "jose";

export const SESSION_COOKIE_NAME = "rks_admin_session";
export const SESSION_ISSUER = "rks-portfolio";
export const SESSION_AUDIENCE = "rks-portfolio-admin";

export interface AdminSessionPayload {
  sub: string;
  email: string;
  name: string;
  role: "ADMIN";
}

function getSecretKey(): Uint8Array | null {
  const secret = process.env.SESSION_SECRET?.trim();
  if (!secret || secret.length < 32 || secret.includes("REPLACE_WITH")) {
    return null;
  }
  return new TextEncoder().encode(secret);
}

export async function verifySessionToken(
  token: string | undefined
): Promise<AdminSessionPayload | null> {
  if (!token) return null;
  const key = getSecretKey();
  if (!key) return null;

  try {
    const { payload } = await jwtVerify(token, key, {
      algorithms: ["HS256"],
      issuer: SESSION_ISSUER,
      audience: SESSION_AUDIENCE,
    });

    if (
      typeof payload.sub !== "string" ||
      payload.sub.length === 0 ||
      typeof payload.email !== "string" ||
      payload.role !== "ADMIN"
    ) {
      return null;
    }

    return {
      sub: payload.sub,
      email: payload.email,
      name: typeof payload.name === "string" ? payload.name : "Admin",
      role: "ADMIN",
    };
  } catch {
    return null;
  }
}

import { NextResponse } from "next/server";
import { loginSchema } from "@/lib/validations";
import { checkRateLimit, extractClientIp, hashIdentifier } from "@/lib/rate-limit";
import { getPrisma } from "@/lib/prisma";
import {
  setSessionCookie,
  signSessionToken,
  verifyDummyPassword,
  verifyPassword,
} from "@/lib/auth";
import { isDatabaseConfigured, isSessionSecretConfigured } from "@/lib/env";
import { isPayloadTooLarge, isSameOrigin, withNoStore } from "@/lib/security";

const MAX_BODY_BYTES = 4 * 1024; // 4 KB

export async function POST(request: Request) {
  try {
    if (!isSameOrigin(request)) {
      return withNoStore(
        NextResponse.json(
          { success: false, message: "Invalid request origin." },
          { status: 403 }
        )
      );
    }

    if (isPayloadTooLarge(request, MAX_BODY_BYTES)) {
      return withNoStore(
        NextResponse.json(
          { success: false, message: "Request payload is too large." },
          { status: 413 }
        )
      );
    }

    const clientIp = extractClientIp(request.headers);
    const ipHash = hashIdentifier(clientIp);

    const rate = checkRateLimit(`login:${ipHash}`, 8, 15 * 60 * 1000);
    if (!rate.allowed) {
      return withNoStore(
        NextResponse.json(
          {
            success: false,
            message: `Too many sign-in attempts. Please wait ${rate.retryAfterSeconds} seconds.`,
          },
          {
            status: 429,
            headers: { "Retry-After": String(rate.retryAfterSeconds) },
          }
        )
      );
    }

    if (!isDatabaseConfigured() || !isSessionSecretConfigured()) {
      return withNoStore(
        NextResponse.json(
          {
            success: false,
            code: "AUTH_NOT_CONFIGURED",
            message:
              "Admin authentication requires DATABASE_URL, SESSION_SECRET (32+ chars), and a seeded AdminUser record in .env.",
          },
          { status: 503 }
        )
      );
    }

    const body = await request.json().catch(() => null);
    const parsed = loginSchema.safeParse(body);
    if (!parsed.success) {
      return withNoStore(
        NextResponse.json(
          { success: false, message: "Please enter a valid email and password." },
          { status: 400 }
        )
      );
    }

    const prisma = getPrisma();
    if (!prisma) {
      return withNoStore(
        NextResponse.json(
          { success: false, message: "Database client unavailable." },
          { status: 503 }
        )
      );
    }

    const email = parsed.data.email.toLowerCase();
    const admin = await prisma.adminUser.findUnique({ where: { email } });

    if (!admin) {
      // Constant-work bcrypt comparison to prevent email enumeration via timing
      await verifyDummyPassword(parsed.data.password);
      return withNoStore(
        NextResponse.json(
          { success: false, message: "Invalid email or password." },
          { status: 401 }
        )
      );
    }

    const valid = await verifyPassword(parsed.data.password, admin.passwordHash);
    if (!valid || admin.role !== "ADMIN") {
      return withNoStore(
        NextResponse.json(
          { success: false, message: "Invalid email or password." },
          { status: 401 }
        )
      );
    }

    const token = await signSessionToken({
      sub: admin.id,
      email: admin.email,
      name: admin.name,
      role: "ADMIN",
    });
    await setSessionCookie(token, request);

    return withNoStore(
      NextResponse.json({
        success: true,
        user: {
          email: admin.email,
          name: admin.name,
          role: admin.role,
        },
      })
    );
  } catch (error) {
    console.error("[POST /api/auth/login] Error:", error);
    return withNoStore(
      NextResponse.json(
        { success: false, message: "Unable to complete sign-in right now." },
        { status: 500 }
      )
    );
  }
}

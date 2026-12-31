import { NextResponse } from "next/server";
import { loginSchema } from "@/lib/validations";
import {
  checkDistributedRateLimit,
  extractClientIp,
  hashIdentifier,
} from "@/lib/rate-limit";
import { getPrisma } from "@/lib/prisma";
import {
  setSessionCookie,
  signSessionToken,
  verifyDummyPassword,
  verifyPassword,
} from "@/lib/auth";
import { isDatabaseConfigured, isSessionSecretConfigured } from "@/lib/env";
import { logger } from "@/lib/logger";
import {
  getRequestId,
  isPayloadTooLarge,
  isSameOrigin,
  withNoStore,
} from "@/lib/security";

const MAX_BODY_BYTES = 4 * 1024; // 4 KB

export async function POST(request: Request) {
  const requestId = getRequestId(request);

  try {
    if (!isSameOrigin(request)) {
      logger.warn("auth", "Blocked cross-origin login attempt", { requestId });
      return withNoStore(
        NextResponse.json(
          { success: false, message: "Invalid request origin." },
          { status: 403 }
        ),
        requestId
      );
    }

    if (isPayloadTooLarge(request, MAX_BODY_BYTES)) {
      return withNoStore(
        NextResponse.json(
          { success: false, message: "Request payload is too large." },
          { status: 413 }
        ),
        requestId
      );
    }

    const clientIp = extractClientIp(request.headers);
    const ipHash = hashIdentifier(clientIp);

    const rate = await checkDistributedRateLimit(
      `login:${ipHash}`,
      8,
      15 * 60 * 1000
    );
    if (!rate.allowed) {
      logger.warn("auth", "Login rate limit exceeded", {
        requestId,
        ipHash,
        backend: rate.backend,
      });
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
        ),
        requestId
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
        ),
        requestId
      );
    }

    const body = await request.json().catch(() => null);
    const parsed = loginSchema.safeParse(body);
    if (!parsed.success) {
      return withNoStore(
        NextResponse.json(
          { success: false, message: "Please enter a valid email and password." },
          { status: 400 }
        ),
        requestId
      );
    }

    const prisma = getPrisma();
    if (!prisma) {
      return withNoStore(
        NextResponse.json(
          { success: false, message: "Database client unavailable." },
          { status: 503 }
        ),
        requestId
      );
    }

    const email = parsed.data.email.toLowerCase();
    const admin = await prisma.adminUser.findUnique({ where: { email } });

    if (!admin) {
      await verifyDummyPassword(parsed.data.password);
      logger.warn("auth", "Failed login (unknown account)", { requestId, ipHash });
      return withNoStore(
        NextResponse.json(
          { success: false, message: "Invalid email or password." },
          { status: 401 }
        ),
        requestId
      );
    }

    const valid = await verifyPassword(parsed.data.password, admin.passwordHash);
    if (!valid || admin.role !== "ADMIN") {
      logger.warn("auth", "Failed login (invalid credentials)", {
        requestId,
        ipHash,
        adminId: admin.id,
      });
      return withNoStore(
        NextResponse.json(
          { success: false, message: "Invalid email or password." },
          { status: 401 }
        ),
        requestId
      );
    }

    const token = await signSessionToken({
      sub: admin.id,
      email: admin.email,
      name: admin.name,
      role: "ADMIN",
    });
    await setSessionCookie(token, request);

    logger.info("auth", "Admin signed in", {
      requestId,
      ipHash,
      adminId: admin.id,
    });

    return withNoStore(
      NextResponse.json({
        success: true,
        user: {
          email: admin.email,
          name: admin.name,
          role: admin.role,
        },
      }),
      requestId
    );
  } catch (error) {
    logger.error("auth", "Unhandled login error", { requestId, error });
    return withNoStore(
      NextResponse.json(
        { success: false, message: "Unable to complete sign-in right now." },
        { status: 500 }
      ),
      requestId
    );
  }
}

import { NextResponse } from "next/server";
import { contactFormSchema } from "@/lib/validations";
import {
  checkDistributedRateLimit,
  extractClientIp,
  hashIdentifier,
} from "@/lib/rate-limit";
import { getPrisma } from "@/lib/prisma";
import { sendContactEmail } from "@/lib/email";
import { isDatabaseConfigured } from "@/lib/env";
import { logger } from "@/lib/logger";
import {
  getRequestId,
  isPayloadTooLarge,
  isSameOrigin,
  withNoStore,
} from "@/lib/security";

const MAX_BODY_BYTES = 32 * 1024; // 32 KB

export async function POST(request: Request) {
  const requestId = getRequestId(request);

  try {
    if (!isSameOrigin(request)) {
      logger.warn("contact", "Blocked cross-origin POST", { requestId });
      return withNoStore(
        NextResponse.json(
          { success: false, code: "FORBIDDEN_ORIGIN", message: "Invalid request origin." },
          { status: 403 }
        ),
        requestId
      );
    }

    if (isPayloadTooLarge(request, MAX_BODY_BYTES)) {
      logger.warn("contact", "Rejected oversized payload", { requestId });
      return withNoStore(
        NextResponse.json(
          { success: false, code: "PAYLOAD_TOO_LARGE", message: "Request body is too large." },
          { status: 413 }
        ),
        requestId
      );
    }

    const clientIp = extractClientIp(request.headers);
    const ipHash = hashIdentifier(clientIp);

    const rate = await checkDistributedRateLimit(
      `contact:${ipHash}`,
      5,
      10 * 60 * 1000
    );
    if (!rate.allowed) {
      logger.warn("contact", "Rate limit exceeded", {
        requestId,
        ipHash,
        backend: rate.backend,
      });
      return withNoStore(
        NextResponse.json(
          {
            success: false,
            code: "RATE_LIMITED",
            message: `Too many messages sent. Please wait ${rate.retryAfterSeconds} seconds and try again.`,
          },
          {
            status: 429,
            headers: { "Retry-After": String(rate.retryAfterSeconds) },
          }
        ),
        requestId
      );
    }

    const body = await request.json().catch(() => null);
    if (!body || typeof body !== "object") {
      return withNoStore(
        NextResponse.json(
          { success: false, code: "INVALID_JSON", message: "Invalid request payload." },
          { status: 400 }
        ),
        requestId
      );
    }

    const parsed = contactFormSchema.safeParse(body);
    if (!parsed.success) {
      return withNoStore(
        NextResponse.json(
          {
            success: false,
            code: "VALIDATION_ERROR",
            message: "Please check the highlighted form fields.",
            errors: parsed.error.flatten().fieldErrors,
          },
          { status: 400 }
        ),
        requestId
      );
    }

    const { fullName, email, subject, message, website } = parsed.data;

    // Honeypot triggered: silently accept without saving or emailing
    if (website && website.trim().length > 0) {
      logger.info("contact", "Honeypot spam submission suppressed", {
        requestId,
        ipHash,
      });
      return withNoStore(
        NextResponse.json({
          success: true,
          message: "Thank you for reaching out!",
        }),
        requestId
      );
    }

    const prisma = getPrisma();
    if (!isDatabaseConfigured() || !prisma) {
      logger.warn("contact", "Submission skipped: DATABASE_URL not configured", {
        requestId,
      });
      return withNoStore(
        NextResponse.json(
          {
            success: false,
            code: "SERVICE_NOT_CONFIGURED",
            message:
              "Contact backend is ready, but DATABASE_URL (Supabase PostgreSQL) is not configured yet in this environment. Please configure .env to store messages and enable Resend email delivery.",
          },
          { status: 503 }
        ),
        requestId
      );
    }

    const saved = await prisma.contactMessage.create({
      data: {
        fullName,
        email,
        subject,
        message,
        ipHash,
        status: "UNREAD",
        emailSent: false,
      },
    });

    const emailResult = await sendContactEmail({
      fullName,
      email,
      subject,
      message,
      requestId,
    });

    if (emailResult.sent) {
      await prisma.contactMessage.update({
        where: { id: saved.id },
        data: { emailSent: true },
      });
    } else if (emailResult.reason) {
      logger.warn("contact", "Email notification skipped or failed", {
        requestId,
        messageId: saved.id,
        reason: emailResult.reason,
      });
    }

    logger.info("contact", "Message stored successfully", {
      requestId,
      messageId: saved.id,
      emailDelivered: emailResult.sent,
    });

    return withNoStore(
      NextResponse.json(
        {
          success: true,
          emailDelivered: emailResult.sent,
          message: emailResult.sent
            ? "Your message has been saved and delivered. Thank you for reaching out!"
            : "Your message was saved securely in the database. (Email notification is pending Resend configuration.)",
        },
        { status: 201 }
      ),
      requestId
    );
  } catch (error) {
    logger.error("contact", "Unhandled contact API error", { requestId, error });
    return withNoStore(
      NextResponse.json(
        {
          success: false,
          code: "SERVER_ERROR",
          message:
            "Something went wrong while sending your message. Please try again later.",
        },
        { status: 500 }
      ),
      requestId
    );
  }
}

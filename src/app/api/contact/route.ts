import { NextResponse } from "next/server";
import { contactFormSchema } from "@/lib/validations";
import { checkRateLimit, extractClientIp, hashIdentifier } from "@/lib/rate-limit";
import { getPrisma } from "@/lib/prisma";
import { sendContactEmail } from "@/lib/email";
import { isDatabaseConfigured } from "@/lib/env";
import { isPayloadTooLarge, isSameOrigin, withNoStore } from "@/lib/security";

const MAX_BODY_BYTES = 32 * 1024; // 32 KB

export async function POST(request: Request) {
  try {
    if (!isSameOrigin(request)) {
      return withNoStore(
        NextResponse.json(
          { success: false, code: "FORBIDDEN_ORIGIN", message: "Invalid request origin." },
          { status: 403 }
        )
      );
    }

    if (isPayloadTooLarge(request, MAX_BODY_BYTES)) {
      return withNoStore(
        NextResponse.json(
          { success: false, code: "PAYLOAD_TOO_LARGE", message: "Request body is too large." },
          { status: 413 }
        )
      );
    }

    const clientIp = extractClientIp(request.headers);
    const ipHash = hashIdentifier(clientIp);

    const rate = checkRateLimit(`contact:${ipHash}`, 5, 10 * 60 * 1000);
    if (!rate.allowed) {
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
        )
      );
    }

    const body = await request.json().catch(() => null);
    if (!body || typeof body !== "object") {
      return withNoStore(
        NextResponse.json(
          { success: false, code: "INVALID_JSON", message: "Invalid request payload." },
          { status: 400 }
        )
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
        )
      );
    }

    const { fullName, email, subject, message, website } = parsed.data;

    // Honeypot triggered: silently accept without saving or emailing
    if (website && website.trim().length > 0) {
      return withNoStore(
        NextResponse.json({
          success: true,
          message: "Thank you for reaching out!",
        })
      );
    }

    const prisma = getPrisma();
    if (!isDatabaseConfigured() || !prisma) {
      return withNoStore(
        NextResponse.json(
          {
            success: false,
            code: "SERVICE_NOT_CONFIGURED",
            message:
              "Contact backend is ready, but DATABASE_URL (Supabase PostgreSQL) is not configured yet in this environment. Please configure .env to store messages and enable Resend email delivery.",
          },
          { status: 503 }
        )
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
    });

    if (emailResult.sent) {
      await prisma.contactMessage.update({
        where: { id: saved.id },
        data: { emailSent: true },
      });
    } else if (emailResult.reason) {
      console.warn("[POST /api/contact] Email notification skipped/failed:", emailResult.reason);
    }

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
      )
    );
  } catch (error) {
    console.error("[POST /api/contact] Error:", error);
    return withNoStore(
      NextResponse.json(
        {
          success: false,
          code: "SERVER_ERROR",
          message: "Something went wrong while sending your message. Please try again later.",
        },
        { status: 500 }
      )
    );
  }
}

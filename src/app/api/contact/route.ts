import { NextResponse } from "next/server";
import { contactFormSchema } from "@/lib/validations";
import { checkRateLimit, extractClientIp, hashIdentifier } from "@/lib/rate-limit";
import { getPrisma } from "@/lib/prisma";
import { sendContactEmail } from "@/lib/email";
import { isDatabaseConfigured } from "@/lib/env";

export async function POST(request: Request) {
  try {
    const clientIp = extractClientIp(request.headers);
    const ipHash = hashIdentifier(clientIp);

    const rate = checkRateLimit(`contact:${ipHash}`, 5, 10 * 60 * 1000);
    if (!rate.allowed) {
      return NextResponse.json(
        {
          success: false,
          code: "RATE_LIMITED",
          message: `Too many messages sent. Please wait ${rate.retryAfterSeconds} seconds and try again.`,
        },
        {
          status: 429,
          headers: { "Retry-After": String(rate.retryAfterSeconds) },
        }
      );
    }

    const body = await request.json().catch(() => null);
    if (!body) {
      return NextResponse.json(
        { success: false, code: "INVALID_JSON", message: "Invalid request payload." },
        { status: 400 }
      );
    }

    const parsed = contactFormSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          success: false,
          code: "VALIDATION_ERROR",
          message: "Please check the highlighted form fields.",
          errors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const { fullName, email, subject, message, website } = parsed.data;

    // Honeypot triggered: silently accept without saving or emailing
    if (website && website.trim().length > 0) {
      return NextResponse.json({
        success: true,
        message: "Thank you for reaching out!",
      });
    }

    const prisma = getPrisma();
    if (!isDatabaseConfigured() || !prisma) {
      return NextResponse.json(
        {
          success: false,
          code: "SERVICE_NOT_CONFIGURED",
          message:
            "Contact backend is ready, but DATABASE_URL (Supabase PostgreSQL) is not configured yet in this environment. Please configure .env to store messages and enable Resend email delivery.",
        },
        { status: 503 }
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
    }

    return NextResponse.json(
      {
        success: true,
        emailDelivered: emailResult.sent,
        message: emailResult.sent
          ? "Your message has been saved and delivered. Thank you for reaching out!"
          : "Your message was saved securely in the database. (Email notification is pending Resend configuration.)",
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("[POST /api/contact] Error:", error);
    return NextResponse.json(
      {
        success: false,
        code: "SERVER_ERROR",
        message: "Something went wrong while sending your message. Please try again later.",
      },
      { status: 500 }
    );
  }
}

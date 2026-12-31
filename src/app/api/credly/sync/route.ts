import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { assertAdminApi } from "@/lib/auth";
import { fetchCredlyBadges } from "@/lib/credly";
import { isDatabaseConfigured } from "@/lib/env";
import { logger } from "@/lib/logger";
import { getPrisma } from "@/lib/prisma";
import { checkDistributedRateLimit, extractClientIp, hashIdentifier } from "@/lib/rate-limit";
import { getRequestId, isSameOrigin, withNoStore } from "@/lib/security";

const syncSchema = z.object({
  credlyInput: z.string().trim().min(2, "Enter your Credly username or profile URL.").max(200),
});

export async function POST(request: Request) {
  const requestId = getRequestId(request);

  if (!isSameOrigin(request)) {
    return withNoStore(
      NextResponse.json(
        { success: false, message: "Invalid request origin." },
        { status: 403 }
      ),
      requestId
    );
  }

  const session = await assertAdminApi();
  if (!session || session.role !== "ADMIN") {
    return withNoStore(
      NextResponse.json(
        { success: false, message: "Unauthorized. Please sign in to sync Credly badges." },
        { status: 401 }
      ),
      requestId
    );
  }

  const ipHash = hashIdentifier(extractClientIp(request.headers));
  const rate = await checkDistributedRateLimit(`credly:${ipHash}`, 10, 10 * 60 * 1000);
  if (!rate.allowed) {
    return withNoStore(
      NextResponse.json(
        {
          success: false,
          message: `Too many sync requests. Please wait ${rate.retryAfterSeconds} seconds.`,
        },
        { status: 429, headers: { "Retry-After": String(rate.retryAfterSeconds) } }
      ),
      requestId
    );
  }

  const body = await request.json().catch(() => null);
  const parsed = syncSchema.safeParse(body);
  if (!parsed.success) {
    return withNoStore(
      NextResponse.json(
        {
          success: false,
          message: parsed.error.issues[0]?.message ?? "Invalid Credly input.",
        },
        { status: 400 }
      ),
      requestId
    );
  }

  const result = await fetchCredlyBadges(parsed.data.credlyInput);
  if (!result.ok) {
    return withNoStore(
      NextResponse.json({ success: false, message: result.error }, { status: 400 }),
      requestId
    );
  }

  const prisma = getPrisma();
  if (!isDatabaseConfigured() || !prisma) {
    return withNoStore(
      NextResponse.json(
        {
          success: false,
          code: "DB_NOT_CONFIGURED",
          previewCount: result.badges.length,
          badges: result.badges,
          message: `Found ${result.badges.length} badge(s) for "${result.username}", but DATABASE_URL is not configured yet. Connect Supabase PostgreSQL in .env (or set CREDLY_USERNAME) to persist them.`,
        },
        { status: 503 }
      ),
      requestId
    );
  }

  try {
    let added = 0;
    let updated = 0;

    for (const badge of result.badges) {
      const existing = await prisma.certification.findFirst({
        where: { verifyUrl: badge.verifyUrl },
      });

      if (existing) {
        await prisma.certification.update({
          where: { id: existing.id },
          data: {
            name: badge.name,
            organization: badge.organization,
            issueDate: badge.issueDate,
            imageUrl: badge.imageUrl,
            isTemplate: false,
            sortOrder: badge.sortOrder,
          },
        });
        updated++;
      } else {
        await prisma.certification.create({
          data: {
            name: badge.name,
            organization: badge.organization,
            issueDate: badge.issueDate,
            imageUrl: badge.imageUrl,
            verifyUrl: badge.verifyUrl,
            isTemplate: false,
            sortOrder: badge.sortOrder,
          },
        });
        added++;
      }
    }

    if (result.badges.length > 0) {
      await prisma.certification.deleteMany({
        where: { isTemplate: true },
      });
    }

    revalidatePath("/");
    revalidatePath("/admin");
    revalidatePath("/admin/certifications");

    logger.info("credly", "Synced Credly badges into PostgreSQL", {
      requestId,
      username: result.username,
      added,
      updated,
    });

    return withNoStore(
      NextResponse.json({
        success: true,
        username: result.username,
        added,
        updated,
        total: result.badges.length,
        message:
          result.badges.length === 0
            ? `Connected to "${result.username}", but no public badges were found yet.`
            : `Synced ${result.badges.length} Credly badge(s) (${added} added, ${updated} updated).`,
      }),
      requestId
    );
  } catch (error) {
    logger.error("credly", "Failed to persist Credly badges", { requestId, error });
    return withNoStore(
      NextResponse.json(
        { success: false, message: "Failed to save Credly badges to the database." },
        { status: 500 }
      ),
      requestId
    );
  }
}

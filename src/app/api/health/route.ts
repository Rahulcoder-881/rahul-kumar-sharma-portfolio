import { NextResponse } from "next/server";
import {
  getContactRecipient,
  isDatabaseConfigured,
  isResendConfigured,
  isSessionSecretConfigured,
  isUpstashConfigured,
} from "@/lib/env";
import { getPrisma } from "@/lib/prisma";
import { getRequestId, withNoStore } from "@/lib/security";

export async function GET(request: Request) {
  const requestId = getRequestId(request);
  const databaseConfigured = isDatabaseConfigured();
  let databaseConnected: boolean | null = null;

  if (databaseConfigured) {
    const prisma = getPrisma();
    if (prisma) {
      try {
        await Promise.race([
          prisma.$queryRaw`SELECT 1`,
          new Promise((_, reject) =>
            setTimeout(() => reject(new Error("DB ping timeout")), 3000)
          ),
        ]);
        databaseConnected = true;
      } catch {
        databaseConnected = false;
      }
    } else {
      databaseConnected = false;
    }
  }

  return withNoStore(
    NextResponse.json({
      status: databaseConnected === false ? "degraded" : "ok",
      services: {
        databaseConfigured,
        databaseConnected,
        emailConfigured: isResendConfigured(),
        emailRecipientConfigured: Boolean(getContactRecipient()),
        authConfigured: isSessionSecretConfigured(),
        rateLimitBackend: isUpstashConfigured()
          ? "upstash-redis"
          : "memory-fallback",
      },
    }),
    requestId
  );
}

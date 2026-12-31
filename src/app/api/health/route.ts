import { NextResponse } from "next/server";
import { isDatabaseConfigured, isResendConfigured, isSessionSecretConfigured } from "@/lib/env";

export async function GET() {
  return NextResponse.json({
    status: "ok",
    services: {
      databaseConfigured: isDatabaseConfigured(),
      emailConfigured: isResendConfigured(),
      authConfigured: isSessionSecretConfigured(),
    },
  });
}

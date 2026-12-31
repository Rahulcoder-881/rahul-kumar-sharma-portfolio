import type { NextResponse } from "next/server";

export function isSameOrigin(request: Request): boolean {
  const origin = request.headers.get("origin");
  // Non-browser clients (curl/server-to-server) omit Origin header
  if (!origin) return true;

  const host =
    request.headers.get("x-forwarded-host")?.split(",")[0]?.trim() ||
    request.headers.get("host")?.trim();

  if (!host) return false;

  try {
    const originUrl = new URL(origin);
    return originUrl.host === host;
  } catch {
    return false;
  }
}

export function isSecureRequest(request?: Request): boolean {
  if (request) {
    const proto = request.headers.get("x-forwarded-proto")?.split(",")[0]?.trim();
    if (proto) return proto === "https";
    try {
      return new URL(request.url).protocol === "https:";
    } catch {
      // fall through
    }
  }
  return Boolean(
    process.env.VERCEL === "1" ||
      process.env.NEXT_PUBLIC_SITE_URL?.startsWith("https://")
  );
}

export function withNoStore<T extends NextResponse>(response: T): T {
  response.headers.set("Cache-Control", "no-store, no-cache, must-revalidate, proxy-revalidate");
  response.headers.set("Pragma", "no-cache");
  return response;
}

export function getPrismaErrorCode(error: unknown): string | null {
  if (
    typeof error === "object" &&
    error !== null &&
    "code" in error &&
    typeof (error as { code?: unknown }).code === "string"
  ) {
    return (error as { code: string }).code;
  }
  return null;
}

export function isPayloadTooLarge(request: Request, maxBytes: number): boolean {
  const contentLength = request.headers.get("content-length");
  if (!contentLength) return false;
  const parsed = Number(contentLength);
  return Number.isFinite(parsed) && parsed > maxBytes;
}

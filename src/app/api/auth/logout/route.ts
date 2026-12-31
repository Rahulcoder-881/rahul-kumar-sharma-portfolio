import { NextResponse } from "next/server";
import { clearSessionCookie } from "@/lib/auth";
import { isSameOrigin, withNoStore } from "@/lib/security";

export async function POST(request: Request) {
  if (!isSameOrigin(request)) {
    return withNoStore(
      NextResponse.json(
        { success: false, message: "Invalid request origin." },
        { status: 403 }
      )
    );
  }
  await clearSessionCookie(request);
  return withNoStore(NextResponse.json({ success: true }));
}

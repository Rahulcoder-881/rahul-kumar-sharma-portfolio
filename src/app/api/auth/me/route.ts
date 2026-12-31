import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { withNoStore } from "@/lib/security";

export async function GET() {
  const session = await getSession();
  if (!session) {
    return withNoStore(NextResponse.json({ authenticated: false }, { status: 401 }));
  }
  return withNoStore(
    NextResponse.json({
      authenticated: true,
      user: {
        email: session.email,
        name: session.name,
        role: session.role,
      },
    })
  );
}

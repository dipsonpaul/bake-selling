import { NextResponse } from "next/server";
import { readAdminSessionFromRequest } from "@/lib/admin-auth";

export const runtime = "nodejs";

export async function GET(request: Request) {
  const session = readAdminSessionFromRequest(request);
  return NextResponse.json(
    { authenticated: Boolean(session), username: session?.username ?? null },
    { headers: { "Cache-Control": "private, no-store" } },
  );
}

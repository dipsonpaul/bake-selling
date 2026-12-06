import { NextResponse } from "next/server";
import {
  createAdminSessionCookie,
  isAdminConfigured,
  verifyAdminCredentials,
} from "@/lib/admin-auth";
import { clientKeyFromRequest, rateLimit } from "@/lib/rate-limit";

export const runtime = "nodejs";

export async function POST(request: Request) {
  if (!isAdminConfigured()) {
    return NextResponse.json(
      {
        error:
          "Admin login is not configured yet. Add ADMIN_USERNAME, ADMIN_PASSWORD, and ADMIN_SESSION_SECRET, then republish.",
      },
      { status: 503 },
    );
  }

  const limited = rateLimit(
    `admin-login:${clientKeyFromRequest(request)}`,
    8,
    15 * 60 * 1000,
  );
  if (!limited.ok) {
    return NextResponse.json(
      { error: "Too many login attempts. Try again in a few minutes." },
      { status: 429 },
    );
  }

  let body: { username?: string; password?: string };
  try {
    body = (await request.json()) as { username?: string; password?: string };
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  const username = body.username?.trim() ?? "";
  const password = body.password ?? "";

  if (!verifyAdminCredentials(username, password)) {
    return NextResponse.json(
      { error: "Wrong username or password" },
      { status: 401 },
    );
  }

  const cookie = createAdminSessionCookie(username);
  const response = NextResponse.json({ ok: true });
  response.cookies.set(cookie.name, cookie.value, cookie.options);
  return response;
}

import "server-only";

import { createHmac, timingSafeEqual } from "node:crypto";
import { NextResponse } from "next/server";

const COOKIE_NAME = "kcym_admin_session";
const MAX_AGE_SECONDS = 60 * 60 * 12;

function adminUsername() {
  return (process.env.ADMIN_USERNAME?.trim() || "admin").toLowerCase();
}

function adminPassword() {
  // Local/mock fallback when secret is unset on this VM.
  return process.env.ADMIN_PASSWORD?.trim() || "jinglebakes2026";
}

function sessionSecret() {
  return (
    process.env.ADMIN_SESSION_SECRET?.trim() ||
    "local-dev-only-kcym-vaduthala-session"
  );
}

function sign(value: string) {
  return createHmac("sha256", sessionSecret()).update(value).digest("base64url");
}

function encodeSession(username: string) {
  const payload = Buffer.from(
    JSON.stringify({
      u: username,
      exp: Date.now() + MAX_AGE_SECONDS * 1000,
    }),
    "utf8",
  ).toString("base64url");
  return `${payload}.${sign(payload)}`;
}

function decodeSession(token: string | undefined) {
  if (!token) return null;
  const [payload, signature] = token.split(".");
  if (!payload || !signature) return null;

  const expected = sign(payload);
  const left = Buffer.from(signature);
  const right = Buffer.from(expected);
  if (left.length !== right.length || !timingSafeEqual(left, right)) {
    return null;
  }

  try {
    const data = JSON.parse(Buffer.from(payload, "base64url").toString("utf8")) as {
      u?: string;
      exp?: number;
    };
    if (!data.u || !data.exp || data.exp < Date.now()) return null;
    if (data.u.toLowerCase() !== adminUsername()) return null;
    return { username: data.u };
  } catch {
    return null;
  }
}

export function verifyAdminCredentials(username: string, password: string) {
  const userOk = username.trim().toLowerCase() === adminUsername();
  const pass = password;
  const expected = adminPassword();
  const left = Buffer.from(pass);
  const right = Buffer.from(expected);
  const passOk =
    left.length === right.length && timingSafeEqual(left, right);
  return userOk && passOk;
}

export function createAdminSessionCookie(username: string) {
  const token = encodeSession(username.trim().toLowerCase());
  return {
    name: COOKIE_NAME,
    value: token,
    options: {
      httpOnly: true,
      sameSite: "lax" as const,
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: MAX_AGE_SECONDS,
    },
  };
}

export function clearAdminSessionCookie() {
  return {
    name: COOKIE_NAME,
    value: "",
    options: {
      httpOnly: true,
      sameSite: "lax" as const,
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 0,
    },
  };
}

export function readAdminSessionFromRequest(request: Request) {
  const cookie = request.headers.get("cookie") || "";
  const match = cookie
    .split(";")
    .map((part) => part.trim())
    .find((part) => part.startsWith(`${COOKIE_NAME}=`));
  const token = match?.slice(COOKIE_NAME.length + 1);
  return decodeSession(token);
}

export async function requireAdmin(request: Request) {
  const session = readAdminSessionFromRequest(request);
  if (!session) {
    return NextResponse.json(
      { error: "Admin login required" },
      { status: 401, headers: { "Cache-Control": "private, no-store" } },
    );
  }
  return session;
}

export function isAdminRequest(request: Request) {
  return Boolean(readAdminSessionFromRequest(request));
}

export { COOKIE_NAME };

import "server-only";

import { createHmac, timingSafeEqual } from "node:crypto";
import { NextResponse } from "next/server";

const COOKIE_NAME = "kcym_admin_session";
const MAX_AGE_SECONDS = 60 * 60 * 12;

function readRequiredEnv(name: "ADMIN_USERNAME" | "ADMIN_PASSWORD" | "ADMIN_SESSION_SECRET") {
  return process.env[name]?.trim() || "";
}

export function isAdminConfigured() {
  return Boolean(
    readRequiredEnv("ADMIN_USERNAME") &&
      readRequiredEnv("ADMIN_PASSWORD") &&
      readRequiredEnv("ADMIN_SESSION_SECRET"),
  );
}

function adminUsername() {
  return readRequiredEnv("ADMIN_USERNAME").toLowerCase();
}

function adminPassword() {
  return readRequiredEnv("ADMIN_PASSWORD");
}

function sessionSecret() {
  return readRequiredEnv("ADMIN_SESSION_SECRET");
}

function sign(value: string) {
  const secret = sessionSecret();
  if (!secret) {
    throw new Error("ADMIN_SESSION_SECRET is not configured");
  }
  return createHmac("sha256", secret).update(value).digest("base64url");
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
  if (!token || !isAdminConfigured()) return null;
  const [payload, signature] = token.split(".");
  if (!payload || !signature) return null;

  let expected: string;
  try {
    expected = sign(payload);
  } catch {
    return null;
  }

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
  if (!isAdminConfigured()) return false;

  const expectedUser = adminUsername();
  const expectedPass = adminPassword();
  const providedUser = username.trim().toLowerCase();
  const providedPass = password;

  const userLeft = Buffer.from(providedUser);
  const userRight = Buffer.from(expectedUser);
  const userOk =
    userLeft.length === userRight.length &&
    timingSafeEqual(userLeft, userRight);

  const passLeft = Buffer.from(providedPass);
  const passRight = Buffer.from(expectedPass);
  const passOk =
    passLeft.length === passRight.length &&
    timingSafeEqual(passLeft, passRight);

  return userOk && passOk;
}

export function createAdminSessionCookie(username: string) {
  if (!isAdminConfigured()) {
    throw new Error("Admin is not configured");
  }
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

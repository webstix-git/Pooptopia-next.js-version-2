import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

export const ADMIN_SESSION_COOKIE = "pooptopia_admin_session";
const SESSION_TTL_MS = 1000 * 60 * 60 * 12; // 12 hours

function adminCredentials() {
  return {
    username: process.env.ADMIN_USERNAME?.trim() || "webadmin",
    password: process.env.ADMIN_PASSWORD?.trim() || "xfyI1kQJPUxepp",
  };
}

function sessionSecret() {
  return (
    process.env.ADMIN_SESSION_SECRET?.trim() ||
    `pooptopia-admin-${adminCredentials().password}`
  );
}

function sign(payload: string) {
  return createHmac("sha256", sessionSecret()).update(payload).digest("hex");
}

export function verifyAdminCredentials(username: string, password: string) {
  const expected = adminCredentials();
  const userOk =
    username.length === expected.username.length &&
    timingSafeEqual(Buffer.from(username), Buffer.from(expected.username));
  const passOk =
    password.length === expected.password.length &&
    timingSafeEqual(Buffer.from(password), Buffer.from(expected.password));
  return userOk && passOk;
}

export function createAdminSessionToken() {
  const expiresAt = Date.now() + SESSION_TTL_MS;
  const payload = `admin:${expiresAt}`;
  return `${payload}.${sign(payload)}`;
}

export function isValidAdminSessionToken(token: string | undefined | null) {
  if (!token) return false;
  const [payload, signature] = token.split(".");
  if (!payload || !signature) return false;
  const expected = sign(payload);
  try {
    const a = Buffer.from(signature);
    const b = Buffer.from(expected);
    if (a.length !== b.length || !timingSafeEqual(a, b)) return false;
  } catch {
    return false;
  }
  const [, expiresRaw] = payload.split(":");
  const expiresAt = Number(expiresRaw);
  return Number.isFinite(expiresAt) && expiresAt > Date.now();
}

export async function isAdminLoggedIn() {
  const jar = await cookies();
  return isValidAdminSessionToken(jar.get(ADMIN_SESSION_COOKIE)?.value);
}

export function adminSessionCookieOptions(token: string) {
  return {
    name: ADMIN_SESSION_COOKIE,
    value: token,
    httpOnly: true,
    sameSite: "lax" as const,
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: SESSION_TTL_MS / 1000,
  };
}

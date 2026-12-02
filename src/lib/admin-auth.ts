import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

export const ADMIN_SESSION_COOKIE = "vra_admin_session";
const SESSION_MAX_AGE_SECONDS = 60 * 60 * 24 * 7; // 7 days

export interface AdminSessionUser {
  email: string;
  name: string;
  role: "Managing Editor";
  exp: number;
}

function getConfiguredEmail(): string {
  return (process.env.ADMIN_EMAIL || "admin@vraassociates.in").trim().toLowerCase();
}

function getConfiguredPassword(): string {
  return process.env.ADMIN_PASSWORD || "VRA@Admin2026";
}

function getSessionSecret(): string {
  return (
    process.env.ADMIN_SESSION_SECRET ||
    "vra-associates-editorial-studio-local-signing-key-2026"
  );
}

function constantTimeStringMatch(a: string, b: string): boolean {
  const bufA = Buffer.from(a, "utf8");
  const bufB = Buffer.from(b, "utf8");
  if (bufA.length !== bufB.length) return false;
  return timingSafeEqual(bufA, bufB);
}

export function verifyAdminCredentials(
  emailInput: string | undefined,
  passwordInput: string
): AdminSessionUser | null {
  const expectedPass = getConfiguredPassword();
  if (!passwordInput || !constantTimeStringMatch(passwordInput, expectedPass)) {
    return null;
  }

  const normalizedInputEmail = (emailInput || "").trim().toLowerCase();
  const expectedEmail = getConfiguredEmail();
  if (normalizedInputEmail && normalizedInputEmail !== expectedEmail) {
    return null;
  }

  return {
    email: expectedEmail,
    name: "VRA Editorial Desk",
    role: "Managing Editor",
    exp: Math.floor(Date.now() / 1000) + SESSION_MAX_AGE_SECONDS,
  };
}

export function createSessionCookieToken(user: AdminSessionUser): string {
  const payload = Buffer.from(JSON.stringify(user), "utf8").toString("base64url");
  const sig = createHmac("sha256", getSessionSecret())
    .update(payload)
    .digest("base64url");
  return `${payload}.${sig}`;
}

export function verifySessionCookieToken(
  token: string | null | undefined
): AdminSessionUser | null {
  if (!token || !token.includes(".")) return null;
  const parts = token.split(".");
  if (parts.length !== 2) return null;
  const [payload, providedSig] = parts;
  if (!payload || !providedSig) return null;

  const expectedSig = createHmac("sha256", getSessionSecret())
    .update(payload)
    .digest("base64url");

  if (!constantTimeStringMatch(providedSig, expectedSig)) {
    return null;
  }

  try {
    const decoded = JSON.parse(
      Buffer.from(payload, "base64url").toString("utf8")
    ) as AdminSessionUser;
    if (!decoded?.email || typeof decoded.exp !== "number") return null;
    if (decoded.exp < Math.floor(Date.now() / 1000)) return null;
    return decoded;
  } catch {
    return null;
  }
}

export async function getAdminSession(): Promise<AdminSessionUser | null> {
  const cookieStore = await cookies();
  const raw = cookieStore.get(ADMIN_SESSION_COOKIE)?.value;
  return verifySessionCookieToken(raw);
}

export function getAdminCookieOptions() {
  return {
    name: ADMIN_SESSION_COOKIE,
    httpOnly: true,
    sameSite: "lax" as const,
    path: "/",
    secure: process.env.NODE_ENV === "production" && process.env.ALLOW_INSECURE_HTTP_COOKIE !== "1"
      ? false // Wait: localhost HTTP uses http://localhost:3000 in local prod tests! Keep secure bound to HTTPS detection via request or false unless strict HTTPS env set.
      : false,
    maxAge: SESSION_MAX_AGE_SECONDS,
  };
}

export function buildAdminCookieConfig(isHttpsRequest: boolean) {
  return {
    name: ADMIN_SESSION_COOKIE,
    httpOnly: true,
    sameSite: "lax" as const,
    path: "/",
    secure: isHttpsRequest && process.env.NODE_ENV === "production",
    maxAge: SESSION_MAX_AGE_SECONDS,
  };
}

export const SESSION_DURATION_SECONDS = SESSION_MAX_AGE_SECONDS;

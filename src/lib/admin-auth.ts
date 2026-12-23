import { createHmac, timingSafeEqual } from "node:crypto";

export const ADMIN_COOKIE = "portfolio-admin";
const SESSION_DURATION = 8 * 60 * 60;

export function isSameOriginRequest(request: Request) {
  const origin = request.headers.get("origin");
  const host = request.headers.get("host");
  const forwardedProtocol = request.headers
    .get("x-forwarded-proto")
    ?.split(",")[0]
    .trim();
  const protocol =
    forwardedProtocol || new URL(request.url).protocol.replace(":", "");

  if (!origin || !host || !["http", "https"].includes(protocol)) return false;

  try {
    const parsedOrigin = new URL(origin);
    return (
      parsedOrigin.host.toLowerCase() === host.toLowerCase() &&
      parsedOrigin.protocol === `${protocol}:`
    );
  } catch {
    return false;
  }
}

function sessionSecret() {
  const secret = process.env.SESSION_SECRET;
  if (!secret || secret.length < 32) {
    throw new Error("SESSION_SECRET must contain at least 32 characters.");
  }
  return secret;
}

function sign(value: string) {
  return createHmac("sha256", sessionSecret()).update(value).digest("base64url");
}

export function verifyAdminCredentials(email: unknown, password: unknown) {
  const expectedEmail = process.env.ADMIN_EMAIL;
  const expectedPassword = process.env.ADMIN_PASSWORD;
  if (!expectedEmail || !expectedPassword) {
    throw new Error("ADMIN_EMAIL and ADMIN_PASSWORD must be configured.");
  }
  if (typeof email !== "string" || typeof password !== "string") return false;

  const submittedEmail = Buffer.from(email.trim().toLowerCase());
  const configuredEmail = Buffer.from(expectedEmail.trim().toLowerCase());
  const submittedPassword = Buffer.from(password);
  const configuredPassword = Buffer.from(expectedPassword);

  const emailMatches =
    submittedEmail.length === configuredEmail.length &&
    timingSafeEqual(submittedEmail, configuredEmail);
  const passwordMatches =
    submittedPassword.length === configuredPassword.length &&
    timingSafeEqual(submittedPassword, configuredPassword);

  return emailMatches && passwordMatches;
}

export function createAdminSession() {
  const expiresAt = Math.floor(Date.now() / 1000) + SESSION_DURATION;
  const payload = Buffer.from(JSON.stringify({ expiresAt })).toString(
    "base64url",
  );
  return {
    value: `${payload}.${sign(payload)}`,
    maxAge: SESSION_DURATION,
  };
}

export function isAdminSessionValid(value: string | undefined) {
  if (!value) return false;
  const [payload, signature, ...extra] = value.split(".");
  if (!payload || !signature || extra.length > 0) return false;

  try {
    const expected = Buffer.from(sign(payload));
    const actual = Buffer.from(signature);
    if (
      expected.length !== actual.length ||
      !timingSafeEqual(expected, actual)
    ) {
      return false;
    }

    const session = JSON.parse(
      Buffer.from(payload, "base64url").toString("utf8"),
    ) as { expiresAt?: unknown };
    return (
      typeof session.expiresAt === "number" &&
      session.expiresAt > Math.floor(Date.now() / 1000)
    );
  } catch {
    return false;
  }
}

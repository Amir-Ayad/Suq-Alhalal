import { env } from "../config/env.config.js"

export const REFRESH_COOKIE = "refresh_token"

export const REFRESH_TTL_SECONDS = 30 * 24 * 60 * 60
export const REFRESH_TTL_MS = REFRESH_TTL_SECONDS * 1000

export function refreshCookieOptions(maxAge = REFRESH_TTL_SECONDS) {
  return {
    httpOnly: true,
    secure: env.NODE_ENV === "production",
    sameSite: "lax" as const,
    path: "/v1/auth",
    maxAge,
  }
}

import {
  createHash,
  randomBytes,
  randomUUID,
  timingSafeEqual,
} from "node:crypto"

export const hashRefreshToken = (secret: string) => {
  return createHash("sha256").update(secret).digest("hex")
}

export const createRefreshToken = (sessionId: string = randomUUID()) => {
  const secret = randomBytes(32).toString("base64url")
  return {
    sessionId,
    raw: `${sessionId}.${secret}`,
    tokenHash: hashRefreshToken(secret),
  }
}

export const parseRefreshToken = (raw?: string) => {
  if (!raw) return null
  const separator = raw.indexOf(".")
  if (separator === -1) return null
  const sessionId = raw.slice(0, separator)
  const secret = raw.slice(separator + 1)

  if (!sessionId || !secret) return null
  return { sessionId, secret }
}

export const hashesMatch = (first: string, second: string) => {
  const firstBuffer = Buffer.from(first, "hex")
  const secondBuffer = Buffer.from(second, "hex")
  return (
    firstBuffer.length === secondBuffer.length &&
    timingSafeEqual(firstBuffer, secondBuffer)
  )
}

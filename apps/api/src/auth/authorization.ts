import { FastifyRequest } from "fastify"
import { HttpError } from "../errors/http.js"

const allowedRules = ["admin", "user"] as const
export type UserRole = (typeof allowedRules)[number]

export const requireRole = async (...allowedRules: UserRole[]) => {
  const authorize = (request: FastifyRequest) => {
    if (!allowedRules.includes(request.user.role)) {
      throw HttpError.forbidden("ليس لديك الصلاحيات الكافية.", "FORBIDDEN")
    }
  }
}

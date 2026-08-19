import { FastifyRequest } from "fastify"
import { HttpError } from "../errors/http.js"

const allowedRules = ["admin", "user"] as const
export type UserRole = (typeof allowedRules)[number]

export const requireRole = (...allowedRoles: UserRole[]) => {
  return async (request: FastifyRequest) => {
    if (!request.user) {
      throw HttpError.unauthorized("المصادقة مطلوبة", "UNAUTHORIZED")
    }

    if (!allowedRoles.includes(request.user.role)) {
      throw HttpError.forbidden("ليس لديك الصلاحيات الكافية.", "FORBIDDEN")
    }
  }
}

import "@fastify/jwt"
import { Database } from "@repo/database"
import { UserRole } from "../auth/authorization.ts"

interface AuthUser {
  sub: string
  role: UserRole
}

declare module "@fastify/jwt" {
  interface FastifyJWT {
    payload: AuthUser
    user: AuthUser
  }
}

declare module "fastify" {
  interface FastifyInstance {
    db: Database
    authenticate(request: FastifyRequest, reply: FastifyReply): Promise<void>
    realtimeIdentity: RealtimeIdentity | null
  }
}

export {}

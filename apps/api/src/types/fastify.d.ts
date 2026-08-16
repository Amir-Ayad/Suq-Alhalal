import type { Database } from "@repo/database"

declare module "fastify" {
  interface FastifyInstance {
    db: Database
  }
}

export {}

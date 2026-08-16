import { createDatabase } from "@repo/database"
import type { FastifyInstance } from "fastify"

export default async function fp(app: FastifyInstance) {
  const database = createDatabase()

  try {
    await database.db.execute("select 1")
  } catch (error) {
    await database.close().catch(() => undefined)
    throw error
  }

  app.decorate("db", database.db)
  app.log.info("Database connection established")

  app.addHook("onClose", async () => {
    await database.close()
  })
}

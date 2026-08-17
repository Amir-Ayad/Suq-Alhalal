import { createDatabase } from "@repo/database"
import type { FastifyInstance } from "fastify"
import fastifyPlugin from "fastify-plugin"

async function databasePlugin(app: FastifyInstance) {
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

export default fastifyPlugin(databasePlugin, {
  name: "db",
})

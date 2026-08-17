import "dotenv/config"
import { buildApp } from "./app.js"
import { env } from "./config/env.config.js"

const app = await buildApp()

const port = Number(env.PORT ?? 3001)
const host = "0.0.0.0"

let isShuttingDown = false

async function shutdown(signal: NodeJS.Signals) {
  if (isShuttingDown) return
  isShuttingDown = true

  app.log.info({ signal }, "Shutting down")

  try {
    await app.close()
  } catch (error) {
    app.log.error(error)
    process.exitCode = 1
  }
}

for (const signal of ["SIGINT", "SIGTERM"] as const) {
  process.once(signal, () => void shutdown(signal))
}

try {
  await app.listen({ port, host })
} catch (error) {
  app.log.error(error)
  await app.close()
  process.exitCode = 1
}

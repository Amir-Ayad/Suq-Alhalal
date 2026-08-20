import cookie from "@fastify/cookie"
import cors from "@fastify/cors"
import Fastify from "fastify"
import { env } from "./config/env.config.js"

import errorHandler from "./errors/error-handler.js"
import v1Routes from "./modules/v1/index.js"
import authPlugin from "./plugins/auth.plugin.js"
import databasePlugin from "./plugins/database.plugin.js"
import { realtimePlugin } from "./realtime/websocket.plugin.js"

export async function buildApp() {
  const app = Fastify({
    logger: {
      transport: {
        target: "pino-pretty",
        options: {
          colorize: true,
          translateTime: "SYS:standard",
          ignore: "pid,hostname",
        },
      },
    },
  })

  errorHandler(app)
  await app.register(authPlugin)
  await app.register(databasePlugin)
  await app.register(realtimePlugin, { path: "/v1/realtime" })

  await app.register(cookie)

  await app.register(cors, {
    origin: env.CORS_ORIGINS,
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
  })

  await app.register(v1Routes, { prefix: "/v1" })

  app.get("/", () => {
    return {
      message: "سوق الحلال API",
    }
  })

  return app
}

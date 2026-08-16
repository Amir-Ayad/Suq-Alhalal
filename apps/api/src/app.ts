import cors from "@fastify/cors"
import Fastify from "fastify"
import { ENV } from "./config/env.config.js"
import { registerErrorHandler } from "./errors/error-handler.js"
import databasePlugin from "./plugins/database.plugin.js"

const PUBLIC_ROUTES: { method: string; url: string }[] = [
  { method: "POST", url: "/v1/auth/login" },
  { method: "POST", url: "/v1/auth/refresh" },
]

function isPublicRoute(method: string, url: string): boolean {
  const path = url.split("?")[0]
  return PUBLIC_ROUTES.some(
    (route) => route.method === method && route.url === path
  )
}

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

  await app.register(databasePlugin)

  registerErrorHandler(app)

  await app.register(cors, {
    origin: ENV.CORS_ORIGINS,
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
  })

  app.get("/health", async () => {
    return {
      status: "ok",
      timestamp: new Date().toISOString(),
    }
  })

  app.get("/", () => {
    return {
      message: "سوق الحلال API",
    }
  })

  return app
}

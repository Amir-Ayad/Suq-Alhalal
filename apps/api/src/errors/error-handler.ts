import type { FastifyInstance } from "fastify"
import { HttpError } from "./http.js"

export default function fp(app: FastifyInstance) {
  app.setErrorHandler((error, request, reply) => {
    if (error instanceof HttpError) {
      if (error.statusCode >= 500) {
        request.log.error({ err: error }, error.message)
      }
      return reply.code(error.statusCode).send(error.payload)
    }

    request.log.error({ err: error }, "Unhandled request error")

    return reply.code(500).send({
      message: "Internal server error",
      code: "INTERNAL_SERVER_ERROR",
    })
  })

  // Unmatched routes do not reach setErrorHandler.
  app.setNotFoundHandler((request, reply) => {
    const error = HttpError.notFound(
      `Route ${request.method} ${request.url} not found`,
      "ROUTE_NOT_FOUND"
    )

    return reply.code(error.statusCode).send(error.payload)
  })
}

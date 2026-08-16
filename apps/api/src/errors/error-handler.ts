import type { FastifyInstance } from "fastify"
import { HttpError } from "./http.js"

export function registerErrorHandler(app: FastifyInstance) {
  app.setErrorHandler((error, request, reply) => {
    if (error instanceof HttpError) {
      if (error.statusCode >= 500) {
        request.log.error({ err: error }, error.message)
      }

      return reply.code(error.statusCode).send(error.payload)
    }

    request.log.error({ err: error }, "خطأ غير معالج أثناء تنفيذ الطلب")

    return reply.code(500).send({
      message: "حدث خطأ داخلي في الخادم",
      code: "INTERNAL_SERVER_ERROR",
    })
  })

  // Unmatched routes do not reach setErrorHandler.
  app.setNotFoundHandler((request, reply) => {
    const error = HttpError.notFound(
      `المسار ${request.method} ${request.url} غير موجود`,
      "ROUTE_NOT_FOUND"
    )

    return reply.code(error.statusCode).send(error.payload)
  })
}

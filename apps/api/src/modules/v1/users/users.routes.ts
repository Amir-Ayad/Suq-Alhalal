import type { FastifyInstance } from "fastify"
import { requireRole } from "../../../auth/authorization.js"
import { UsersController } from "./users.controller.js"
import { UsersService } from "./users.service.js"

export default function usersRoutes(app: FastifyInstance) {
  const usersController = new UsersController(new UsersService(app.db))

  app.get("/", {
    preHandler: [app.authenticate, requireRole("admin")],
    handler: usersController.getAll,
  })
}

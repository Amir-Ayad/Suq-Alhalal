import { FastifyInstance } from "fastify"
import { requireRole } from "../../../auth/authorization.js"
import { ListingsController } from "./listings.controller.js"
import { ListingsService } from "./listings.service.js"

export default function listingsRoutes(app: FastifyInstance) {
  const listingsService = new ListingsService(app.db)
  const listingsController = new ListingsController(listingsService)

  app.get("/", listingsController.getAll)
  app.get("/me", {
    preHandler: app.authenticate,
    handler: listingsController.getMine,
  })
  app.get("/:id", listingsController.getOne)
  app.post("/", {
    preHandler: app.authenticate,
    handler: listingsController.create,
  })
  app.put("/:id", {
    preHandler: app.authenticate,
    handler: listingsController.update,
  })
  app.delete("/:id", {
    preHandler: app.authenticate,
    handler: listingsController.deleteOne,
  })
  app.delete("/", {
    preHandler: [app.authenticate, requireRole("admin")],
    handler: listingsController.deleteAll,
  })
  app.delete("/me", {
    preHandler: app.authenticate,
    handler: listingsController.deleteUsersAllListings,
  })
}

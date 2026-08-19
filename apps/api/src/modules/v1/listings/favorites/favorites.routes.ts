import { FastifyInstance } from "fastify"
import { FavoritesController } from "./favorites.controller.js"
import { FavoritesService } from "./favorites.service.js"

export default function favoritesRoutes(app: FastifyInstance) {
  const favoritesService = new FavoritesService(app.db)
  const favoritesController = new FavoritesController(favoritesService)

  app.get("/", {
    preHandler: app.authenticate,
    handler: favoritesController.getAll,
  })
  app.post("/:listingId", {
    preHandler: app.authenticate,
    handler: favoritesController.create,
  })
  app.delete("/:listingId", {
    preHandler: app.authenticate,
    handler: favoritesController.deleteOne,
  })
}

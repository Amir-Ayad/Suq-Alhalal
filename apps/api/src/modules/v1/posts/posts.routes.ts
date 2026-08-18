import { FastifyInstance } from "fastify"
import { PostsController } from "./posts.controller.js"
import { PostsService } from "./posts.service.js"

export default function postsRoutes(app: FastifyInstance) {
  const postsService = new PostsService(app.db)
  const postsController = new PostsController(postsService)
  app.get("/", postsController.getAll)
}

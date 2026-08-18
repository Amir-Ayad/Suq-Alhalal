import { FastifyInstance } from "fastify"
import { PostsService } from "./post.service.js"

export default function postRoutes(app: FastifyInstance) {
  const postsService = new PostsService(app.db)
  app.get("/", (req, rep)=> postsService.getAll({}))
}

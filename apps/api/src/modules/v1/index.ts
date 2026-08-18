import { FastifyInstance } from "fastify"
import authRoutes from "./auth/auth.routes.js"
import postsRoutes from "./posts/posts.routes.js"

export default function v1Routes(app: FastifyInstance) {
  app.register(authRoutes, { prefix: "/auth" })
  app.register(postsRoutes, {prefix: "/posts"})
}

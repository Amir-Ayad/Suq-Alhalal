import { FastifyInstance } from "fastify"
import authRoutes from "./auth/auth.routes.js"
import listingsRoutes from "./listings/listings.routes.js"

export default function v1Routes(app: FastifyInstance) {
  app.register(authRoutes, { prefix: "/auth" })
  app.register(listingsRoutes, {prefix: "/listings"})
}

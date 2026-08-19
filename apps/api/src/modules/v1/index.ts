import { FastifyInstance } from "fastify"
import authRoutes from "./auth/auth.routes.js"
import conversationsRoutes from "./conversations/conversations.routes.js"
import messagesRoutes from "./conversations/messages/messages.routes.js"
import participantsRoutes from "./conversations/participants/participants.routes.js"
import favoritesRoutes from "./listings/favorites/favorites.routes.js"
import listingsRoutes from "./listings/listings.routes.js"

export default function v1Routes(app: FastifyInstance) {
  app.register(authRoutes, { prefix: "/auth" })
  app.register(conversationsRoutes, { prefix: "/conversations" })
  app.register(messagesRoutes, { prefix: "/conversations" })
  app.register(participantsRoutes, { prefix: "/conversations" })
  app.register(favoritesRoutes, { prefix: "/favorites" })
  app.register(listingsRoutes, { prefix: "/listings" })
}

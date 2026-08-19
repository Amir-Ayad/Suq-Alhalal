import { FastifyInstance } from "fastify"
import { ConversationsController } from "./conversations.controller.js"
import { ConversationsService } from "./conversations.service.js"

// Mounts conversation endpoints under the /conversations v1 prefix.
export default function conversationsRoutes(app: FastifyInstance) {
  // Share Fastify's database connection through service and controller layers.
  const service = new ConversationsService(app.db)
  const controller = new ConversationsController(service)

  // List the authenticated user's conversations.
  app.get("/", { preHandler: app.authenticate, handler: controller.getAll })
  // Fetch one conversation only when the user belongs to it.
  app.get("/:conversationId", {
    preHandler: app.authenticate,
    handler: controller.getOne,
  })
  // Create a conversation with the supplied participants.
  app.post("/", { preHandler: app.authenticate, handler: controller.create })
  // Delete a conversation after the service checks membership.
  app.delete("/:conversationId", {
    preHandler: app.authenticate,
    handler: controller.deleteOne,
  })
}

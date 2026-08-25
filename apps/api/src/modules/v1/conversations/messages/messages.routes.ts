import { FastifyInstance } from "fastify"
import { MessagesController } from "./messages.controller.js"
import { MessagesService } from "./messages.service.js"

// Adds nested message endpoints beneath the /conversations v1 prefix.
export default function messagesRoutes(app: FastifyInstance) {
  // Build this route group's dependencies from Fastify's database decorator.
  const service = new MessagesService(app.db)
  const controller = new MessagesController(
    service,
    app.messageBroadcaster,
    app.log
  )

  // List messages visible to a conversation participant.
  app.get("/:conversationId/messages", {
    preHandler: app.authenticate,
    handler: controller.getAll,
  })
  // Add a message as the authenticated participant.
  app.post("/:conversationId/messages", {
    preHandler: app.authenticate,
    handler: controller.create,
  })
  // Delete a message only when the authenticated user sent it.
  app.delete("/:conversationId/messages/:messageId", {
    preHandler: app.authenticate,
    handler: controller.deleteOne,
  })
}

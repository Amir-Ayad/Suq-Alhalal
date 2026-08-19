import { FastifyInstance } from "fastify"
import { ParticipantsController } from "./participants.controller.js"
import { ParticipantsService } from "./participants.service.js"

// Adds nested participant endpoints beneath the /conversations v1 prefix.
export default function participantsRoutes(app: FastifyInstance) {
  // Build this route group's dependencies from Fastify's database decorator.
  const service = new ParticipantsService(app.db)
  const controller = new ParticipantsController(service)

  // List all memberships after verifying the requester belongs here.
  app.get("/:conversationId/participants", {
    preHandler: app.authenticate,
    handler: controller.getAll,
  })
  // Add a user after verifying the requester belongs here.
  app.post("/:conversationId/participants", {
    preHandler: app.authenticate,
    handler: controller.add,
  })
  // Remove a membership after verifying the requester belongs here.
  app.delete("/:conversationId/participants/:participantId", {
    preHandler: app.authenticate,
    handler: controller.remove,
  })
}

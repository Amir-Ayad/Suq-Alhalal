import type { CreateConversationInput } from "@repo/validation"
import type { FastifyReply, FastifyRequest } from "fastify"
import { successResponse } from "../../../utils/response.util.js"
import { ConversationsService } from "./conversations.service.js"

// Fastify request shapes used by this controller's dynamic path and JSON body.
type ConversationParams = { conversationId: string }

// Translates authenticated HTTP requests into conversation service calls.
export class ConversationsController {
  constructor(private readonly conversationsService: ConversationsService) {}

  // req.user.sub is the authenticated user's ID supplied by the auth hook.
  getAll = async (req: FastifyRequest, reply: FastifyReply) => {
    const conversations = await this.conversationsService.getAll(req.user.sub)
    return reply.send(successResponse(conversations))
  }

  // The service returns 404 when the requester cannot access this conversation.
  getOne = async (
    req: FastifyRequest<{ Params: ConversationParams }>,
    reply: FastifyReply
  ) => {
    const conversation = await this.conversationsService.getOne(
      req.params.conversationId,
      req.user.sub
    )
    return reply.send(successResponse(conversation))
  }

  // Creates a listing conversation for the authenticated buyer.
  create = async (
    req: FastifyRequest<{ Body: CreateConversationInput }>,
    reply: FastifyReply
  ) => {
    const conversation = await this.conversationsService.create(
      req.user.sub,
      req.body
    )
    return reply.status(201).send(successResponse(conversation))
  }

  // Delegates membership authorization before deleting the conversation.
  deleteOne = async (
    req: FastifyRequest<{ Params: ConversationParams }>,
    reply: FastifyReply
  ) => {
    const result = await this.conversationsService.deleteOne(
      req.params.conversationId,
      req.user.sub
    )
    return reply.send(successResponse(result))
  }
}

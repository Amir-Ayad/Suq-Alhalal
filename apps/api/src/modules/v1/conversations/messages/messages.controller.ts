import { FastifyReply, FastifyRequest } from "fastify"
import { successResponse } from "../../../../utils/response.util.js"
import { MessagesService } from "./messages.service.js"

// messageId is optional because collection routes contain only conversationId.
type MessageParams = { conversationId: string; messageId?: string }
type CreateMessageBody = { content: string }

// Adapts nested message requests to the service and the API response envelope.
export class MessagesController {
  constructor(private readonly messagesService: MessagesService) {}

  // Fetches messages using the path conversation and authenticated user IDs.
  getAll = async (
    req: FastifyRequest<{ Params: MessageParams }>,
    reply: FastifyReply
  ) => {
    const messages = await this.messagesService.getAll(
      req.params.conversationId,
      req.user.sub
    )
    return reply.send(successResponse(messages))
  }

  // Passes the request body content to the service and responds with 201.
  create = async (
    req: FastifyRequest<{ Params: MessageParams; Body: CreateMessageBody }>,
    reply: FastifyReply
  ) => {
    const message = await this.messagesService.create(
      req.params.conversationId,
      req.user.sub,
      req.body.content
    )
    return reply.status(201).send(successResponse(message))
  }

  // The delete route guarantees messageId exists despite its shared optional type.
  deleteOne = async (
    req: FastifyRequest<{ Params: MessageParams }>,
    reply: FastifyReply
  ) => {
    const message = await this.messagesService.deleteOne(
      req.params.messageId!,
      req.user.sub
    )
    return reply.send(successResponse(message))
  }
}

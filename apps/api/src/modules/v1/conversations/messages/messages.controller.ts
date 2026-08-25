import type { FastifyBaseLogger, FastifyReply, FastifyRequest } from "fastify"
import type { CreateMessageInput } from "@repo/validation"
import { HttpError } from "../../../../errors/http.js"
import {
  type ConversationMessageBroadcaster,
  toConversationMessage,
} from "../../../../realtime/messages.js"
import { successResponse } from "../../../../utils/response.util.js"
import { MessagesService } from "./messages.service.js"

type ConversationParams = { conversationId: string }
type MessageParams = ConversationParams & { messageId: string }

// Adapts nested message requests to the service and the API response envelope.
export class MessagesController {
  constructor(
    private readonly messagesService: MessagesService,
    private readonly broadcaster: ConversationMessageBroadcaster,
    private readonly log: FastifyBaseLogger
  ) {}

  // Fetches messages using the path conversation and authenticated user IDs.
  getAll = async (
    req: FastifyRequest<{ Params: ConversationParams }>,
    reply: FastifyReply
  ) => {
    const messages = await this.messagesService.getAll(
      req.params.conversationId,
      req.user.sub
    )
    return reply.send(successResponse(messages.map(toConversationMessage)))
  }

  // Passes the request body content to the service and responds with 201.
  create = async (
    req: FastifyRequest<{
      Params: ConversationParams
      Body: CreateMessageInput
    }>,
    reply: FastifyReply
  ) => {
    const savedMessage = await this.messagesService.create(
      req.params.conversationId,
      req.user.sub,
      req.body?.content
    )

    if (!savedMessage) throw HttpError.internal("تعذر إنشاء الرسالة")

    const message = toConversationMessage(savedMessage)
    void this.broadcaster.broadcastCreated(message).catch((error: unknown) => {
      this.log.error(
        { err: error, conversationId: req.params.conversationId },
        "HTTP message broadcast failed"
      )
    })

    return reply.status(201).send(successResponse(message))
  }

  // Deletes only the authenticated sender's message.
  deleteOne = async (
    req: FastifyRequest<{ Params: MessageParams }>,
    reply: FastifyReply
  ) => {
    const message = await this.messagesService.deleteOne(
      req.params.messageId,
      req.user.sub
    )
    return reply.send(successResponse(toConversationMessage(message)))
  }
}

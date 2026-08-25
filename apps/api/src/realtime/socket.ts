import websocket from "@fastify/websocket"
import type { ServerEvent } from "@repo/types"
import { clientEventSchema } from "@repo/validation"
import type {
  FastifyBaseLogger,
  FastifyPluginAsync,
  FastifyRequest,
} from "fastify"
import fastifyPlugin from "fastify-plugin"
import { type RawData, WebSocket } from "ws"
import { HttpError } from "../errors/http.js"
import { MessagesService } from "../modules/v1/conversations/messages/messages.service.js"
import {
  ConversationMessageBroadcaster,
  toConversationMessage,
} from "./messages.js"

export class WebSocketConnections {
  private readonly socketsByUser = new Map<string, Set<WebSocket>>()

  add(userId: string, socket: WebSocket) {
    const sockets = this.socketsByUser.get(userId) ?? new Set<WebSocket>()
    sockets.add(socket)
    this.socketsByUser.set(userId, sockets)
  }

  remove(userId: string, socket: WebSocket) {
    const sockets = this.socketsByUser.get(userId)
    if (!sockets) return

    sockets.delete(socket)
    if (sockets.size === 0) this.socketsByUser.delete(userId)
  }

  getForUser(userId: string) {
    return this.socketsByUser.get(userId) ?? []
  }

  send(socket: WebSocket, event: ServerEvent) {
    if (socket.readyState === WebSocket.OPEN) {
      socket.send(JSON.stringify(event))
    }
  }
}

class MessageSocketHandler {
  constructor(
    private readonly messagesService: MessagesService,
    private readonly connections: WebSocketConnections,
    private readonly broadcaster: ConversationMessageBroadcaster,
    private readonly log: FastifyBaseLogger
  ) {}

  handleConnection = (socket: WebSocket, request: FastifyRequest) => {
    const authenticatedUserId = this.authenticate(socket, request)

    void authenticatedUserId.then((userId) => {
      if (userId && socket.readyState === WebSocket.OPEN) {
        this.connections.add(userId, socket)
      }
    })

    socket.on("close", () => {
      void authenticatedUserId.then((userId) => {
        if (userId) this.connections.remove(userId, socket)
      })
    })

    socket.on("message", (raw, isBinary) => {
      void authenticatedUserId.then((userId) => {
        if (userId) return this.handleMessage(raw, isBinary, socket, userId)
      })
    })
  }

  private async authenticate(socket: WebSocket, request: FastifyRequest) {
    try {
      await request.jwtVerify()
      return request.user.sub
    } catch {
      socket.close(1008, "المصادقة مطلوبة")
      return null
    }
  }

  private async handleMessage(
    raw: RawData,
    isBinary: boolean,
    socket: WebSocket,
    userId: string
  ) {
    let requestId: string | undefined

    try {
      if (isBinary) {
        throw HttpError.badRequest(
          "الرسائل الثنائية غير مدعومة",
          undefined,
          "INVALID_MESSAGE"
        )
      }

      let event: unknown
      try {
        event = JSON.parse(raw.toString())
      } catch {
        throw HttpError.badRequest(
          "صيغة الرسالة غير صالحة",
          undefined,
          "INVALID_MESSAGE"
        )
      }

      if (
        typeof event === "object" &&
        event !== null &&
        "requestId" in event &&
        typeof event.requestId === "string" &&
        event.requestId.length > 0 &&
        event.requestId.length <= 128
      ) {
        requestId = event.requestId
      }

      const parsed = clientEventSchema.safeParse(event)
      if (!parsed.success) {
        throw HttpError.fromZod(parsed.error, "خطأ بالمدخلات")
      }

      requestId = parsed.data.requestId
      const { conversationId, content } = parsed.data.payload
      const savedMessage = await this.messagesService.create(
        conversationId,
        userId,
        content
      )

      if (!savedMessage) throw HttpError.internal("تعذر إنشاء الرسالة")

      const message = toConversationMessage(savedMessage)
      this.connections.send(socket, {
        type: "message.ack",
        requestId,
        message,
      })

      void this.broadcaster
        .broadcastCreated(message, socket)
        .catch((error: unknown) => {
          this.log.error(
            { err: error, conversationId },
            "WebSocket message broadcast failed"
          )
        })
    } catch (error) {
      const event = this.toErrorEvent(error, requestId)
      const log =
        error instanceof HttpError && error.statusCode < 500
          ? this.log.warn.bind(this.log)
          : this.log.error.bind(this.log)

      log({ err: error, userId }, "Realtime message failed")
      this.connections.send(socket, event)
    }
  }

  private toErrorEvent(
    error: unknown,
    requestId?: string
  ): Extract<ServerEvent, { type: "error" }> {
    if (error instanceof HttpError && error.statusCode < 500) {
      return {
        type: "error",
        requestId,
        code:
          error.code === "FORBIDDEN" ||
          error.code === "SCHEMA_VALIDATION_FAILED" ||
          error.code === "INVALID_MESSAGE"
            ? error.code
            : "INVALID_MESSAGE",
        message: error.message,
      }
    }

    return {
      type: "error",
      requestId,
      code: "INTERNAL_SERVER_ERROR",
      message: "حدث خطأ داخلي، يرجى المحاولة مرة أخرى",
    }
  }
}

type RealtimePluginOptions = { path?: string }

const registerRealtime: FastifyPluginAsync<RealtimePluginOptions> = async (
  app,
  options
) => {
  await app.register(websocket, {
    options: { maxPayload: 64 * 1024, perMessageDeflate: false },
  })

  const connections = new WebSocketConnections()
  const broadcaster = new ConversationMessageBroadcaster(app.db, connections)
  const socketHandler = new MessageSocketHandler(
    new MessagesService(app.db),
    connections,
    broadcaster,
    app.log
  )

  app.decorate("messageBroadcaster", broadcaster)
  app.get(
    options.path ?? "/v1/realtime",
    { websocket: true },
    socketHandler.handleConnection
  )
}

export const realtimePlugin = fastifyPlugin(registerRealtime, {
  name: "realtime",
  dependencies: ["db"],
})

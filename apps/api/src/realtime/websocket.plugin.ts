import websocket from "@fastify/websocket"
import { conversations, messages, participants } from "@repo/database"
import { and, eq } from "drizzle-orm"
import type { FastifyPluginAsync } from "fastify"
import type { RawData, WebSocket } from "ws"
import {
  clientEventSchema,
  type MessageDto,
  type ServerEvent,
} from "./contracts.js"

type RealtimeOptions = { path?: string }

const send = (socket: WebSocket, event: ServerEvent) => {
  if (socket.readyState === 1) socket.send(JSON.stringify(event))
}

export const realtimePlugin: FastifyPluginAsync<RealtimeOptions> = async (
  fastify,
  options
) => {
  await fastify.register(websocket, {
    options: { maxPayload: 64 * 1024, perMessageDeflate: false },
  })

  const connections = new Map<string, Set<WebSocket>>()
  const path = options.path ?? "/v1/realtime"

  fastify.get(path, { websocket: true }, (socket, request) => {
    void (async () => {
      try {
        await request.jwtVerify()
      } catch {
        socket.close(1008, "Unauthorized")
        return
      }

      const userId = request.user.sub
      const userConnections = connections.get(userId) ?? new Set<WebSocket>()
      userConnections.add(socket)
      connections.set(userId, userConnections)

      socket.on("close", () => {
        userConnections.delete(socket)
        if (userConnections.size === 0) connections.delete(userId)
      })

      socket.on("message", (raw, isBinary) => {
        void handleMessage(raw, isBinary, socket, userId)
      })
    })()
  })

  async function handleMessage(
    raw: RawData,
    isBinary: boolean,
    socket: WebSocket,
    userId: string
  ) {
    let requestId: string | undefined

    try {
      if (isBinary) throw new Error("Binary messages are not supported")
      const parsed = clientEventSchema.safeParse(JSON.parse(raw.toString()))
      if (!parsed.success) throw new Error("Invalid event")
      requestId = parsed.data.requestId

      const { conversationId, text } = parsed.data.payload
      const [membership] = await fastify.db
        .select({ id: participants.id })
        .from(participants)
        .where(
          and(
            eq(participants.conversationId, conversationId),
            eq(participants.userId, userId)
          )
        )

      if (!membership) throw new Error("انت لست مشاركا بهذه المحادثة!")

      const message = await fastify.db.transaction(async (tx) => {
        const [created] = await tx
          .insert(messages)
          .values({ conversationId, senderId: userId, content: text.trim() })
          .returning()

        await tx
          .update(conversations)
          .set({ updatedAt: new Date() })
          .where(eq(conversations.id, conversationId))

        return created
      })

      if (!message) throw new Error("Message could not be created")

      const dto: MessageDto = {
        id: message.id,
        conversationId: message.conversationId,
        senderId: message.senderId,
        content: message.content,
        createdAt: message.createdAt.toISOString(),
      }

      send(socket, { type: "message.ack", requestId, message: dto })

      const [conversationParticipants] = await Promise.all([
        fastify.db
          .select({ userId: participants.userId })
          .from(participants)
          .where(eq(participants.conversationId, conversationId)),
      ])

      for (const participant of conversationParticipants) {
        for (const participantSocket of connections.get(participant.userId) ??
          []) {
          if (participantSocket !== socket) {
            send(participantSocket, { type: "message.created", message: dto })
          }
        }
      }
    } catch (error) {
      fastify.log.warn({ err: error, userId }, "Realtime message failed")
      send(socket, {
        type: "error",
        requestId,
        code: "INVALID_MESSAGE",
        message: error instanceof Error ? error.message : "Message failed",
      })
    }
  }
}

import { type Database, type Message, participants } from "@repo/database"
import type { ConversationMessage, ServerEvent } from "@repo/types"
import { eq } from "drizzle-orm"
import type { WebSocket } from "ws"
import type { WebSocketConnections } from "./socket.js"

export const toConversationMessage = (
  message: Message
): ConversationMessage => ({
  id: message.id,
  conversationId: message.conversationId,
  senderId: message.senderId,
  content: message.content,
  editedAt: message.editedAt?.toISOString() ?? null,
  deletedAt: message.deletedAt?.toISOString() ?? null,
  createdAt: message.createdAt.toISOString(),
  updatedAt: message.updatedAt.toISOString(),
})

export class ConversationMessageBroadcaster {
  constructor(
    private readonly db: Database,
    private readonly connections: WebSocketConnections
  ) {}

  async broadcastCreated(
    message: ConversationMessage,
    excludedSocket?: WebSocket
  ) {
    const conversationParticipants = await this.db
      .select({ userId: participants.userId })
      .from(participants)
      .where(eq(participants.conversationId, message.conversationId))

    const event: ServerEvent = { type: "message.created", message }

    for (const participant of conversationParticipants) {
      for (const socket of this.connections.getForUser(participant.userId)) {
        if (socket !== excludedSocket) this.connections.send(socket, event)
      }
    }
  }
}

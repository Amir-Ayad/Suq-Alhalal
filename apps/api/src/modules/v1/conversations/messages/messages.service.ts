import { conversations, Database, messages, participants } from "@repo/database"
import { and, desc, eq } from "drizzle-orm"
import { handleDatabaseError } from "../../../../errors/database-errors-handler.js"
import { HttpError } from "../../../../errors/http.js"

// Handles message persistence and conversation-level access control.
export class MessagesService {
  constructor(private readonly db: Database) {}

  // Stops non-members from reading or posting in the conversation.
  private async assertParticipant(conversationId: string, userId: string) {
    const [participant] = await this.db
      .select({ id: participants.id })
      .from(participants)
      .where(
        and(
          eq(participants.conversationId, conversationId),
          eq(participants.userId, userId)
        )
      )

    if (!participant) {
      throw HttpError.forbidden("لست مشاركاً في هذه المحادثة", "FORBIDDEN")
    }
  }

  // Lists the conversation's messages from newest to oldest.
  getAll = async (conversationId: string, userId: string) => {
    await this.assertParticipant(conversationId, userId)
    return this.db
      .select()
      .from(messages)
      .where(eq(messages.conversationId, conversationId))
      .orderBy(desc(messages.createdAt))
  }

  // Stores a non-empty message after confirming the sender is a participant.
  create = async (conversationId: string, userId: string, content: string) => {
    try {
      await this.assertParticipant(conversationId, userId)
      // Normalize surrounding whitespace and reject whitespace-only messages.
      const text = content.trim()
      if (!text) throw HttpError.badRequest("محتوى الرسالة مطلوب")

      const [message] = await this.db
        .insert(messages)
        .values({ conversationId, senderId: userId, content: text })
        .returning()

      await this.db
        .update(conversations)
        // Bumping activity keeps this conversation first in conversation lists.
        .set({ updatedAt: new Date() })
        .where(eq(conversations.id, conversationId))

      return message
    } catch (error) {
      // Convert malformed UUID and other known DB failures into API errors.
      handleDatabaseError(error, {
        invalidTextRepresentation: "معرف المحادثة غير صالح",
      })
    }
  }

  // Deletes by message and sender IDs, so users can delete only their own messages.
  deleteOne = async (messageId: string, userId: string) => {
    const [deleted] = await this.db
      .delete(messages)
      .where(and(eq(messages.id, messageId), eq(messages.senderId, userId)))
      .returning()

    if (!deleted) throw HttpError.notFound("الرسالة غير موجودة")
    return deleted
  }
}

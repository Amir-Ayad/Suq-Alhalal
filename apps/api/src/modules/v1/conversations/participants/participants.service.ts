import { Database, participants } from "@repo/database"
import { and, eq } from "drizzle-orm"
import { handleDatabaseError } from "../../../../errors/database-errors-handler.js"
import { HttpError } from "../../../../errors/http.js"

// Manages conversation memberships and guards participant-only operations.
export class ParticipantsService {
  constructor(private readonly db: Database) {}

  // Confirms the acting user belongs to the requested conversation.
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

  // Exposes the membership rows only to another member of the conversation.
  getAll = async (conversationId: string, userId: string) => {
    await this.assertParticipant(conversationId, userId)
    return this.db
      .select()
      .from(participants)
      .where(eq(participants.conversationId, conversationId))
  }

  // Allows a current participant to add another user to the conversation.
  add = async (
    conversationId: string,
    userId: string,
    participantId: string
  ) => {
    try {
      await this.assertParticipant(conversationId, userId)
      const [participant] = await this.db
        .insert(participants)
        .values({ conversationId, userId: participantId })
        .returning()
      return participant
    } catch (error) {
      // Convert malformed UUID and other known DB failures into API errors.
      handleDatabaseError(error, {
        invalidTextRepresentation: "معرف المستخدم أو المحادثة غير صالح",
      })
    }
  }

  // Allows a current participant to remove the targeted membership.
  remove = async (
    conversationId: string,
    userId: string,
    participantId: string
  ) => {
    await this.assertParticipant(conversationId, userId)
    const [deleted] = await this.db
      .delete(participants)
      .where(
        and(
          eq(participants.conversationId, conversationId),
          eq(participants.userId, participantId)
        )
      )
      .returning()

    if (!deleted) throw HttpError.notFound("المشارك غير موجود")
    return deleted
  }
}

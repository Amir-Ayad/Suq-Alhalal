import {
  conversations,
  Database,
  Participant,
  participants,
} from "@repo/database"
import { and, desc, eq } from "drizzle-orm"
import { handleDatabaseError } from "../../../errors/database-errors-handler.js"
import { HttpError } from "../../../errors/http.js"

// Owns conversation queries and keeps membership checks out of the HTTP layer.
export class ConversationsService {
  constructor(private readonly db: Database) {}

  // Returns only conversations joined by the requester, newest activity first.
  getAll = async (userId: string) => {
    return this.db
      .select({ conversation: conversations })
      .from(conversations)
      .innerJoin(
        participants,
        and(
          eq(participants.conversationId, conversations.id),
          eq(participants.userId, userId)
        )
      )
      .orderBy(desc(conversations.updatedAt))
  }

  // Uses the participant join as both the lookup and the access check.
  getOne = async (conversationId: string, userId: string) => {
    const [conversation] = await this.db
      .select({ conversation: conversations })
      .from(conversations)
      .innerJoin(
        participants,
        and(
          eq(participants.conversationId, conversations.id),
          eq(participants.userId, userId)
        )
      )
      .where(eq(conversations.id, conversationId))

    if (!conversation) {
      throw HttpError.notFound("المحادثة غير موجودة")
    }

    return conversation.conversation
  }

  // Creates the conversation and all memberships as one atomic operation.
  create = async (userId: string, participantIds: string[] = []) => {
    try {
      // Always include the creator and avoid inserting duplicate memberships.
      const userIds = [...new Set([userId, ...participantIds])]
      const conversation = await this.db.transaction(async (tx) => {
        const [created] = await tx.insert(conversations).values({}).returning()
        if (!created) {
          throw HttpError.internal("تعذر إنشاء المحادثة")
        }
        await tx.insert(participants).values(
          userIds.map(
            (participantId) =>
              ({
                conversationId: created.id,
                userId: participantId,
              }) satisfies Partial<Participant>
          )
        )

        return created
      })
      return conversation
    } catch (error) {
      // Convert known PostgreSQL failures into stable API errors.
      handleDatabaseError(error, {
        invalidTextRepresentation: "معرف المستخدم أو المحادثة غير صالح",
      })
    }
  }

  // Membership grants deletion access; related rows are removed by DB cascades.
  deleteOne = async (conversationId: string, userId: string) => {
    await this.getOne(conversationId, userId)
    await this.db
      .delete(conversations)
      .where(eq(conversations.id, conversationId))
    return { id: conversationId }
  }
}

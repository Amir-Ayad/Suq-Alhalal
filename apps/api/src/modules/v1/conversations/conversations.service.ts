import { conversations, Database, listings, participants } from "@repo/database"
import {
  type CreateConversationInput,
  createConversationSchema,
} from "@repo/validation"
import { and, desc, eq, inArray } from "drizzle-orm"
import { handleDatabaseError } from "../../../errors/database-errors-handler.js"
import { HttpError } from "../../../errors/http.js"

// Owns conversation queries and keeps membership checks out of the HTTP layer.
export class ConversationsService {
  constructor(private readonly db: Database) {}

  // Returns only conversations joined by the requester, newest activity first.
  getAll = async (userId: string) => {
    return this.db.query.conversations.findMany({
      where: inArray(
        conversations.id,
        this.db
          .select({ id: participants.conversationId })
          .from(participants)
          .where(
            and(
              eq(participants.conversationId, conversations.id), // the "glue" — pair rows correctly
              eq(participants.userId, userId) // the actual filter — only your rows
            )
          )
      ),
      with: {
        listing: {
          columns: {
            id: true,
            title: true,
            animalType: true,
            price: true,
            state: true,
            userId: true,
          },
        },
        participants: {
          with: {
            user: {
              columns: {
                firstName: true,
                lastName: true,
                phoneNumber: true,
                state: true,
                type: true,
                id: true,
              },
            },
          },
        },
      },
      orderBy: desc(conversations.updatedAt),
    })
  }

  // Uses the participant join as both the lookup and the access check.
  getOne = async (conversationId: string, userId: string) => {
    const conversation = await this.db.query.conversations.findFirst({
      where: and(
        eq(conversations.id, conversationId),
        inArray(
          conversations.id,
          this.db
            .select({ id: participants.conversationId })
            .from(participants)
            .where(eq(participants.userId, userId))
        )
      ),
      with: {
        listing: {
          columns: {
            id: true,
            title: true,
            animalType: true,
            price: true,
            state: true,
            userId: true,
          },
        },
        participants: {
          with: {
            user: {
              columns: {
                firstName: true,
                lastName: true,
                phoneNumber: true,
                state: true,
                type: true,
                id: true,
              },
            },
          },
        },
      },
    })

    if (!conversation) {
      throw HttpError.notFound("المحادثة غير موجودة")
    }

    return conversation
  }

  // Creates the conversation and all memberships as one atomic operation.
  create = async (buyerId: string, data: CreateConversationInput) => {
    try {
      const parsed = createConversationSchema.safeParse(data)
      if (!parsed.success) {
        throw HttpError.fromZod(parsed.error, "خطأ بالمدخلات")
      }

      const conversation = await this.db.transaction(async (tx) => {
        const [listing] = await tx
          .select({ id: listings.id, sellerId: listings.userId })
          .from(listings)
          .where(eq(listings.id, parsed.data.listingId))

        if (!listing) {
          throw HttpError.notFound("الإعلان غير موجود")
        }

        if (listing.sellerId === buyerId) {
          throw HttpError.badRequest("لا يمكنك مراسلة نفسك")
        }

        const [created] = await tx
          .insert(conversations)
          .values({ listingId: listing.id, buyerId })
          .onConflictDoNothing({
            target: [conversations.listingId, conversations.buyerId],
          })
          .returning()

        if (!created) {
          const existing = await tx.query.conversations.findFirst({
            where: and(
              eq(conversations.listingId, listing.id),
              eq(conversations.buyerId, buyerId)
            ),
          })

          if (!existing) {
            throw HttpError.internal("تعذر فتح المحادثة")
          }

          return existing
        }

        await tx.insert(participants).values([
          { conversationId: created.id, userId: buyerId },
          { conversationId: created.id, userId: listing.sellerId },
        ])

        return created
      })

      return this.getOne(conversation.id, buyerId)
    } catch (error) {
      // Convert known PostgreSQL failures into stable API errors.
      handleDatabaseError(error, {
        invalidTextRepresentation: "معرف الإعلان غير صالح",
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

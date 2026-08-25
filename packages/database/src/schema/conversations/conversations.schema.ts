import { relations } from "drizzle-orm"
import { pgTable, uniqueIndex, uuid } from "drizzle-orm/pg-core"
import { listings } from "../listings.schema.js"
import { timestamps } from "../timestamps.schema.js"
import { users } from "../users.schema.js"
import { messages } from "./messages.schema.js"
import { participants } from "./participants.schema.js"

export const conversations = pgTable(
  "conversations",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    listingId: uuid("listing_id").references(() => listings.id, {
      onDelete: "set null",
    }),
    buyerId: uuid("buyer_id").references(() => users.id, {
      onDelete: "cascade",
    }),
    ...timestamps,
  },
  (table) => [
    uniqueIndex("conversations_listing_buyer_unique").on(
      table.listingId,
      table.buyerId
    ),
  ]
)

export const conversationsRelations = relations(
  conversations,
  ({ many, one }) => ({
    participants: many(participants),
    messages: many(messages),
    listing: one(listings, {
      fields: [conversations.listingId],
      references: [listings.id],
    }),
    buyer: one(users, {
      fields: [conversations.buyerId],
      references: [users.id],
    }),
  })
)

export type Conversation = typeof conversations.$inferSelect
export type NewConversation = typeof conversations.$inferInsert

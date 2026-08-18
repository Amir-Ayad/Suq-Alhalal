import { relations } from "drizzle-orm"
import { pgTable, timestamp, uuid } from "drizzle-orm/pg-core"
import { timestamps } from "../timestamps.schema.js"
import { users } from "../users.schema.js"
import { conversations } from "./conversations.schema.js"

export const participants = pgTable("participants", {
  id: uuid("id").defaultRandom().primaryKey(),
  conversationId: uuid("conversation_id")
    .notNull()
    .references(() => conversations.id, { onDelete: "cascade" }),
  userId: uuid("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  lastReadAt: timestamp("last_read_at"),
  joinedAt: timestamp("joined_at").notNull().defaultNow(),
  ...timestamps,
})

export const participantsRelations = relations(participants, ({ one }) => ({
  conversation: one(conversations, {
    fields: [participants.conversationId],
    references: [conversations.id],
  }),
  user: one(users, {
    fields: [participants.userId],
    references: [users.id],
  }),
}))

export type Participant = typeof participants.$inferSelect
export type NewParticipant = typeof participants.$inferInsert

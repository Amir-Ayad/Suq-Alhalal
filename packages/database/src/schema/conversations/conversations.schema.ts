import { relations } from "drizzle-orm"
import { pgTable, uuid } from "drizzle-orm/pg-core"
import { timestamps } from "../timestamps.schema.js"
import { messages } from "./messages.schema.js"
import { participants } from "./participants.schema.js"

export const conversations = pgTable("conversations", {
  id: uuid("id").defaultRandom().primaryKey(),
  ...timestamps,
})

export const conversationsRelations = relations(conversations, ({ many }) => ({
  participants: many(participants),
  messages: many(messages),
}))

export type Conversation = typeof conversations.$inferSelect
export type NewConversation = typeof conversations.$inferInsert

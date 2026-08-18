import { IRAQI_ANIMAL_IDS } from "@repo/constants"
import { relations } from "drizzle-orm"
import {
  boolean,
  decimal,
  pgEnum,
  pgTable,
  text,
  uuid,
  varchar,
} from "drizzle-orm/pg-core"
import { timestamps } from "./timestamps.schema.js"
import { users } from "./users.schema.js"

export const iraqiAnimalEnum = pgEnum("iraqi_animal_type", IRAQI_ANIMAL_IDS)

export const posts = pgTable("posts", {
  id: uuid("id").defaultRandom().primaryKey(),
  title: varchar("title", { length: 100 }).notNull(),
  description: text("description").notNull(),
  price: decimal("price", { precision: 11, scale: 2 }).notNull(),
  animalType: iraqiAnimalEnum("animal_type").notNull(),
  userId: uuid("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  // TODO
  attachments: boolean("attachments").default(false).notNull(),
  animalAge: varchar("animal_age", { length: 25 }).notNull(),
  state: varchar("state", { length: 50 }).notNull(),
  intendedUse: varchar("intended_use", { length: 25 }).notNull(),
  whatsappPhoneNo: varchar("whatsapp_phone_number", { length: 20 }).notNull(),
  ...timestamps,
})

export const postsRelation = relations(posts, ({ one }) => ({
  user: one(users, {
    fields: [posts.userId],
    references: [users.id],
  }),
}))

export type AnimalType = (typeof IRAQI_ANIMAL_IDS)[number]
export type Post = typeof posts.$inferSelect
export type NewPost = typeof posts.$inferInsert

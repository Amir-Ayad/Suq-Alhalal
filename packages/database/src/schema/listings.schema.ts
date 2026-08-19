import { IRAQI_ANIMAL_IDS, LIVESTOCK_PURPOSE_IDS } from "@repo/constants"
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

export const animalTypesEnum = pgEnum("animal_type", IRAQI_ANIMAL_IDS)
export const animalPurposesEnum = pgEnum("intended_use", LIVESTOCK_PURPOSE_IDS)

export const listings = pgTable("listings", {
  id: uuid("id").defaultRandom().primaryKey(),
  title: varchar("title", { length: 100 }).notNull(),
  description: text("description").notNull(),
  price: decimal("price", { precision: 11, scale: 2 }).notNull(),
  animalType: animalTypesEnum("animal_type").notNull(),
  userId: uuid("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  // TODO
  attachments: boolean("attachments").default(false).notNull(),
  animalAge: varchar("animal_age", { length: 25 }).notNull(),
  state: varchar("state", { length: 50 }).notNull(),
  intendedUse: animalPurposesEnum("intended_use").notNull(),
  whatsappPhoneNo: varchar("whatsapp_phone_number", { length: 20 }).notNull(),
  ...timestamps,
})

export const listingsRelation = relations(listings, ({ one }) => ({
  user: one(users, {
    fields: [listings.userId],
    references: [users.id],
  }),
}))

export type AnimalType = (typeof IRAQI_ANIMAL_IDS)[number]
export type Listing = typeof listings.$inferSelect
export type NewListing = typeof listings.$inferInsert

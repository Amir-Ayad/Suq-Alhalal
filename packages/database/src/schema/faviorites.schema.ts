import { relations } from "drizzle-orm"
import { pgTable, uuid } from "drizzle-orm/pg-core"
import { listings } from "./listings.schema.js"
import { timestamps } from "./timestamps.schema.js"
import { users } from "./users.schema.js"

export const favorites = pgTable("faviorites", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: uuid("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  listingId: uuid("listing_id")
    .notNull()
    .references(() => listings.id, { onDelete: "cascade" }),
  ...timestamps,
})

export const favoritesRelation = relations(favorites, ({ one }) => ({
  user: one(users, { fields: [favorites.userId], references: [users.id] }),
  listing: one(listings, { fields: [favorites.listingId], references: [listings.id] }),
}))

export type Favorite = typeof favorites.$inferSelect
export type NewFavorite = typeof favorites.$inferInsert

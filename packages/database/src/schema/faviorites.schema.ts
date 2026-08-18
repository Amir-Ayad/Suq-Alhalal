import { relations } from "drizzle-orm"
import { pgTable, uuid } from "drizzle-orm/pg-core"
import { posts } from "./posts.schema.js"
import { timestamps } from "./timestamps.schema.js"
import { users } from "./users.schema.js"

export const favorites = pgTable("faviorites", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: uuid("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  postId: uuid("post_id")
    .notNull()
    .references(() => posts.id, { onDelete: "cascade" }),
  ...timestamps,
})

export const favoritesRelation = relations(favorites, ({ one }) => ({
  user: one(users, { fields: [favorites.userId], references: [users.id] }),
  post: one(posts, { fields: [favorites.postId], references: [posts.id] }),
}))

export type Favorite = typeof favorites.$inferSelect
export type NewFavorite = typeof favorites.$inferInsert

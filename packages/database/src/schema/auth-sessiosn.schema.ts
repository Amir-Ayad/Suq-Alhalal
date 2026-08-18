import { pgTable, timestamp, uuid, varchar } from "drizzle-orm/pg-core"
import { timestamps } from "./timestamps.schema.js"
import { users } from "./users.schema.js"

export const authSessions = pgTable("auth_sessions", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: uuid("uesr_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  tokenHash: varchar("token_hash", { length: 64 }).notNull(),

  expiresAt: timestamp("expires_at", {
    withTimezone: true,
    mode: "date",
  }).notNull(),

  revokedAt: timestamp("revoked_at", {
    withTimezone: true,
    mode: "date",
  }),
  ...timestamps,
})

export type AuthSession = typeof authSessions.$inferSelect
export type NewAuthSession = typeof authSessions.$inferInsert

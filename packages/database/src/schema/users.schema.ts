import { DB_CONSTRAINTS, USER_ROLES, USER_TYPES } from "@repo/constants"
import { relations } from "drizzle-orm"
import {
  pgEnum,
  pgTable,
  uniqueIndex,
  uuid,
  varchar,
} from "drizzle-orm/pg-core"
import { messages, participants } from "./index.schema.js"
import { listings } from "./listings.schema.js"
import { timestamps } from "./timestamps.schema.js"

export const userTypeEnum = pgEnum("user_type", USER_TYPES)
export const userRoleEnum = pgEnum("user_role", USER_ROLES)

export const users = pgTable(
  "users",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    firstName: varchar("first_name", { length: 100 }).notNull(),
    lastName: varchar("last_name", { length: 100 }).notNull(),
    phoneNumber: varchar("phone_number", { length: 12 }).notNull(),
    state: varchar("state", { length: 100 }).notNull(),
    type: userTypeEnum("type").notNull(),
    role: userRoleEnum("role").default("user").notNull(),
    ...timestamps,
  },
  (table) => [
    uniqueIndex(DB_CONSTRAINTS.unique.usersPhoneNumber).on(table.phoneNumber),
  ]
)

export const usersRelation = relations(users, ({ many }) => ({
  listings: many(listings),
  participants: many(participants),
  sentMessages: many(messages),
}))

export type UserType = (typeof userTypeEnum.enumValues)[number]
export type UserRole = (typeof userRoleEnum.enumValues)[number]
export type User = typeof users.$inferSelect
export type NewUser = typeof users.$inferInsert

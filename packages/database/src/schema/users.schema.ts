import { DB_CONSTRAINTS, USER_ROLES, USER_TYPES } from "@repo/constants"
import {
  pgEnum,
  pgTable,
  uniqueIndex,
  uuid,
  varchar,
} from "drizzle-orm/pg-core"

export const userTypeEnum = pgEnum("user_type", USER_TYPES)
export const userRoleEnum = pgEnum("user_role", USER_ROLES)

export const users = pgTable(
  "users",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    firstName: varchar("first_name", { length: 100 }).notNull(),
    lastName: varchar("last_name", { length: 100 }).notNull(),
    phoneNumber: varchar("phone_number", { length: 12 }).notNull().unique(),
    state: varchar("state", { length: 100 }).notNull(),
    type: userTypeEnum("type").notNull(),
    role: userRoleEnum("role").default("user").notNull(),
  },
  (table) => [
    uniqueIndex(DB_CONSTRAINTS.unique.usersPhoneNumber).on(table.phoneNumber),
  ]
)

export type UserType = (typeof userTypeEnum.enumValues)[number]
export type UserRole = (typeof userRoleEnum.enumValues)[number]
export type User = typeof users.$inferSelect
export type NewUser = typeof users.$inferInsert

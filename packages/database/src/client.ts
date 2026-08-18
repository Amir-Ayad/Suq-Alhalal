import { drizzle } from "drizzle-orm/postgres-js"
import postgres from "postgres"
import * as schema from "./schema/index.schema.js"

export const createDatabase = (options: postgres.Options<{}> = {}) => {
  const databaseUrl = process.env.DATABASE_URL

  if (!databaseUrl) {
    throw new Error("DATABASE_URL is not defined")
  }

  const queryClient = postgres(databaseUrl, {
    max: 10,
    ...options,
  })

  const db = drizzle(queryClient, { schema })

  return {
    db,
    close: () => queryClient.end({ timeout: 5 }),
  }
}

export type Database = ReturnType<typeof createDatabase>["db"]

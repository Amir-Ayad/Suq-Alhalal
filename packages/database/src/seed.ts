import "dotenv/config"
import { users } from "./schema/index.schema.js"
import { createDatabase } from "./client.js"

const ADMIN_PHONE = "07861874762"

const { db, close } = createDatabase({ max: 1 })

try {
  await db
    .insert(users)
    .values({
      firstName: "مدير",
      lastName: "النظام",
      phoneNumber: ADMIN_PHONE,
      state: "بغداد",
      type: "both",
      role: "admin",
    })
    .onConflictDoUpdate({
      target: users.phoneNumber,
      set: { role: "admin" },
    })

  console.log(`Admin ready: ${ADMIN_PHONE}`)
} finally {
  await close()
}

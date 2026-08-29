import { Database, users } from "@repo/database"
import { GetAllUsersParams } from "@repo/types"
import { paginationQuerySchema } from "@repo/validation"
import { and, count, desc, eq, ilike, or, SQL } from "drizzle-orm"
import { HttpError } from "../../../errors/http.js"
import { paginate } from "../../../utils/response.util.js"

export class UsersService {
  constructor(private readonly db: Database) {}

  getAll = async ({ search, type, limit: itemsLimit, page }: GetAllUsersParams) => {
    const parsedPagination = paginationQuerySchema.safeParse({
      limit: itemsLimit,
      page,
    })
    if (parsedPagination.error) {
      throw HttpError.fromZod(parsedPagination.error, "Pagination error!")
    }

    const conditions: SQL[] = []
    if (type) conditions.push(eq(users.type, type))
    if (search) {
      const value = `%${search}%`
      conditions.push(
        or(
          ilike(users.firstName, value),
          ilike(users.lastName, value),
          ilike(users.phoneNumber, value)
        )!
      )
    }

    const where = and(...conditions)
    const { limit, offset } = paginate(parsedPagination.data)
    const [items, [total]] = await Promise.all([
      this.db
        .select()
        .from(users)
        .where(where)
        .orderBy(desc(users.createdAt))
        .limit(limit)
        .offset(offset),
      this.db.select({ count: count() }).from(users).where(where),
    ])

    return { users: items, total: total?.count ?? 0, page: parsedPagination.data.page, limit }
  }
}

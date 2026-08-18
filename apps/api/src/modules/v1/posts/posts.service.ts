import { Database, posts } from "@repo/database"
import { GetAllPostsParams } from "@repo/types"
import { paginationQuerySchema } from "@repo/validation"
import { and, count, desc, eq, SQL } from "drizzle-orm"
import { HttpError } from "../../../errors/http.js"
import { paginate } from "../../../utils/response.util.js"

export class PostsService {
  constructor(private readonly db: Database) {}

  getAll = async ({ filters, limit: itemsLimit, page }: GetAllPostsParams) => {
    // 1. Validate pagination query params, compute limit/offset from them
    const paginationParsed = paginationQuerySchema.safeParse({
      limit: itemsLimit,
      page,
    })
    if (paginationParsed.error) {
      throw HttpError.fromZod(paginationParsed.error, "Pagination error!")
    }
    const { limit, offset } = paginate(paginationParsed.data)

    // 2. Build filter conditions from the optional filters passed in
    const conditions: SQL[] = []
    if (filters) {
      filters?.animalType &&
        conditions.push(eq(posts.animalType, filters.animalType))
      filters?.search && conditions.push(eq(posts.description, filters.search))
    }
    const whereClause = and(...conditions)

    // 3. Query with the filter, sorted consistently, applying limit/offset,
    const [allPosts, [total]] = await Promise.all([
      this.db
        .select()
        .from(posts)
        .where(whereClause)
        .orderBy(desc(posts.createdAt))
        .limit(limit)
        .offset(offset),
      this.db.select({ count: count() }).from(posts).where(whereClause),
    ])
    return {
      posts: allPosts,
      page: paginationParsed.data.page,
      limit,
      total: total?.count,
    }
  }
  getOne = async () => {
    // 1. Query by primary key, excluding soft-deleted rows
    // 2. If nothing is found, throw/return a clear not-found result rather than undefined
    // 3. Return the row
  }

  create = async () => {
    // 1. Validate input against the Zod schema before touching the database
    // 2. Insert the validated data
    // 3. Return the full created row, including generated fields (id, createdAt)
  }

  update = async () => {
    // 1. Validate the update payload against the Zod schema
    // 2. Run the update with existence + not-deleted check built into the WHERE clause
    // 3. If no row matched, throw/return a clear not-found-or-already-deleted result
    // 4. Return the updated row
  }

  deleteOne = async () => {
    // 1. Soft delete: set deletedAt instead of removing the row
    // 2. Guard the WHERE clause so it only affects an existing, non-deleted row
    // 3. If nothing matched, throw/return a clear not-found result
    // 4. Return the deleted row
  }

  deleteAll = async () => {
    // 1. Require an explicit scoping filter — never allow an unscoped delete-everything
    // 2. Soft delete: bulk-update deletedAt for all matching, non-deleted rows
    // 3. Return a count of how many rows were affected
  }
}

import { Database } from "@repo/database"
import { GetAllPostsParams } from "@repo/types"

export class PostsService {
  constructor(private readonly db: Database) {}

  getAll = async ({ limit, page, filters }: GetAllPostsParams) => {
    return { page, limit, filters }

    // 2. Build base filter excluding soft-deleted rows
    // 3. If a cursor was provided, add a condition to fetch only rows after/before it
    // 4. Query with the filter, sorted consistently, fetching one extra row beyond the limit
    // 5. Trim the extra row off, use its presence to determine if a next page exists
    // 6. Return the page of items plus pagination metadata (nextCursor, hasMore)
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

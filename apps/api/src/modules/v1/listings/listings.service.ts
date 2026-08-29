import { Database, favorites, listings } from "@repo/database"
import { GetAllListingsParams } from "@repo/types"
import {
  CreateListingInput,
  createListingSchema,
  paginationQuerySchema,
  UpdateListingInput,
  updateListingSchema,
} from "@repo/validation"
import {
  and,
  count,
  desc,
  eq,
  getTableColumns,
  ilike,
  ne,
  sql,
  SQL,
} from "drizzle-orm"
import { handleDatabaseError } from "../../../errors/database-errors-handler.js"
import { HttpError } from "../../../errors/http.js"
import { paginate } from "../../../utils/response.util.js"

export class ListingsService {
  constructor(private readonly db: Database) {}

  getAll = async ({
    animalType,
    search,
    limit: itemsLimit,
    page,
    userId,
  }: GetAllListingsParams & { userId?: string }) => {
    // 1. Validate pagination query params, compute limit/offset from them
    const paginationParsed = paginationQuerySchema.safeParse({
      limit: itemsLimit,
      page,
    })
    if (paginationParsed.error) {
      throw HttpError.fromZod(paginationParsed.error, "Pagination error!")
    }
    const { limit, offset } = paginate(paginationParsed.data)
    const filters = { search, animalType }

    // 2. Build filter conditions from the optional filters passed in
    const conditions: SQL[] = []
    filters?.animalType &&
      conditions.push(eq(listings.animalType, filters.animalType))
    filters?.search &&
      conditions.push(ilike(listings.title, `%${filters.search}%`))

    if (userId) {
      conditions.push(ne(listings.userId, userId))
    }
    const whereClause = and(...conditions)
    const favoriteJoin = userId
      ? and(eq(favorites.listingId, listings.id), eq(favorites.userId, userId))
      : sql`false`

    // 3. Query with the filter, sorted consistently, applying limit/offset,
    const [allListings, [total]] = await Promise.all([
      this.db
        .select({
          ...getTableColumns(listings),
          isFavorite: sql<boolean>`${favorites.id} IS NOT NULL`,
        })
        .from(listings)
        .leftJoin(favorites, favoriteJoin)
        .where(whereClause)
        .orderBy(desc(listings.createdAt))
        .limit(limit)
        .offset(offset),
      this.db.select({ count: count() }).from(listings).where(whereClause),
    ])
    return {
      listings: allListings,
      page: paginationParsed.data.page,
      limit,
      total: total?.count,
    }
  }
  getMine = async ({
    limit: itemsLimit,
    page,
    userId,
  }: GetAllListingsParams & { userId: string }) => {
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
    const whereClause = and(eq(listings.userId, userId))
    const favoriteJoin = userId
      ? and(eq(favorites.listingId, listings.id), eq(favorites.userId, userId))
      : sql`false`

    // 3. Query with the filter, sorted consistently, applying limit/offset,
    const [allListings, [total]] = await Promise.all([
      this.db
        .select({
          ...getTableColumns(listings),
          isFavorite: sql<boolean>`${favorites.id} IS NOT NULL`,
        })
        .from(listings)
        .leftJoin(favorites, favoriteJoin)
        .where(whereClause)
        .orderBy(desc(listings.createdAt))
        .limit(limit)
        .offset(offset),
      this.db.select({ count: count() }).from(listings).where(whereClause),
    ])
    return {
      listings: allListings,
      page: paginationParsed.data.page,
      limit,
      total: total?.count,
    }
  }
  getOne = async (id: string) => {
    try {
      if (!id) throw HttpError.badRequest("معرف الاعلان يجب مطلوب!")
      const [listing] = await this.db
        .select()
        .from(listings)
        .where(eq(listings.id, id))
      if (!listing) throw HttpError.notFound("الاعلان غير موجود!")
      return listing
    } catch (error) {
      handleDatabaseError(error, {
        invalidTextRepresentation: "معرف الاعلان غير صالح!",
      })
    }
  }

  create = async (data: CreateListingInput, userId: string) => {
    try {
      const parsed = createListingSchema.safeParse(data)
      if (parsed.error) throw HttpError.fromZod(parsed.error, "خطأ بالمدخلات!")
      const dataToInsert = parsed.data
      const [listing] = await this.db
        .insert(listings)
        .values({ ...dataToInsert, userId })
        .returning()
      return listing
    } catch (error) {
      handleDatabaseError(error, {
        invalidTextRepresentation: "إحدى القيم المدخلة غير صالحة",
      })
    }
  }

  update = async (
    data: UpdateListingInput,
    userId: string,
    listingId: string
  ) => {
    try {
      const parsed = updateListingSchema.safeParse(data)
      if (parsed.error) throw HttpError.fromZod(parsed.error, "خطأ بالمدخلات!")

      const { ...updateFields } = parsed.data

      const [listing] = await this.db
        .update(listings)
        .set(updateFields)
        .where(and(eq(listings.id, listingId), eq(listings.userId, userId)))
        .returning()

      if (!listing) {
        throw HttpError.notFound("الاعلان غير موجود!")
      }
      return listing
    } catch (error) {
      handleDatabaseError(error, {
        invalidTextRepresentation: "إحدى القيم المدخلة غير صالحة",
      })
    }
  }

  deleteOne = async (id: string, userId: string) => {
    try {
      const [deleted] = await this.db
        .delete(listings)
        .where(and(eq(listings.id, id), eq(listings.userId, userId)))
        .returning()

      if (!deleted) {
        throw HttpError.notFound("الاعلان غير موجود!")
      }

      return deleted
    } catch (error) {
      handleDatabaseError(error, {
        invalidTextRepresentation: "إحدى القيم المدخلة غير صالحة",
      })
    }
  }

  deleteUsersAllListings = async (userId: string) => {
    try {
      const deleted = await this.db
        .delete(listings)
        .where(eq(listings.userId, userId))
        .returning({ id: listings.id })

      return { count: deleted.length }
    } catch (error) {
      handleDatabaseError(error, {
        invalidTextRepresentation: "إحدى القيم المدخلة غير صالحة",
      })
    }
  }

  deleteAll = async () => {
    try {
      const deleted = await this.db
        .delete(listings)
        .returning({ id: listings.id })
      return { count: deleted.length }
    } catch (error) {
      handleDatabaseError(error, {
        invalidTextRepresentation: "إحدى القيم المدخلة غير صالحة",
      })
    }
  }
}

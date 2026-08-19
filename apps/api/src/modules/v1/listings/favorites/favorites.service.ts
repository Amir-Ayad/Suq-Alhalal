import { Database, favorites, listings } from "@repo/database"
import { and, desc, eq } from "drizzle-orm"
import { handleDatabaseError } from "../../../../errors/database-errors-handler.js"
import { HttpError } from "../../../../errors/http.js"

export class FavoritesService {
  constructor(private readonly db: Database) {}

  getAll = async (userId: string) => {
    return this.db
      .select({ favorite: favorites, listing: listings })
      .from(favorites)
      .innerJoin(listings, eq(favorites.listingId, listings.id))
      .where(eq(favorites.userId, userId))
      .orderBy(desc(favorites.createdAt))
  }

  create = async (listingId: string, userId: string) => {
    try {
      const [listing] = await this.db
        .select({ id: listings.id })
        .from(listings)
        .where(eq(listings.id, listingId))

      if (!listing) {
        throw HttpError.notFound("الإعلان غير موجود")
      }

      const [existing] = await this.db
        .select({ id: favorites.id })
        .from(favorites)
        .where(
          and(eq(favorites.userId, userId), eq(favorites.listingId, listingId))
        )

      if (existing) {
        throw HttpError.conflict("الإعلان مضاف إلى المفضلة مسبقاً")
      }

      const [favorite] = await this.db
        .insert(favorites)
        .values({ userId, listingId })
        .returning()

      return favorite
    } catch (error) {
      handleDatabaseError(error, {
        invalidTextRepresentation: "معرف الإعلان غير صالح",
      })
    }
  }

  deleteOne = async (listingId: string, userId: string) => {
    try {
      const [deleted] = await this.db
        .delete(favorites)
        .where(
          and(eq(favorites.userId, userId), eq(favorites.listingId, listingId))
        )
        .returning()

      if (!deleted) {
        throw HttpError.notFound("الإعلان غير موجود في المفضلة")
      }

      return deleted
    } catch (error) {
      handleDatabaseError(error, {
        invalidTextRepresentation: "معرف الإعلان غير صالح",
      })
    }
  }
}

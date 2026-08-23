import type { Listing } from "../listings/api"

export interface Favorite {
  id: string
  createdAt: string
  updatedAt: string
  userId: string
  listingId: string
}

export interface FavoriteWithListing {
  favorite: Favorite
  listing: Listing
}

import type { Favorite, FavoriteWithListing } from "@repo/types"
import { mutationOptions, queryOptions } from "@tanstack/react-query"
import { ApiClient } from "../client.js"
import { API_PATHS, QUERY_STALE_TIME } from "../config.js"
import { ApiResponse } from "../contracts.js"
import { apiQueryKeys } from "../query-keys.js"
import { BaseApi } from "./base.api.js"

export class FavoritesApi extends BaseApi {
  constructor(client: ApiClient) {
    super(client, API_PATHS.favorites)
  }
  getAll = async () =>
    this.client.request<ApiResponse<FavoriteWithListing[]>>(this.path(), {
      method: "GET",
    })
  addListing = async (listingId: string) =>
    this.client.request<ApiResponse<Favorite>>(this.path(`/${listingId}`), {
      method: "POST",
    })
  delete = async (listingId: string) =>
    this.client.request<ApiResponse<Favorite>>(this.path(`/${listingId}`), {
      method: "DELETE",
    })

  getAllQueryOptions = () =>
    queryOptions({
      queryKey: apiQueryKeys.favorites.all,
      queryFn: this.getAll,
      staleTime: QUERY_STALE_TIME.favorites,
    })

  addListingMutationOptions = () =>
    mutationOptions({
      mutationFn: this.addListing,
      mutationKey: apiQueryKeys.favorites.addListing,
    })

  deleteFavoriteMutationOptions = () =>
    mutationOptions({
      mutationKey: apiQueryKeys.favorites.delete,
      mutationFn: this.delete,
    })
}

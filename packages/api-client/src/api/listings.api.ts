import type { GetAllListingsParams, Listing } from "@repo/types"
import type { CreateListingInput, PaginationInput } from "@repo/validation"
import { mutationOptions, queryOptions } from "@tanstack/react-query"
import type { ApiClient } from "../client.js"
import { API_PATHS, QUERY_STALE_TIME } from "../config.js"
import type { PaginatedApiResponse } from "../contracts.js"
import { apiQueryKeys } from "../query-keys.js"
import { BaseApi } from "./base.api.js"

export class ListingsApi extends BaseApi {
  constructor(client: ApiClient) {
    super(client, API_PATHS.listings)
  }

  getAll = (params?: GetAllListingsParams) =>
    this.client.request<PaginatedApiResponse<Listing>>(this.path(), {
      params,
    })

  getPublic = (params?: GetAllListingsParams) =>
    this.client.request<PaginatedApiResponse<Listing>>(this.path(), {
      params,
      skipAuth: true,
    })

  getMine = (params?: PaginationInput) =>
    this.client.request<PaginatedApiResponse<Listing>>(this.path("/me"), {
      params,
    })

  create = (body: CreateListingInput) =>
    this.client.requestPayload<Listing>(this.path(), {
      method: "POST",
      body,
    })

  deleteOne = (listingId: string) =>
    this.client.requestPayload<Listing>(this.path(`/${listingId}`), {
      method: "DELETE",
    })

  allQueryOptions = (params?: GetAllListingsParams) =>
    queryOptions({
      queryKey: apiQueryKeys.listings.list(params),
      queryFn: () => this.getAll(params),
      staleTime: QUERY_STALE_TIME.listings,
    })

  publicQueryOptions = (params?: GetAllListingsParams) =>
    queryOptions({
      queryKey: apiQueryKeys.listings.publicList(params),
      queryFn: () => this.getPublic(params),
      staleTime: QUERY_STALE_TIME.listings,
    })

  getMineQuery = (params?: GetAllListingsParams) =>
    queryOptions({
      queryKey: apiQueryKeys.listings.mine(params),
      queryFn: () => this.getMine(params),
      staleTime: QUERY_STALE_TIME.listings,
    })

  createMutationOptions = () =>
    mutationOptions({
      mutationKey: apiQueryKeys.listings.create(),
      mutationFn: this.create,
    })

  deleteMutationOptions = () =>
    mutationOptions({
      mutationKey: apiQueryKeys.listings.delete(),
      mutationFn: this.deleteOne,
    })
}

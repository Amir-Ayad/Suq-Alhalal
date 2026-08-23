import type { GetAllListingsParams, Listing } from "@repo/types"
import { queryOptions } from "@tanstack/react-query"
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

  allQueryOptions = (params?: GetAllListingsParams) =>
    queryOptions({
      queryKey: apiQueryKeys.listings.list(params),
      queryFn: () => this.getAll(params),
      staleTime: QUERY_STALE_TIME.listings,
    })
}

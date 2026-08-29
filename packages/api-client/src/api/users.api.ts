import type { GetAllUsersParams, User } from "@repo/types"
import { queryOptions } from "@tanstack/react-query"
import type { ApiClient } from "../client.js"
import { API_PATHS, QUERY_STALE_TIME } from "../config.js"
import type { PaginatedApiResponse } from "../contracts.js"
import { apiQueryKeys } from "../query-keys.js"
import { BaseApi } from "./base.api.js"

export class UsersApi extends BaseApi {
  constructor(client: ApiClient) {
    super(client, API_PATHS.users)
  }

  getAll = (params?: GetAllUsersParams) =>
    this.client.request<PaginatedApiResponse<User>>(this.path(), { params })

  allQueryOptions = (params?: GetAllUsersParams) =>
    queryOptions({
      queryKey: apiQueryKeys.users.list(params),
      queryFn: () => this.getAll(params),
      staleTime: QUERY_STALE_TIME.users,
    })
}

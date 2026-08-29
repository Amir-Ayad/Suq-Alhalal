import type { DashboardChartsResponse, StatsResponse } from "@repo/types"
import { queryOptions } from "@tanstack/react-query"
import { ApiClient } from "../client.js"
import { API_PATHS, QUERY_STALE_TIME } from "../config.js"
import { apiQueryKeys } from "../query-keys.js"
import { BaseApi } from "./base.api.js"

export class DashboardApi extends BaseApi {
  constructor(client: ApiClient) {
    super(client, API_PATHS.dashboard)
  }

  getStats = async () =>
    this.client.requestPayload<StatsResponse>(this.path("/stats"))

  getStatsQuery = () =>
    queryOptions({
      queryKey: apiQueryKeys.dashboard.stats,
      staleTime: QUERY_STALE_TIME.dashboard.stats,
      queryFn: this.getStats,
    })

  getCharts = async () =>
    this.client.requestPayload<DashboardChartsResponse>(this.path("/charts"))

  getChartsQuery = () =>
    queryOptions({
      queryKey: apiQueryKeys.dashboard.charts,
      staleTime: QUERY_STALE_TIME.dashboard.charts,
      queryFn: this.getCharts,
    })
}

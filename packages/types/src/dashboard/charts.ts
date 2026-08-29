export type ListingGrowthPoint = {
  date: string
  count: number
}

export type GovernorateActivity = {
  state: string
  count: number
}

export interface DashboardChartsResponse {
  listingGrowth: ListingGrowthPoint[]
  topGovernorates: GovernorateActivity[]
}

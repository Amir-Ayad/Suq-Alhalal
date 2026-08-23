export const API_PATHS = {
  auth: "/v1/auth",
  conversations: "/v1/conversations",
  listings: "/v1/listings",
  favorites: "/v1/favorites",
} as const

export const QUERY_STALE_TIME = {
  conversations: 30_000,
  conversation: 30_000,
  messages: 10_000,
  participants: 30_000,
  listings: 30_000,
  favorites: 0,
} as const

export const API_PATHS = {
  auth: "/v1/auth",
  conversations: "/v1/conversations",
  listings: "/v1/listings",
  favorites: "/v1/favorites",
  dashboard: "/v1/dashboard",
  users: "/v1/users",
} as const

const SECOND = 1_000
const MINUTE = 60 * SECOND

export const QUERY_STALE_TIME = {
  conversations: 30 * SECOND,
  conversation: MINUTE,
  messages: 10 * SECOND,
  participants: MINUTE,
  listings: MINUTE,
  users: MINUTE,
  favorites: 0,
  dashboard: {
    stats: 30 * SECOND,
    charts: 5 * MINUTE,
  },
} as const

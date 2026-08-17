const allowedRules = ["admin", "user"] as const
export type UserRole = (typeof allowedRules)[number]

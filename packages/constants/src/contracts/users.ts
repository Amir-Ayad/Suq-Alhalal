export const USER_TYPES = ["buyer", "seller", "both"] as const
export type UserType = (typeof USER_TYPES)[number]

export const USER_ROLES = ["user", "admin"] as const
export type UserRole = (typeof USER_ROLES)[number]

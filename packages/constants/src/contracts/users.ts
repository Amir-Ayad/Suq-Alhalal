export const USER_TYPES = ["buyer", "seller", "both"] as const
export type UserType = (typeof USER_TYPES)[number]

export const USER_TYPES_LABELED = {
  buyer: "مشتري",
  seller: "بائع",
  both: "مشتري وبائع",
} satisfies Record<UserType, string>

export const USER_ROLES = ["user", "admin"] as const
export type UserRole = (typeof USER_ROLES)[number]

export const USER_ROLES_LABELED = {
  user: "مستخدم",
  admin: "مسؤول",
} satisfies Record<UserRole, string>

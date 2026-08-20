import { UserRole, UserType } from "@repo/constants"

export type AuthUser = {
  id: string
  role: UserRole
}

export type RegisteredUser = AuthUser & {
  firstName: string
  lastName: string
  phoneNumber: string
  state: string
  type: UserType
}

import { UserRole, UserType } from "@repo/constants"
import type { PaginationInput } from "@repo/validation"

export type GetAllUsersParams = PaginationInput & {
  search?: string
  type?: UserType
}

export interface User {
  id: string
  firstName: string
  lastName: string
  phoneNumber: string
  state: string
  type: UserType
  role: UserRole
  createdAt: Date
  updatedAt: Date
}

export type RegisteredUser = User & {
  firstName: string
  lastName: string
  phoneNumber: string
  state: string
  type: UserType
}

export type AuthTokens = {
  accessToken: string
  refreshToken: string
}

export type MobileAuthResponse<TUser extends User = User> = AuthTokens & {
  payload: TUser
}

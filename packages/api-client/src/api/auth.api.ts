import type { AuthUser, RegisteredUser } from "@repo/types"
import type { LoginSchemaInput, SignupSchemaInput } from "@repo/validation"
import { mutationOptions } from "@tanstack/react-query"
import type { ApiClient } from "../client.js"
import { API_PATHS } from "../config.js"
import type { ApiResponse } from "../contracts.js"
import { apiQueryKeys } from "../query-keys.js"
import { BaseApi } from "./base.api.js"

export type AuthResponse<TUser extends AuthUser = AuthUser> =
  ApiResponse<TUser> & { accessToken: string }

export class AuthApi extends BaseApi {
  constructor(client: ApiClient) {
    super(client, API_PATHS.auth)
  }

  login = (body: LoginSchemaInput) =>
    this.client.request<AuthResponse<AuthUser>>(this.path("/login"), {
      method: "POST",
      body,
    })

  signup = (body: SignupSchemaInput) =>
    this.client.request<AuthResponse<RegisteredUser>>(this.path("/signup"), {
      method: "POST",
      body,
    })

  refresh = () =>
    this.client.request<AuthResponse<AuthUser>>(this.path("/refresh"), {
      method: "POST",
    })

  logout = () =>
    this.client.request<void>(this.path("/logout"), { method: "POST" })

  loginMutationOptions = () =>
    mutationOptions({
      mutationKey: apiQueryKeys.auth.login(),
      mutationFn: this.login,
    })

  signupMutationOptions = () =>
    mutationOptions({
      mutationKey: apiQueryKeys.auth.signup(),
      mutationFn: this.signup,
    })

  refreshMutationOptions = () =>
    mutationOptions({
      mutationKey: apiQueryKeys.auth.refresh(),
      mutationFn: this.refresh,
    })

  logoutMutationOptions = () =>
    mutationOptions({
      mutationKey: apiQueryKeys.auth.logout(),
      mutationFn: this.logout,
    })
}

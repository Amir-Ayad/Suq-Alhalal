import type { MobileAuthResponse, RegisteredUser, User } from "@repo/types"
import type {
  LoginSchemaInput,
  RefreshTokenInput,
  SignupSchemaInput,
} from "@repo/validation"
import { mutationOptions } from "@tanstack/react-query"
import type { ApiClient } from "../client.js"
import { API_PATHS } from "../config.js"
import type { ApiResponse } from "../contracts.js"
import { apiQueryKeys } from "../query-keys.js"
import { BaseApi } from "./base.api.js"

export type AuthResponse<TUser extends User = User> = ApiResponse<TUser> & {
  accessToken: string
}

export class AuthApi extends BaseApi {
  constructor(client: ApiClient) {
    super(client, API_PATHS.auth)
  }

  login = (body: LoginSchemaInput) =>
    this.client.request<AuthResponse<User>>(this.path("/login"), {
      method: "POST",
      body,
    })

  signup = (body: SignupSchemaInput) =>
    this.client.request<AuthResponse<RegisteredUser>>(this.path("/signup"), {
      method: "POST",
      body,
    })

  refresh = () =>
    this.client.request<AuthResponse<User>>(this.path("/refresh"), {
      method: "POST",
    })

  logout = () =>
    this.client.request<void>(this.path("/logout"), { method: "POST" })

  loginMutationOptions = () =>
    mutationOptions({
      mutationKey: apiQueryKeys.auth.login(),
      mutationFn: this.login,
      gcTime: 0,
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

  mobileLogin = (body: LoginSchemaInput) =>
    this.client.request<MobileAuthResponse<User>>(this.path("/mobile/login"), {
      method: "POST",
      body,
    })

  mobileSignup = (body: SignupSchemaInput) =>
    this.client.request<MobileAuthResponse<RegisteredUser>>(
      this.path("/mobile/signup"),
      {
        method: "POST",
        body,
      }
    )

  mobileRefresh = (body: RefreshTokenInput) =>
    this.client.request<MobileAuthResponse<User>>(
      this.path("/mobile/refresh"),
      {
        method: "POST",
        body,
      }
    )

  mobileLogout = (body: RefreshTokenInput) =>
    this.client.request<void>(this.path("/mobile/logout"), {
      method: "POST",
      body,
    })

  mobileLoginMutationOptions = () =>
    mutationOptions({
      mutationKey: apiQueryKeys.auth.mobileLogin(),
      mutationFn: this.mobileLogin,
    })

  mobileSignupMutationOptions = () =>
    mutationOptions({
      mutationKey: apiQueryKeys.auth.mobileSignup(),
      mutationFn: this.mobileSignup,
    })

  mobileRefreshMutationOptions = () =>
    mutationOptions({
      mutationKey: apiQueryKeys.auth.mobileRefresh(),
      mutationFn: this.mobileRefresh,
    })

  mobileLogoutMutationOptions = () =>
    mutationOptions({
      mutationKey: apiQueryKeys.auth.mobileLogout(),
      mutationFn: this.mobileLogout,
    })
}

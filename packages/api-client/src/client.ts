import axios, { type AxiosInstance, type AxiosRequestConfig } from "axios"
import { ApiError } from "./api-error.js"
import {
  AuthApi,
  ConversationsApi,
  DashboardApi,
  FavoritesApi,
  ListingsApi,
  UsersApi,
} from "./api/index.js"
import type { ApiErrorPayload, ApiResponse } from "./contracts.js"

export type ApiClientOptions = {
  baseURL: string
  getAccessToken?: () => string | null | Promise<string | null>
}

export type RequestOptions = Omit<AxiosRequestConfig, "url" | "data"> & {
  body?: unknown
  skipAuth?: boolean
}

export class ApiClient {
  readonly http: AxiosInstance
  readonly auth: AuthApi
  readonly conversations: ConversationsApi
  readonly listings: ListingsApi
  readonly favorites: FavoritesApi
  readonly dashboard: DashboardApi
  readonly users: UsersApi

  constructor(options: ApiClientOptions) {
    this.http = axios.create({
      baseURL: options.baseURL.replace(/\/$/, ""),
      timeout: 15_000,
      withCredentials: true,
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
    })

    this.http.interceptors.request.use(async (config) => {
      const requestConfig = config as typeof config & { skipAuth?: boolean }
      if (requestConfig.skipAuth) {
        delete requestConfig.skipAuth
        return config
      }

      const accessToken = await options.getAccessToken?.()
      if (accessToken) {
        config.headers.set("Authorization", `Bearer ${accessToken}`)
      }
      return config
    })

    this.auth = new AuthApi(this)
    this.conversations = new ConversationsApi(this)
    this.listings = new ListingsApi(this)
    this.favorites = new FavoritesApi(this)
    this.dashboard = new DashboardApi(this)
    this.users = new UsersApi(this)
  }

  request = async <TResponse>(
    path: string,
    options: RequestOptions = {}
  ): Promise<TResponse> => {
    try {
      const { body, ...config } = options
      const response = await this.http.request<TResponse>({
        ...config,
        url: path,
        data: body,
      })
      return response.data
    } catch (error) {
      if (error instanceof ApiError) throw error

      if (axios.isAxiosError<ApiErrorPayload>(error)) {
        if (error.response) {
          const payload = error.response.data
          throw new ApiError(error.response.status, {
            message: payload?.message ?? "فشل الطلب",
            code: payload?.code,
            errorFields: payload?.errorFields,
          })
        }

        throw new ApiError(0, {
          message: error.message || "فشل طلب الشبكة",
          code: "NETWORK_ERROR",
        })
      }

      throw error
    }
  }

  requestPayload = async <T>(
    path: string,
    options: RequestOptions = {}
  ): Promise<T> => {
    const response = await this.request<ApiResponse<T>>(path, options)
    return response.payload
  }
}

export const createApiClient = (options: ApiClientOptions) =>
  new ApiClient(options)

import axios, { type AxiosInstance, type AxiosRequestConfig } from "axios"
import { ApiError } from "./api-error.js"
import {
  AuthApi,
  ConversationsApi,
  FavoritesApi,
  ListingsApi,
} from "./api/index.js"
import type { ApiErrorPayload, ApiResponse } from "./contracts.js"

export type ApiClientOptions = {
  baseURL: string
  getAccessToken?: () => string | null | Promise<string | null>
}

export type RequestOptions = Omit<AxiosRequestConfig, "url" | "data"> & {
  body?: unknown
}

export class ApiClient {
  readonly http: AxiosInstance
  readonly auth: AuthApi
  readonly conversations: ConversationsApi
  readonly listings: ListingsApi
  readonly favorites: FavoritesApi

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
      const accessToken = await options.getAccessToken?.()
      if (accessToken) {
        config.headers.set("Authorization", `Bearer ${accessToken}`)
      }
      return config
    })

    this.http.interceptors.response.use(
      (response) => response,
      (error: unknown) => {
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
    )

    this.auth = new AuthApi(this)
    this.conversations = new ConversationsApi(this)
    this.listings = new ListingsApi(this)
    this.favorites = new FavoritesApi(this)
  }

  request = async <TResponse>(
    path: string,
    options: RequestOptions = {}
  ): Promise<TResponse> => {
    const { body, ...config } = options
    const response = await this.http.request<TResponse>({
      ...config,
      url: path,
      data: body,
    })
    return response.data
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

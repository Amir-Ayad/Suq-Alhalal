import { ApiError, createApiClient } from "@repo/api-client"
import type { User } from "@repo/types"
import axios, { type InternalAxiosRequestConfig } from "axios"

const baseUrl = process.env.NEXT_PUBLIC_API_URL

if (!baseUrl) throw new Error("NEXT_PUBLIC_API_URL is not configured")

let refreshPromise: Promise<User> | null = null
let accessToken: string | null = null

type RetryableRequest = InternalAxiosRequestConfig & {
  _retry?: boolean
}

type SessionExpiredListener = () => void

export const api = createApiClient({
  baseURL: baseUrl,
  getAccessToken: () => accessToken,
})

export const setAccessToken = (token: string) => (accessToken = token)
export const clearAccessToken = () => (accessToken = null)

const sessionExpiredListeners = new Set<SessionExpiredListener>()
export const onSessionExpired = (listener: SessionExpiredListener) => {
  sessionExpiredListeners.add(listener)
  return () => {
    sessionExpiredListeners.delete(listener)
  }
}

export const expireSession = () => {
  clearAccessToken()
  sessionExpiredListeners.forEach((listener) => listener())
}

export const refreshSession = () => {
  if (refreshPromise) return refreshPromise
  return (refreshPromise = api.auth
    .refresh()
    .then((response) => {
      setAccessToken(response.accessToken)
      return response.payload
    })
    .catch((error: unknown) => {
      const invalidSession =
        error instanceof ApiError &&
        (error.status === 400 || error.status === 401)
      if (invalidSession) expireSession()
      throw error
    })
    .finally(() => {
      refreshPromise = null
    }))
}

api.http.interceptors.response.use(
  (res) => res,
  async (error: unknown) => {
    if (!axios.isAxiosError(error)) throw error
    const request = error.config as RetryableRequest | undefined
    const isAuthRequest = request?.url?.includes("/auth/")

    if (
      error.response?.status !== 401 ||
      !request ||
      request?._retry ||
      isAuthRequest
    )
      throw error
    request._retry = true
    await refreshSession()
    return api.http.request(request)
  }
)

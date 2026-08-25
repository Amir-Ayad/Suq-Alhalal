import { ApiError, createApiClient } from "@repo/api-client"
import axios, { type InternalAxiosRequestConfig } from "axios"
import {
  getAccessToken,
  getRefreshToken,
  removeAuthTokens,
  saveAuthTokens,
} from "./auth-token"

const baseURL = process.env.EXPO_PUBLIC_API_URL
if (!baseURL) throw new Error("EXPO_PUBLIC_API_URL is not configured")

export const api = createApiClient({ baseURL, getAccessToken })

type RetryableRequest = InternalAxiosRequestConfig & { _retry?: boolean }
type SessionExpiredListener = () => void

const sessionExpiredListeners = new Set<SessionExpiredListener>()
let refreshPromise: Promise<void> | null = null

export const onSessionExpired = (listener: SessionExpiredListener) => {
  sessionExpiredListeners.add(listener)
  return () => {
    sessionExpiredListeners.delete(listener)
  }
}

const expireSession = async () => {
  await removeAuthTokens()
  sessionExpiredListeners.forEach((listener) => listener())
}

const refreshSession = () => {
  if (refreshPromise) return refreshPromise

  refreshPromise = (async () => {
    const refreshToken = await getRefreshToken()
    if (!refreshToken) {
      throw new ApiError(401, {
        message: "انتهت الجلسة، يرجى تسجيل الدخول مرة أخرى",
        code: "INVALID_REFRESH_TOKEN",
      })
    }

    const session = await api.auth.mobileRefresh({ refreshToken })
    await saveAuthTokens(session)
  })()
    .catch(async (error: unknown) => {
      const sessionIsInvalid =
        error instanceof ApiError &&
        (error.status === 400 || error.status === 401)

      if (sessionIsInvalid) await expireSession()
      throw error
    })
    .finally(() => {
      refreshPromise = null
    })

  return refreshPromise
}

api.http.interceptors.response.use(
  (response) => response,
  async (error: unknown) => {
    if (!axios.isAxiosError(error)) throw error

    const request = error.config as RetryableRequest | undefined
    const isAuthRequest = request?.url?.includes("/auth/")

    if (
      error.response?.status !== 401 ||
      !request ||
      request._retry ||
      isAuthRequest
    ) {
      throw error
    }

    request._retry = true
    await refreshSession()
    return api.http.request(request)
  }
)

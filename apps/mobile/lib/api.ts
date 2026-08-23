import { createApiClient } from "@repo/api-client"
import { getAccessToken } from "./auth-token"

const baseURL = process.env.EXPO_PUBLIC_API_URL
if (!baseURL) throw new Error("EXPO_PUBLIC_API_URL is not configured")

export const api = createApiClient({ baseURL, getAccessToken })

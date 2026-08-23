import type { AuthTokens } from "@repo/types"
import * as SecureStore from "expo-secure-store"

const ACCESS_TOKEN_KEY = "access_token"
const REFRESH_TOKEN_KEY = "refresh_token"

export const getAccessToken = () => SecureStore.getItemAsync(ACCESS_TOKEN_KEY)

export const getRefreshToken = () => SecureStore.getItemAsync(REFRESH_TOKEN_KEY)

export const saveAccessToken = (accessToken: string) =>
  SecureStore.setItemAsync(ACCESS_TOKEN_KEY, accessToken)

export const removeAccessToken = () =>
  SecureStore.deleteItemAsync(ACCESS_TOKEN_KEY)

export const saveAuthTokens = ({ accessToken, refreshToken }: AuthTokens) =>
  Promise.all([
    SecureStore.setItemAsync(ACCESS_TOKEN_KEY, accessToken),
    SecureStore.setItemAsync(REFRESH_TOKEN_KEY, refreshToken),
  ])

export const removeAuthTokens = () =>
  Promise.all([
    SecureStore.deleteItemAsync(ACCESS_TOKEN_KEY),
    SecureStore.deleteItemAsync(REFRESH_TOKEN_KEY),
  ])

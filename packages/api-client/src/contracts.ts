import type { PaginationMeta } from "@repo/types"

export type ApiResponse<T> = {
  payload: T
}

export type PaginatedApiResponse<T> = ApiResponse<T[]> & {
  pagination: PaginationMeta
}

export type ApiErrorPayload = {
  message: string
  code?: string
  errorFields?: Record<string, string[]>
}

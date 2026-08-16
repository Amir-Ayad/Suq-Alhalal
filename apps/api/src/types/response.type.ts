import type { PaginationMeta } from "./pagination.type.js"

export interface SuccessResponse<T> {
  success: true
  message: string
  payload: T
  pagination?: PaginationMeta
}

export type ErrorFieldValue = string[] | { [key: string]: ErrorFieldValue }
export type ErrorFields = Record<string, ErrorFieldValue>

export interface ErrorResponse {
  success: false
  message: string
  code?: string
  errorFields?: ErrorFields
  data?: Record<string, unknown>
  referenceId?: string
  retryAfter?: number
}

export type ApiResponse<T> = SuccessResponse<T> | ErrorResponse

import type { ApiErrorPayload } from "./contracts.js"

export class ApiError extends Error {
  readonly code?: string
  readonly errorFields?: Record<string, string[]>

  constructor(
    readonly status: number,
    readonly payload: ApiErrorPayload
  ) {
    super(payload.message)

    this.name = "ApiError"
    this.code = payload.code
    this.errorFields = payload.errorFields
  }
}

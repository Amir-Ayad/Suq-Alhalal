export type ApiResponse<T> = {
  payload: T
}

export type ApiErrorPayload = {
  message: string
  code?: string
  errorFields?: Record<string, string[]>
}

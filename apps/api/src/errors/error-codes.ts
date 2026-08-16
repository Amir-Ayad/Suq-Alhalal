export const ErrorCodes = {
  USER_NOT_FOUND: "USER_NOT_FOUND",
} as const

export type ErrorCode = (typeof ErrorCodes)[keyof typeof ErrorCodes]

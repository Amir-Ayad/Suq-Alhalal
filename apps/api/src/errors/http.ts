import { z, type ZodError } from "zod"
import type { ErrorFields } from "../types/index.js"
import { ErrorCode } from "./error-codes.js"

z.config(z.locales.ar())

export interface ErrorPayload {
  message: string
  code?: string
  errorFields?: ErrorFields
}

export class HttpError extends Error {
  constructor(
    public readonly statusCode: number,
    message: string,
    public readonly errorFields?: ErrorFields,
    public readonly code?: string
  ) {
    super(message)
    this.name = "HttpError"
  }

  get payload(): ErrorPayload {
    return {
      message: this.message,
      code: this.code,
      errorFields: this.errorFields,
    }
  }

  static badRequest(
    message: string,
    errorFields?: ErrorFields,
    code?: ErrorCode
  ) {
    return new HttpError(400, message, errorFields, code)
  }

  static unauthorized(message = "غير مصرح لك بالدخول", code?: ErrorCode) {
    return new HttpError(401, message, undefined, code)
  }

  static paymentRequired(message = "الدفع مطلوب", code?: ErrorCode) {
    return new HttpError(402, message, undefined, code)
  }

  static forbidden(
    message = "غير مسموح لك بتنفيذ هذا الإجراء",
    code?: ErrorCode
  ) {
    return new HttpError(403, message, undefined, code)
  }

  static notFound(message = "المورد المطلوب غير موجود", code?: ErrorCode) {
    return new HttpError(404, message, undefined, code)
  }

  static conflict(
    message = "حدث تعارض مع الحالة الحالية للمورد",
    code?: ErrorCode
  ) {
    return new HttpError(409, message, undefined, code)
  }

  static internal(message = "حدث خطأ داخلي في الخادم", code?: ErrorCode) {
    return new HttpError(500, message, undefined, code)
  }

  static fromZod(
    error: ZodError,
    message = "فشل التحقق من صحة البيانات",
    code: ErrorCode = "SCHEMA_VALIDATION_FAILED"
  ) {
    const errorFields: ErrorFields = {}

    for (const issue of error.issues) {
      const field = issue.path[0]?.toString() ?? "_form"
      const messages = errorFields[field]

      if (!Array.isArray(messages)) {
        errorFields[field] = []
      }

      ;(errorFields[field] as string[]).push(issue.message)
    }

    return HttpError.badRequest(message, errorFields, code)
  }
}

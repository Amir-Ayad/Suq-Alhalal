import type { DatabaseErrorMessages } from "@repo/types"
import { HttpError } from "./http.js"

type PostgresError = Error & {
  code: string
  constraint_name?: string
}

function getPostgresError(error: unknown): PostgresError | undefined {
  let current: unknown = error
  const visited = new Set<unknown>()

  while (current instanceof Error && !visited.has(current)) {
    visited.add(current)

    if ("code" in current && typeof current.code === "string") {
      return current as PostgresError
    }

    current = current.cause
  }

  return undefined
}

function findConstraintMessage(
  messages: Record<string, string> | undefined,
  constraintName: string | undefined
): string | undefined {
  if (!messages || !constraintName) {
    return undefined
  }

  return messages[constraintName]
}

export function handleDatabaseError(
  error: unknown,
  messages: DatabaseErrorMessages = {}
): never {
  const databaseError = getPostgresError(error)

  if (!databaseError) {
    throw error
  }

  switch (databaseError.code) {
    // Unique violation
    case "23505": {
      const message = findConstraintMessage(
        messages.unique,
        databaseError.constraint_name
      )

      throw HttpError.conflict(message ?? "البيانات موجودة مسبقاً")
    }

    // Foreign-key violation
    case "23503": {
      const message = findConstraintMessage(
        messages.foreignKey,
        databaseError.constraint_name
      )

      throw HttpError.conflict(
        message ?? "لا يمكن تنفيذ العملية بسبب بيانات مرتبطة"
      )
    }

    // Check-constraint violation
    case "23514": {
      const message = findConstraintMessage(
        messages.check,
        databaseError.constraint_name
      )

      throw HttpError.badRequest(message ?? "البيانات المدخلة غير صالحة")
    }

    // Invalid text representation (for example, a malformed UUID)
    case "22P02":
      throw HttpError.badRequest(
        messages.invalidTextRepresentation ?? "صيغة البيانات المدخلة غير صالحة"
      )

    // Serialization failure or deadlock
    case "40001":
    case "40P01":
      throw HttpError.internal("تعذر إكمال العملية، يرجى المحاولة مرة أخرى")

    // Database unavailable
    case "08001":
    case "08006":
    case "57P03":
    case "53300":
      throw HttpError.internal("الخدمة غير متاحة حالياً، يرجى المحاولة لاحقاً")

    default:
      throw error
  }
}

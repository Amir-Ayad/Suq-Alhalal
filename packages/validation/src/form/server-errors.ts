type ServerErrorSetter<TFormValues extends object> = (
  field: Extract<keyof TFormValues, string>,
  error: {
    type: "server"
    message: string
  }
) => void

export const setServerFormErrors = <TFormValues extends object>(
  error: unknown,
  setError: ServerErrorSetter<TFormValues>
) => {
  if (!error || typeof error !== "object" || !("errorFields" in error)) {
    return false
  }

  const { errorFields } = error as { errorFields?: unknown }

  if (!errorFields || typeof errorFields !== "object") {
    return false
  }

  let hasSetError = false

  for (const [field, messages] of Object.entries(errorFields)) {
    const message = Array.isArray(messages) ? messages[0] : undefined

    if (typeof message !== "string" || !message) continue

    setError(field as Extract<keyof TFormValues, string>, {
      type: "server",
      message,
    })
    hasSetError = true
  }

  return hasSetError
}

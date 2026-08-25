export const normalizeWhatsAppNumber = (phoneNumber: string) => {
  const digits = phoneNumber.replace(/\D/g, "")

  if (digits.startsWith("00")) return digits.slice(2)
  if (digits.startsWith("964")) return digits
  if (digits.startsWith("0")) return `964${digits.slice(1)}`
  if (digits.length === 10 && digits.startsWith("7")) return `964${digits}`
  return digits
}

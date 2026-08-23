import * as z from "zod"

export const RefreshTokenSchema = z.object({
  refreshToken: z.string().trim().min(1, "رمز تجديد الجلسة مطلوب"),
})
export type RefreshTokenInput = z.infer<typeof RefreshTokenSchema>

import { z } from "zod"

export const createMessageSchema = z.object({
  content: z
    .string({ error: "محتوى الرسالة مطلوب" })
    .trim()
    .min(1, "محتوى الرسالة مطلوب")
    .max(5000, "الرسالة طويلة جداً"),
})

export type CreateMessageInput = z.input<typeof createMessageSchema>
export type CreateMessageOutput = z.output<typeof createMessageSchema>

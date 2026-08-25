import { z } from "zod"

export const createConversationSchema = z.object({
  listingId: z.string().uuid("معرف الإعلان غير صالح"),
})

export type CreateConversationInput = z.input<typeof createConversationSchema>

export type CreateConversationOutput = z.output<typeof createConversationSchema>

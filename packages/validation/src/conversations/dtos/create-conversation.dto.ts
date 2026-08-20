import { z } from "zod"

const participantIdSchema = z.string().uuid("معرف المستخدم غير صالح")

export const createConversationSchema = z.object({
  participantIds: z.array(participantIdSchema).optional().default([]),
})

export type CreateConversationInput = z.input<typeof createConversationSchema>

export type CreateConversationOutput = z.output<typeof createConversationSchema>

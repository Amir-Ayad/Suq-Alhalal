import { z } from "zod"

export const addParticipantSchema = z.object({
  userId: z.string().uuid("معرف المستخدم غير صالح"),
})

export type AddParticipantInput = z.input<typeof addParticipantSchema>
export type AddParticipantOutput = z.output<typeof addParticipantSchema>

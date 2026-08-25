import { z } from "zod"
import { createMessageSchema } from "../conversations/dtos/create-message.dto.js"

export const messageSendEventSchema = z
  .object({
    type: z.literal("message.send"),
    requestId: z.string().min(1).max(128),
    payload: z.object({
      conversationId: z.string().uuid(),
      content: createMessageSchema.shape.content,
    }),
  })
  .strict()

export const clientEventSchema = messageSendEventSchema
export type ClientEvent = z.infer<typeof clientEventSchema>

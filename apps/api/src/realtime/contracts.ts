import { z } from "zod"

const uuid = z.string().uuid()

export const clientEventSchema = z
  .object({
    type: z.literal("message.send"),
    requestId: z.string().min(1).max(128),
    payload: z.object({
      conversationId: uuid,
      text: z.string().trim().min(1).max(5_000),
    }),
  })
  .strict()

export type ClientEvent = z.infer<typeof clientEventSchema>

export type MessageDto = {
  id: string
  conversationId: string
  senderId: string
  content: string
  createdAt: string
}

export type ServerEvent =
  | { type: "message.ack"; requestId: string; message: MessageDto }
  | { type: "message.created"; message: MessageDto }
  | { type: "error"; requestId?: string; code: string; message: string }

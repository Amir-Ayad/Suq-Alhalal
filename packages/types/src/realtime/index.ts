import type { ConversationMessage } from "../conversations/api"

export type RealtimeErrorCode =
  | "FORBIDDEN"
  | "SCHEMA_VALIDATION_FAILED"
  | "INVALID_MESSAGE"
  | "INTERNAL_SERVER_ERROR"

export type ServerEvent =
  | { type: "message.ack"; requestId: string; message: ConversationMessage }
  | { type: "message.created"; message: ConversationMessage }
  | {
      type: "error"
      requestId?: string
      code: RealtimeErrorCode
      message: string
    }

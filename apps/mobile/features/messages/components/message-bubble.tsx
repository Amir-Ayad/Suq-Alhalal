import type { ConversationMessage } from "@repo/types"
import { Text, View } from "react-native"

type MessageBubbleProps = {
  message: ConversationMessage
  currentUserId?: string
}

export const MessageBubble = ({
  message,
  currentUserId,
}: MessageBubbleProps) => {
  const isMine = message.senderId === currentUserId
  const time = new Date(message.createdAt).toLocaleTimeString("ar-IQ", {
    hour: "numeric",
    minute: "2-digit",
  })
  return (
    <View className={isMine ? "items-start" : "items-end"}>
      <View
        className={
          isMine
            ? "bg-primary max-w-[82%] rounded-2xl rounded-se-md px-4 py-3"
            : "border-border bg-card max-w-[82%] rounded-2xl rounded-ss-md border px-4 py-3"
        }
      >
        <Text
          className={
            isMine
              ? "text-primary-foreground text-[15px] leading-6"
              : "text-card-foreground text-[15px] leading-6"
          }
        >
          {message.content}
        </Text>

        <View className="mt-1 flex-row items-center justify-end gap-1">
          <Text
            className={
              isMine
                ? "text-primary-foreground/70 text-[10px]"
                : "text-muted-foreground text-[10px]"
            }
          >
            {time}
          </Text>
        </View>
      </View>
    </View>
  )
}

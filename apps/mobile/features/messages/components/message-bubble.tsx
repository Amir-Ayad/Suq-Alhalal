import type { Message } from "../data/conversations"
import { CheckCheckIcon } from "lucide-react-native"
import { Text, View } from "react-native"

type MessageBubbleProps = {
  message: Message
}

export const MessageBubble = ({ message }: MessageBubbleProps) => {
  return (
    <View className={message.isMine ? "items-end" : "items-start"}>
      <View
        className={
          message.isMine
            ? "max-w-[82%] rounded-2xl rounded-tr-md bg-primary px-4 py-3"
            : "max-w-[82%] rounded-2xl rounded-tl-md border border-border bg-card px-4 py-3"
        }
      >
        <Text
          className={
            message.isMine
              ? "text-[15px] leading-6 text-primary-foreground"
              : "text-[15px] leading-6 text-card-foreground"
          }
        >
          {message.body}
        </Text>

        <View className="mt-1 flex-row items-center justify-end gap-1">
          {message.isMine ? (
            <CheckCheckIcon size={13} color="#D9E5D5" strokeWidth={2} />
          ) : null}
          <Text
            className={
              message.isMine
                ? "text-[10px] text-primary-foreground/70"
                : "text-[10px] text-muted-foreground"
            }
          >
            {message.time}
          </Text>
        </View>
      </View>
    </View>
  )
}

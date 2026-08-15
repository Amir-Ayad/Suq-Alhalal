import type { Conversation } from "../data/conversations"
import { Link } from "expo-router"
import { ChevronLeftIcon } from "lucide-react-native"
import { Pressable, Text, View } from "react-native"

type ConversationItemProps = {
  conversation: Conversation
}

export const ConversationItem = ({ conversation }: ConversationItemProps) => {
  return (
    <Link
      href={{
        pathname: "/(tabs)/messages/[id]",
        params: { id: conversation.id },
      }}
      asChild
    >
      <Pressable className="rounded-2xl border border-border bg-card p-4 active:bg-secondary/35">
        <View className="flex-row items-center gap-3">
          <View className="relative h-14 w-14 items-center justify-center rounded-full bg-primary">
            <Text className="text-xl font-bold text-primary-foreground">
              {conversation.initials}
            </Text>
            {conversation.isOnline ? (
              <View className="bg-success absolute right-0 bottom-0 h-4 w-4 rounded-full border-2 border-white" />
            ) : null}
          </View>

          <View className="min-w-0 flex-1 gap-1">
            <View className="flex-row items-center justify-between gap-3">
              <Text className="flex-1 text-base font-bold text-card-foreground">
                {conversation.name}
              </Text>
              <Text className="text-[11px] text-muted-foreground">
                {conversation.time}
              </Text>
            </View>

            <Text
              className="text-xs font-medium text-primary"
              numberOfLines={1}
            >
              {conversation.listing}
            </Text>

            <View className="flex-row items-center justify-between gap-3">
              <Text
                className="flex-1 text-sm text-muted-foreground"
                numberOfLines={1}
              >
                {conversation.lastMessage}
              </Text>
              {conversation.unreadCount ? (
                <View className="min-w-6 items-center rounded-full bg-destructive px-1.5 py-0.5">
                  <Text className="text-[11px] font-bold text-white">
                    {conversation.unreadCount}
                  </Text>
                </View>
              ) : (
                <ChevronLeftIcon size={16} color="#3B5037" />
              )}
            </View>
          </View>
        </View>
      </Pressable>
    </Link>
  )
}

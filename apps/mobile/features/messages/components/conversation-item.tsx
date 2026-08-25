import type { Conversation } from "@repo/types"
import { ThemesLightColorMutedForeground } from "@repo/ui/native"
import { Link } from "expo-router"
import { ChevronLeftIcon } from "lucide-react-native"
import { Pressable, Text, View } from "react-native"

type ConversationItemProps = {
  conversation: Conversation
  currentUserId: string
}

const formatTime = (value: string) => {
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return ""

  const today = new Date()
  const isToday = date.toDateString() === today.toDateString()

  return isToday
    ? date.toLocaleTimeString("ar-IQ", { hour: "numeric", minute: "2-digit" })
    : date.toLocaleDateString("ar-IQ", { day: "numeric", month: "short" })
}

export const ConversationItem = ({
  conversation,
  currentUserId,
}: ConversationItemProps) => {
  const otherUser = conversation.participants?.find(
    ({ userId }) => userId !== currentUserId
  )?.user
  const name = otherUser
    ? `${otherUser.firstName} ${otherUser.lastName}`.trim()
    : "مستخدم"

  return (
    <Link
      href={{
        pathname: "/(tabs)/messages/[id]",
        params: { id: conversation.id },
      }}
      asChild
    >
      <Pressable className="border-border bg-card active:bg-secondary/35 rounded-2xl border p-4">
        <View className="flex-row items-center gap-3">
          <View className="bg-primary h-14 w-14 items-center justify-center rounded-full">
            <Text className="text-primary-foreground text-xl font-bold">
              {name.charAt(0)}
            </Text>
          </View>

          <View className="min-w-0 flex-1 gap-1">
            <View className="flex-row items-center justify-between gap-3">
              <Text
                className="text-card-foreground flex-1 text-base font-bold"
                numberOfLines={1}
              >
                {name}
              </Text>
              <Text className="text-muted-foreground text-[11px]">
                {formatTime(conversation.updatedAt)}
              </Text>
            </View>

            <Text
              className="text-primary text-xs font-medium"
              numberOfLines={1}
            >
              {conversation.listing?.title ?? "إعلان غير متاح"}
            </Text>

            <View className="flex-row items-center justify-between gap-3">
              <Text className="text-muted-foreground flex-1 text-sm">
                عرض المحادثة
              </Text>
              <ChevronLeftIcon
                size={16}
                color={ThemesLightColorMutedForeground}
              />
            </View>
          </View>
        </View>
      </Pressable>
    </Link>
  )
}

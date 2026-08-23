import { Link } from "expo-router"
import { ChevronRightIcon, MoreHorizontalIcon } from "lucide-react-native"
import { Pressable, Text, View } from "react-native"

type ChatHeaderProps = {
  name: string
  initials: string
  isOnline?: boolean
}

export const ChatHeader = ({ name, initials, isOnline }: ChatHeaderProps) => {
  return (
    <View className="h-16 flex-row items-center gap-3 border-b border-border bg-background px-4">
      <Link href="/(tabs)/messages" asChild>
        <Pressable
          accessibilityRole="link"
          accessibilityLabel="الرجوع إلى الرسائل"
          className="h-10 w-10 items-center justify-center rounded-full border border-border bg-card"
        >
          <ChevronRightIcon size={20} color="#2C3A26" strokeWidth={2} />
        </Pressable>
      </Link>

      <View className="h-10 w-10 items-center justify-center rounded-full bg-primary">
        <Text className="font-bold text-primary-foreground">{initials}</Text>
      </View>

      <View className="flex-1">
        <Text className="text-base font-bold text-foreground">{name}</Text>
        <Text className="text-xs text-muted-foreground">
          {isOnline ? "متصل الآن" : "عادةً يرد خلال ساعة"}
        </Text>
      </View>

      <View className="h-9 w-9 items-center justify-center rounded-full bg-secondary/60">
        <MoreHorizontalIcon size={19} color="#3B5037" />
      </View>
    </View>
  )
}

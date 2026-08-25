import { Link } from "expo-router"
import { ChevronRightIcon } from "lucide-react-native"
import { Pressable, Text, View } from "react-native"

type ChatHeaderProps = {
  name: string
  initials: string
}

export const ChatHeader = ({ name, initials }: ChatHeaderProps) => {
  return (
    <View className="border-border bg-background h-16 flex-row items-center gap-3 border-b px-4">
      <Link href="/(tabs)/messages" asChild>
        <Pressable
          accessibilityRole="link"
          accessibilityLabel="الرجوع إلى الرسائل"
          className="border-border bg-card h-10 w-10 items-center justify-center rounded-full border"
        >
          <ChevronRightIcon size={20} color="#2C3A26" strokeWidth={2} />
        </Pressable>
      </Link>

      <View className="bg-primary h-10 w-10 items-center justify-center rounded-full">
        <Text className="text-primary-foreground font-bold">{initials}</Text>
      </View>

      <View className="min-w-0 flex-1">
        <Text className="text-foreground text-base font-bold" numberOfLines={1}>
          {name}
        </Text>
      </View>
    </View>
  )
}

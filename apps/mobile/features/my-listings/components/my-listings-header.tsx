import { Link } from "expo-router"
import { ChevronRightIcon } from "lucide-react-native"
import { Pressable, Text, View } from "react-native"

export const MyListingsHeader = () => {
  return (
    <View className="h-16 flex-row items-center gap-3 px-4">
      <Link href="/(tabs)/profile" asChild>
        <Pressable
          accessibilityRole="link"
          accessibilityLabel="الرجوع إلى الحساب"
          className="h-10 w-10 items-center justify-center rounded-full border border-border bg-card active:bg-secondary/40"
        >
          <ChevronRightIcon size={19} color="#2C3A26" strokeWidth={2.2} />
        </Pressable>
      </Link>
      <View>
        <Text className="text-2xl font-bold text-foreground">إعلاناتي</Text>
        <Text className="text-xs text-muted-foreground">
          إدارة ومتابعة إعلاناتك
        </Text>
      </View>
    </View>
  )
}

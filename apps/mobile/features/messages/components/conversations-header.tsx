import { ThemesLightColorPrimaryForeground } from "@repo/ui/native"
import { MessageCircleMoreIcon } from "lucide-react-native"
import { Text, View } from "react-native"

export const ConversationsHeader = ({ count }: { count: number }) => {
  return (
    <View className="h-16 flex-row items-center gap-2.5 px-4">
      <View className="bg-primary h-10 w-10 items-center justify-center rounded-xl">
        <MessageCircleMoreIcon
          size={20}
          color={ThemesLightColorPrimaryForeground}
          strokeWidth={2.2}
        />
      </View>
      <View>
        <Text className="text-foreground text-2xl font-bold">الرسائل</Text>
        <Text className="text-muted-foreground text-xs">
          {count ? `${count} محادثة` : "لا توجد محادثات"}
        </Text>
      </View>
    </View>
  )
}

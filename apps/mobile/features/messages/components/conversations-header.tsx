import { ThemesLightColorPrimaryForeground } from "@workspace/ui/native"
import { MessageCircleMoreIcon } from "lucide-react-native"
import { Text, View } from "react-native"

export const ConversationsHeader = () => {
  return (
    <View className="h-16 flex-row items-center gap-2.5 px-4">
      <View className="h-10 w-10 items-center justify-center rounded-xl bg-primary">
        <MessageCircleMoreIcon
          size={20}
          color={ThemesLightColorPrimaryForeground}
          strokeWidth={2.2}
        />
      </View>
      <View>
        <Text className="text-2xl font-bold text-foreground">الرسائل</Text>
        <Text className="text-xs text-muted-foreground">3 محادثات نشطة</Text>
      </View>
    </View>
  )
}

import {
  ThemesLightColorMutedForeground,
  ThemesLightColorPrimary,
} from "@repo/ui/native"
import { MessageCircleOffIcon, RefreshCwIcon } from "lucide-react-native"
import { ActivityIndicator, Pressable, Text, View } from "react-native"

type ConversationsListStateProps = {
  isPending: boolean
  error: Error | null
  onRetry: () => void
}

export const ConversationsListState = ({
  isPending,
  error,
  onRetry,
}: ConversationsListStateProps) => {
  if (isPending) {
    return (
      <View className="flex-1 items-center justify-center py-16">
        <ActivityIndicator size="large" color={ThemesLightColorPrimary} />
      </View>
    )
  }

  if (error) {
    return (
      <View className="flex-1 items-center justify-center gap-3 px-8 py-16">
        <Text className="text-foreground text-center text-base font-bold">
          تعذر تحميل المحادثات
        </Text>
        <Text className="text-muted-foreground text-center text-sm">
          تحقق من اتصالك وحاول مرة أخرى
        </Text>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="إعادة تحميل المحادثات"
          onPress={onRetry}
          className="bg-primary mt-1 flex-row items-center gap-2 rounded-xl px-4 py-2.5 active:opacity-80"
        >
          <RefreshCwIcon size={16} color="#FFFFFF" />
          <Text className="text-primary-foreground font-bold">
            إعادة المحاولة
          </Text>
        </Pressable>
      </View>
    )
  }

  return (
    <View className="flex-1 items-center justify-center gap-3 px-8 py-16">
      <MessageCircleOffIcon size={42} color={ThemesLightColorMutedForeground} />
      <Text className="text-foreground text-base font-bold">
        لا توجد محادثات بعد
      </Text>
      <Text className="text-muted-foreground text-center text-sm leading-6">
        افتح أحد الإعلانات واضغط على زر المراسلة لبدء محادثة
      </Text>
    </View>
  )
}

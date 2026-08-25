import { ThemesLightColorPrimary } from "@repo/ui/native"
import { HeartIcon } from "lucide-react-native"
import { ActivityIndicator, Pressable, Text, View } from "react-native"

type FavoritesEmptyStateProps = {
  isPending: boolean
  error: Error | null
  onRetry: () => void
}

export const FavoritesEmptyState = ({
  isPending,
  error,
  onRetry,
}: FavoritesEmptyStateProps) => {
  if (isPending) {
    return (
      <View className="items-center py-12">
        <ActivityIndicator color={ThemesLightColorPrimary} />
      </View>
    )
  }

  if (error) {
    return (
      <View className="items-center gap-3 px-6 py-12">
        <Text className="text-destructive text-center">{error.message}</Text>
        <Pressable
          accessibilityRole="button"
          onPress={onRetry}
          className="bg-primary rounded-xl px-5 py-3"
        >
          <Text className="text-primary-foreground font-bold">
            إعادة المحاولة
          </Text>
        </Pressable>
      </View>
    )
  }

  return (
    <View className="items-center gap-3 px-8 py-12">
      <View className="bg-secondary h-14 w-14 items-center justify-center rounded-full">
        <HeartIcon size={24} color={ThemesLightColorPrimary} />
      </View>
      <Text className="text-foreground text-base font-bold">
        لا توجد إعلانات محفوظة
      </Text>
      <Text className="text-muted-foreground text-center text-sm leading-6">
        اضغط على القلب في أي إعلان حتى يظهر هنا
      </Text>
    </View>
  )
}

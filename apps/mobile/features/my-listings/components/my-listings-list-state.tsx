import { ThemesLightColorPrimary } from "@repo/ui/native"
import { FilePlus2Icon } from "lucide-react-native"
import { ActivityIndicator, Pressable, Text, View } from "react-native"

type MyListingsEmptyStateProps = {
  isPending: boolean
  error: Error | null
  onRetry: () => void
}

export const MyListingsEmptyState = ({
  isPending,
  error,
  onRetry,
}: MyListingsEmptyStateProps) => {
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
        <Text className="text-center text-destructive">{error.message}</Text>
        <Pressable
          accessibilityRole="button"
          onPress={onRetry}
          className="rounded-xl bg-primary px-5 py-3"
        >
          <Text className="font-bold text-primary-foreground">
            إعادة المحاولة
          </Text>
        </Pressable>
      </View>
    )
  }

  return (
    <View className="items-center gap-3 px-8 py-12">
      <View className="h-14 w-14 items-center justify-center rounded-full bg-secondary">
        <FilePlus2Icon size={24} color={ThemesLightColorPrimary} />
      </View>
      <Text className="text-base font-bold text-foreground">
        لم تنشر أي إعلان بعد
      </Text>
      <Text className="text-center text-sm leading-6 text-muted-foreground">
        إعلاناتك الجديدة ستظهر هنا بعد نشرها
      </Text>
    </View>
  )
}

type MyListingsFooterProps = {
  isFetching: boolean
  hasError: boolean
  onRetry: () => void
}

export const MyListingsFooter = ({
  isFetching,
  hasError,
  onRetry,
}: MyListingsFooterProps) => {
  if (isFetching) {
    return (
      <View className="py-5">
        <ActivityIndicator color={ThemesLightColorPrimary} />
      </View>
    )
  }

  if (hasError) {
    return (
      <Pressable
        accessibilityRole="button"
        onPress={onRetry}
        className="items-center py-5"
      >
        <Text className="font-bold text-primary">
          تعذر تحميل المزيد، حاول مجدداً
        </Text>
      </Pressable>
    )
  }

  return null
}

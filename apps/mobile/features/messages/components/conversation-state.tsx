import { ThemesLightColorPrimary } from "@repo/ui/native"
import { ActivityIndicator, Pressable, Text, View } from "react-native"

type ConversationStateProps =
  | { loading: true; onRetry?: never }
  | { loading?: false; onRetry: () => void }

export const ConversationState = ({
  loading,
  onRetry,
}: ConversationStateProps) => (
  <View className="bg-background flex-1 items-center justify-center px-6">
    {loading ? (
      <>
        <ActivityIndicator size="large" color={ThemesLightColorPrimary} />
        <Text className="text-muted-foreground mt-3 text-sm">
          جارٍ فتح المحادثة...
        </Text>
      </>
    ) : (
      <>
        <Text className="text-foreground text-lg font-bold">
          تعذر فتح المحادثة
        </Text>
        <Text className="text-muted-foreground mt-2 text-center text-sm">
          تحقق من اتصالك وحاول مرة أخرى.
        </Text>
        <Pressable
          accessibilityRole="button"
          onPress={onRetry}
          className="bg-primary mt-5 rounded-xl px-6 py-3 active:opacity-90"
        >
          <Text className="text-primary-foreground font-bold">
            إعادة المحاولة
          </Text>
        </Pressable>
      </>
    )}
  </View>
)

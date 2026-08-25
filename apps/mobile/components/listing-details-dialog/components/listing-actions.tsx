import { ThemesLightColorPrimaryForeground } from "@repo/ui/native"
import { MessageCircleMoreIcon } from "lucide-react-native"
import { ActivityIndicator, Pressable, Text, View } from "react-native"

type ListingActionsProps = {
  isMessaging: boolean
  isOwnListing: boolean
  onMessage: () => void
  onWhatsApp: () => void
}

export const ListingActions = ({
  isMessaging,
  isOwnListing,
  onMessage,
  onWhatsApp,
}: ListingActionsProps) => (
  <View className="border-border bg-background flex-row gap-3 border-t p-4">
    <Pressable
      disabled={isMessaging || isOwnListing}
      accessibilityRole="button"
      accessibilityLabel="مراسلة صاحب الإعلان"
      accessibilityState={{
        disabled: isMessaging || isOwnListing,
        busy: isMessaging,
      }}
      onPress={onMessage}
      className={
        isOwnListing
          ? "bg-muted h-12 flex-[1.5] flex-row items-center justify-center gap-2 rounded-xl opacity-60"
          : "bg-primary h-12 flex-[1.5] flex-row items-center justify-center gap-2 rounded-xl active:opacity-90"
      }
    >
      {isMessaging ? (
        <ActivityIndicator color={ThemesLightColorPrimaryForeground} />
      ) : (
        <MessageCircleMoreIcon
          size={19}
          color={ThemesLightColorPrimaryForeground}
        />
      )}
      <Text className="text-primary-foreground font-bold">
        {isOwnListing ? "هذا إعلانك" : "مراسلة البائع"}
      </Text>
    </Pressable>

    <Pressable
      accessibilityRole="link"
      accessibilityLabel="فتح واتساب"
      onPress={onWhatsApp}
      className="border-primary bg-card active:bg-secondary/30 h-12 flex-1 items-center justify-center rounded-xl border"
    >
      <Text className="text-primary font-bold">واتساب</Text>
    </Pressable>
  </View>
)

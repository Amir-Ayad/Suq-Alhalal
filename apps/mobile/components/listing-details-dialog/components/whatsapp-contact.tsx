import type { Listing } from "@repo/types"
import { ThemesLightColorPrimary } from "@repo/ui/native"
import { MessageCircleMoreIcon } from "lucide-react-native"
import { Pressable, Text, View } from "react-native"

type WhatsAppContactProps = {
  listing: Listing
  onPress: () => void
}

export const WhatsAppContact = ({ listing, onPress }: WhatsAppContactProps) => (
  <Pressable
    accessibilityRole="link"
    accessibilityLabel={`فتح واتساب على الرقم ${listing.whatsappPhoneNo}`}
    onPress={onPress}
    className="border-border bg-card active:bg-secondary/30 flex-row items-center gap-3 rounded-2xl border p-4"
  >
    <View className="bg-primary/10 h-11 w-11 items-center justify-center rounded-xl">
      <MessageCircleMoreIcon size={22} color={ThemesLightColorPrimary} />
    </View>
    <View className="flex-1 gap-0.5">
      <Text className="text-muted-foreground text-xs">رقم واتساب</Text>
      <Text className="text-foreground text-base font-bold">
        {listing.whatsappPhoneNo}
      </Text>
      <Text className="text-primary text-xs font-medium">
        اضغط لفتح المحادثة
      </Text>
    </View>
  </Pressable>
)

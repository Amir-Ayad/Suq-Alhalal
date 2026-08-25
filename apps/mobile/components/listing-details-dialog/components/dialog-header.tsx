import { ThemesLightColorForeground } from "@repo/ui/native"
import { XIcon } from "lucide-react-native"
import { Pressable, Text, View } from "react-native"

export const DialogHeader = ({ onClose }: { onClose: () => void }) => (
  <View className="border-border flex-row items-center justify-between border-b px-4 py-3">
    <View>
      <Text className="text-foreground text-lg font-bold">تفاصيل الإعلان</Text>
      <Text className="text-muted-foreground text-xs">
        كل المعلومات في مكان واحد
      </Text>
    </View>
    <Pressable
      accessibilityRole="button"
      accessibilityLabel="إغلاق تفاصيل الإعلان"
      onPress={onClose}
      className="bg-secondary/60 active:bg-secondary h-10 w-10 items-center justify-center rounded-full"
    >
      <XIcon size={21} color={ThemesLightColorForeground} />
    </Pressable>
  </View>
)

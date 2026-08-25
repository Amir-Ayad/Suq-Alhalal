import { ImageOffIcon } from "lucide-react-native"
import { Text, View } from "react-native"

export const AttachmentsField = () => (
  <View className="gap-2 opacity-60">
    <Text className="text-sm font-bold text-foreground">المرفقات</Text>
    <View className="h-14 flex-row items-center gap-3 rounded-xl border border-border bg-muted/40 px-4">
      <ImageOffIcon size={19} color="#3B5037" />
      <Text className="flex-1 text-sm text-muted-foreground">
        إضافة الصور غير متاحة حالياً
      </Text>
      <Text className="text-xs font-bold text-muted-foreground">قريباً</Text>
    </View>
  </View>
)

import { PlusIcon } from "lucide-react-native"
import { Text, View } from "react-native"

export const NewListingHeader = () => {
  return (
    <View className="flex-row items-center gap-3 px-4 pb-4 pt-3">
      <View className="h-11 w-11 items-center justify-center rounded-2xl bg-primary">
        <PlusIcon size={22} color="#FFFFFF" strokeWidth={2.4} />
      </View>

      <View className="flex-1 gap-0.5">
        <Text className="text-2xl font-bold text-foreground">
          نشر إعلان جديد
        </Text>
        <Text className="text-sm text-muted-foreground">
          أضف التفاصيل التي تساعد المشتري على اتخاذ قراره
        </Text>
      </View>
    </View>
  )
}

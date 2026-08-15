import { ArrowLeftIcon } from "lucide-react-native"
import { Text, View } from "react-native"

export const SellCta = () => {
  return (
    <View
      className="min-h-24 flex-row items-center justify-between gap-4 overflow-hidden rounded-2xl bg-destructive px-4 py-4"
      style={{
        direction: "ltr",
        shadowColor: "#B42318",
        shadowOffset: { width: 0, height: 5 },
        shadowOpacity: 0.18,
        shadowRadius: 12,
        elevation: 4,
      }}
    >
      <View className="absolute -top-10 -left-7 h-28 w-28 rounded-full bg-white/5" />
      <View className="absolute right-24 -bottom-12 h-24 w-24 rounded-full bg-white/5" />

      <View className="h-12 flex-row items-center gap-2 rounded-xl bg-white px-4">
        <ArrowLeftIcon size={17} color="#B42318" strokeWidth={2.4} />
        <Text className="font-bold text-destructive">نشر إعلان</Text>
      </View>

      <View className="flex-1 items-end gap-1" style={{ direction: "rtl" }}>
        <Text className="text-lg font-bold text-white">عندك حيوان تبيعه؟</Text>
        <Text className="text-right text-sm leading-5 text-white/80">
          انشر إعلانك وخلي الزباين توصلك
        </Text>
      </View>
    </View>
  )
}

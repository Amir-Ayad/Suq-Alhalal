import { Link } from "expo-router"
import { ArrowLeftIcon } from "lucide-react-native"
import { Text, View } from "react-native"

export const SellCta = () => {
  return (
    <View
      className="bg-destructive min-h-24 flex-row items-center justify-between gap-4 overflow-hidden rounded-2xl px-4 py-4"
      style={{
        shadowColor: "#B42318",
        shadowOffset: { width: 0, height: 5 },
        shadowOpacity: 0.18,
        shadowRadius: 12,
        elevation: 4,
      }}
    >
      <View className="flex-1 gap-1">
        <Text className="text-lg font-bold text-white">عندك حيوان تبيعه؟</Text>
        <Text className="text-sm leading-5 text-white/80">
          انشر إعلانك وخلي الزباين توصلك
        </Text>
      </View>
      <View className="absolute -start-7 -top-10 h-28 w-28 rounded-full bg-white/5" />
      <View className="absolute -bottom-12 end-24 h-24 w-24 rounded-full bg-white/5" />
      <Link href={"/new-listing"}>
        <View className="h-12 flex-row items-center gap-2 rounded-xl bg-white px-4">
          <Text className="text-destructive font-bold">نشر إعلان</Text>
          <ArrowLeftIcon size={17} color="#B42318" strokeWidth={2.4} />
        </View>
      </Link>
    </View>
  )
}

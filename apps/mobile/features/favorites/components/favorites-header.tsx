import { HeartIcon } from "lucide-react-native"
import { Text, View } from "react-native"

export const FavoritesHeader = () => {
  return (
    <View className="h-16 flex-row items-center gap-2.5 px-4">
      <View className="h-10 w-10 items-center justify-center rounded-xl bg-primary">
        <HeartIcon size={19} color="#FFFFFF" fill="#FFFFFF" strokeWidth={2} />
      </View>
      <View>
        <Text className="text-2xl font-bold text-foreground">المفضلة</Text>
        <Text className="text-xs text-muted-foreground">
          إعلانات حفظتها للرجوع إليها
        </Text>
      </View>
    </View>
  )
}

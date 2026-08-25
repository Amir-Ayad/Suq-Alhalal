import { Text, View } from "react-native"

export const FavoritesListHeader = ({ count }: { count: number }) => (
  <View className="mb-5 flex-row items-center justify-between">
    <View className="flex-1">
      <Text className="text-foreground text-lg font-bold">
        إعلاناتك المحفوظة
      </Text>
      <Text className="text-muted-foreground mt-0.5 text-xs">
        قارن بينها وتواصل مع البائع المناسب
      </Text>
    </View>
    <View className="bg-secondary min-w-9 items-center rounded-full px-3 py-1.5">
      <Text className="text-muted-foreground font-bold">{count}</Text>
    </View>
  </View>
)

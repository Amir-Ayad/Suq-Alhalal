import { Text, View } from "react-native"

export const MyListingsListHeader = ({ count }: { count: number }) => (
  <View className="mb-5 flex-row items-center justify-between">
    <View className="flex-1">
      <Text className="text-lg font-bold text-foreground">
        إعلاناتك المنشورة
      </Text>
      <Text className="mt-0.5 text-xs text-muted-foreground">
        راجع إعلاناتك وافتح تفاصيل أي إعلان
      </Text>
    </View>
    <View className="min-w-9 items-center rounded-full bg-secondary px-3 py-1.5">
      <Text className="font-bold text-muted-foreground">{count}</Text>
    </View>
  </View>
)

import { TagIcon } from "lucide-react-native"
import { Text, View } from "react-native"

type ListingContextProps = {
  title: string
}

export const ListingContext = ({ title }: ListingContextProps) => {
  return (
    <View className="mx-4 mt-3 flex-row items-center gap-3 rounded-2xl border border-border bg-secondary/40 px-4 py-3">
      <View className="h-9 w-9 items-center justify-center rounded-xl bg-primary">
        <TagIcon size={17} color="#FFFFFF" strokeWidth={2.2} />
      </View>
      <View className="flex-1 gap-0.5">
        <Text className="text-[11px] text-muted-foreground">بخصوص الإعلان</Text>
        <Text className="text-sm font-bold text-foreground" numberOfLines={1}>
          {title}
        </Text>
      </View>
    </View>
  )
}

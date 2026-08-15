import { ThemesLightColorMutedForeground } from "@workspace/ui/native"
import { SearchIcon } from "lucide-react-native"
import { Text, View } from "react-native"

export const SearchBar = () => {
  return (
    <View
      className="h-14 flex-row items-center gap-3 rounded-2xl border border-border bg-card px-4"
      style={{
        shadowColor: "#2C3A26",
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 0.05,
        shadowRadius: 10,
        elevation: 2,
      }}
    >
      <SearchIcon
        size={21}
        color={ThemesLightColorMutedForeground}
        strokeWidth={2}
      />
      <Text
        className="flex-1 text-right text-[15px] text-muted-foreground"
        numberOfLines={1}
      >
        دور عن نوع أو محافظة...
      </Text>
    </View>
  )
}

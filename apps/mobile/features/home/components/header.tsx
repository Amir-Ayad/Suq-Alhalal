import { logoIconPrimarySvg as LogoIcon } from "@workspace/ui/assets"
import { ThemesLightColorForeground } from "@workspace/ui/native"
import { BellIcon } from "lucide-react-native"
import { Text, View } from "react-native"

export const Header = () => {
  return (
    <View
      className="h-16 flex-row items-center justify-between px-4"
      style={{ direction: "ltr" }}
    >
      <View
        className="h-10 w-10 items-center justify-center rounded-full border border-border bg-card"
        style={{
          shadowColor: "#2C3A26",
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.06,
          shadowRadius: 8,
          elevation: 2,
        }}
      >
        <BellIcon
          size={19}
          color={ThemesLightColorForeground}
          strokeWidth={2}
        />
      </View>

      <View className="flex-row items-center gap-2">
        <Text className="text-xl font-bold text-foreground">سوق الحلال</Text>
        <LogoIcon width={34} height={34} />
      </View>
    </View>
  )
}

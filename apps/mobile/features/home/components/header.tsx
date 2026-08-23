import { logoIconPrimarySvg as LogoIcon } from "@repo/ui/assets"
import { ThemesLightColorForeground } from "@repo/ui/native"
import { Link } from "expo-router"
import { BellIcon } from "lucide-react-native"
import { Text, View } from "react-native"

export const Header = () => {
  return (
    <View className="h-16 flex-row items-center justify-between px-4">
      <Link href={"/"}>
        <View className="flex-row items-center gap-2">
          <LogoIcon width={44} height={44} />
          <Text className="text-foreground text-xl font-bold">سوق الحلال</Text>
        </View>
      </Link>
      <View
        className="border-border bg-card h-10 w-10 items-center justify-center rounded-full border opacity-50"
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
    </View>
  )
}

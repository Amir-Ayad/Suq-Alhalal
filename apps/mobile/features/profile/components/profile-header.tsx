import { ThemesLightColorPrimaryForeground } from "@workspace/ui/native"
import { UserRoundIcon } from "lucide-react-native"
import { Text, View } from "react-native"

export const ProfileHeader = () => {
  return (
    <View className="h-16 flex-row items-center gap-2.5 px-4">
      <View className="h-10 w-10 items-center justify-center rounded-xl bg-primary">
        <UserRoundIcon
          size={20}
          color={ThemesLightColorPrimaryForeground}
          strokeWidth={2.2}
        />
      </View>

      <Text className="text-2xl font-bold text-foreground">حسابي</Text>
    </View>
  )
}

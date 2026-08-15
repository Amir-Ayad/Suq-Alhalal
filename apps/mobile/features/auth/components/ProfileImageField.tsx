import {
  ThemesLightColorMutedForeground,
  ThemesLightColorPrimaryForeground,
} from "@workspace/ui/native"
import { CameraIcon, UserRoundIcon } from "lucide-react-native"
import { Pressable, Text, View } from "react-native"

type ProfileImageFieldProps = {
  onPress?: () => void
}

export const ProfileImageField = ({ onPress }: ProfileImageFieldProps) => {
  return (
    <Pressable
      className="items-center gap-2"
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel="إضافة صورة شخصية"
    >
      <View className="relative">
        <View className="h-24 w-24 items-center justify-center rounded-full border border-input bg-muted">
          <UserRoundIcon size={42} color={ThemesLightColorMutedForeground} />
        </View>
        <View className="absolute bottom-0 left-0 h-8 w-8 items-center justify-center rounded-full border-2 border-background bg-primary">
          <CameraIcon size={15} color={ThemesLightColorPrimaryForeground} />
        </View>
      </View>
      <Text className="text-sm font-medium text-primary">إضافة صورة شخصية</Text>
    </Pressable>
  )
}

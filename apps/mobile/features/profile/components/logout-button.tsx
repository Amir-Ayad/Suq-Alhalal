import { LogOutIcon } from "lucide-react-native"
import { ActivityIndicator, Pressable, Text } from "react-native"

type LogoutButtonProps = {
  onPress?: () => void | Promise<void>
  isLoading?: boolean
}

export const LogoutButton = ({
  onPress,
  isLoading = false,
}: LogoutButtonProps) => {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel="تسجيل الخروج"
      accessibilityState={{ busy: isLoading, disabled: isLoading }}
      onPress={onPress}
      disabled={isLoading}
      className={`h-14 flex-row items-center justify-center gap-2 rounded-2xl border border-destructive/25 bg-destructive/5 active:bg-destructive/10 ${
        isLoading ? "opacity-60" : ""
      }`}
    >
      {isLoading ? (
        <ActivityIndicator size="small" color="#B42318" />
      ) : (
        <LogOutIcon size={19} color="#B42318" strokeWidth={2.2} />
      )}
      <Text className="text-base font-bold text-destructive">
        {isLoading ? "جارٍ تسجيل الخروج..." : "تسجيل الخروج"}
      </Text>
    </Pressable>
  )
}

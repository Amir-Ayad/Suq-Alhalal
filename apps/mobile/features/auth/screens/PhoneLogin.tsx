import { ThemesLightColorPrimaryForeground } from "@workspace/ui/native"
import { Button, Input } from "@workspace/ui/native-ui"
import { useRouter } from "expo-router"
import { SendIcon } from "lucide-react-native"
import React, { useState } from "react"
import { Text, View } from "react-native"

export const PhoneLogin = () => {
  const [isPending, setIsPending] = useState(false)
  const router = useRouter()

  const handlePress = () => {
    setIsPending(true)
    setTimeout(() => {
      router.navigate("/otp")
      setIsPending(false)
    }, 500)
  }
  return (
    <View className="bg-background flex-1 px-3 pb-8 pt-14">
      <View className="gap-4">
        <Text className="text-center text-4xl font-bold">شنو رقم هاتفك؟</Text>
        <Text className="text-center text-base font-medium">
          راح نرسلك رمز تحقق عبر رسالة نصية للتأكد إنه رقمك
        </Text>
        <Input
          placeholder="07XXXXXXXXX"
          keyboardType="phone-pad"
          autoCapitalize="none"
          autoCorrect={false}
          autoComplete="tel"
          textContentType="telephoneNumber"
          returnKeyType="done"
          enterKeyHint="done"
          maxLength={15}
          secureTextEntry={false}
          multiline={false}
          numberOfLines={1}
          selectTextOnFocus
          accessibilityLabel="رقم الهاتف"
          accessibilityHint="ادخل رقم هاتفك"
        />
      </View>

      <Button
        className="mt-auto gap-2"
        onPress={handlePress}
        disabled={isPending}
        size={"lg"}
      >
        <SendIcon size={14} color={ThemesLightColorPrimaryForeground} />
        إرسال رمز تحقق
      </Button>
    </View>
  )
}

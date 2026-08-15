import { ThemesLightColorPrimaryForeground } from "@workspace/ui/native"
import { Button } from "@workspace/ui/native-ui"
import { useRouter } from "expo-router"
import { CheckIcon } from "lucide-react-native"
import { useRef, useState } from "react"
import { Text, TextInput, View } from "react-native"

const OTP_LENGTH = 4

export const OTP = () => {
  const [code, setCode] = useState("")
  const [isFocused, setIsFocused] = useState(false)
  const [isPending, setIsPending] = useState(false)
  const inputRef = useRef<TextInput>(null)
  const router = useRouter()

  const handlePress = () => {
    if (code.length !== OTP_LENGTH) return

    setIsPending(true)

    setTimeout(() => {
      router.navigate("/signup")
      setIsPending(false)
    }, 500)
  }

  const handleCodeChange = (value: string) => {
    setCode(value.replace(/\D/g, "").slice(0, OTP_LENGTH))
  }

  return (
    <View className="bg-background flex-1 px-3 pb-8 pt-14">
      <View className="gap-4">
        <Text className="text-center text-4xl font-bold">أدخل الرمز</Text>
        <Text className="text-center text-base font-medium">
          أدخل رمز التحقق المكون من 4 أرقام الذي وصلك على الرقم 07XXXXXXXXX
        </Text>

        <View
          className="relative mt-4 flex-row justify-center gap-3"
          style={{ direction: "ltr" }}
          onTouchEnd={() => inputRef.current?.focus()}
        >
          {Array.from({ length: OTP_LENGTH }, (_, index) => {
            const isActive =
              isFocused && index === Math.min(code.length, OTP_LENGTH - 1)

            return (
              <View
                key={index}
                className={`bg-background h-16 w-14 items-center justify-center rounded-xl border ${
                  isActive
                    ? "border-primary border-2"
                    : code[index]
                      ? "border-primary"
                      : "border-input"
                }`}
              >
                <Text className="text-foreground text-2xl font-bold">
                  {code[index] ?? ""}
                </Text>
              </View>
            )
          })}

          <TextInput
            ref={inputRef}
            className="absolute inset-0 z-10 opacity-0"
            value={code}
            onChangeText={handleCodeChange}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            onSubmitEditing={handlePress}
            keyboardType="number-pad"
            autoComplete="one-time-code"
            textContentType="oneTimeCode"
            returnKeyType="done"
            enterKeyHint="done"
            autoCapitalize="none"
            autoCorrect={false}
            maxLength={OTP_LENGTH}
            caretHidden
            accessibilityLabel="رمز التحقق"
            accessibilityHint="أدخل رمز التحقق المكون من 4 أرقام"
          />
        </View>
      </View>

      <Button
        className="mt-auto gap-2"
        onPress={handlePress}
        disabled={isPending || code.length !== OTP_LENGTH}
        size="lg"
      >
        <CheckIcon size={14} color={ThemesLightColorPrimaryForeground} />
        تأكيد الرمز
      </Button>
    </View>
  )
}

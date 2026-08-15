import { useOnboarding } from "@/features/onboarding"
import { Button, Input } from "@workspace/ui/native-ui"
import { type SignupAccountType } from "@workspace/validation"
import { useRouter } from "expo-router"
import { useState } from "react"
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  View,
} from "react-native"
import { AccountTypeSelector, ProfileImageField } from "../components"

export const Signup = () => {
  const [accountType, setAccountType] = useState<SignupAccountType | null>(null)
  const [isPending, setIsPending] = useState(false)
  const { complete } = useOnboarding()
  const router = useRouter()

  const handlePress = () => {
    setIsPending(true)
    setTimeout(() => {
      setIsPending(false)
      complete()
      router.push("/")
    }, 500)
  }

  return (
    <KeyboardAvoidingView
      className="bg-background flex-1"
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{ flexGrow: 1 }}
      >
        <View className="flex-1 px-4 pb-8 pt-8">
          <View className="gap-1">
            <Text className="text-foreground text-center text-3xl font-bold">
              أنشئ حسابك
            </Text>
            <Text className="text-muted-foreground text-center text-base">
              أدخل معلوماتك حتى نجهز حسابك
            </Text>
          </View>

          <View className="mt-6">
            <ProfileImageField />
          </View>

          <View className="mt-6 gap-4">
            <View className="gap-2">
              <Text className="text-foreground text-sm font-medium">
                الاسم الأول
              </Text>
              <Input
                placeholder="أدخل اسمك الأول"
                autoCapitalize="words"
                autoComplete="given-name"
                textContentType="givenName"
                returnKeyType="next"
              />
            </View>

            <View className="gap-2">
              <Text className="text-foreground text-sm font-medium">
                اسم العائلة
              </Text>
              <Input
                placeholder="أدخل اسم العائلة"
                autoCapitalize="words"
                autoComplete="family-name"
                textContentType="familyName"
                returnKeyType="next"
              />
            </View>

            <View className="gap-2">
              <Text className="text-foreground text-sm font-medium">
                المحافظة
              </Text>
              <Input
                placeholder="مثلاً: بغداد"
                autoCapitalize="words"
                returnKeyType="done"
              />
            </View>

            <AccountTypeSelector
              value={accountType}
              onChange={setAccountType}
            />
          </View>

          <Button
            className="mt-8"
            size="lg"
            onPress={handlePress}
            disabled={isPending}
          >
            إنشاء الحساب
          </Button>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  )
}

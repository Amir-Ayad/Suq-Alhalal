"use no memo"
import { ErrorText } from "@/components/ErrorText"
import { useOnboarding } from "@/features/onboarding"
import { useAuth } from "@/providers/auth-provider"
import { ThemesLightColorPrimaryForeground } from "@repo/ui/native"
import { Button, Input } from "@repo/ui/native-ui"
import { setServerFormErrors, type LoginSchemaInput } from "@repo/validation"
import { useMutation } from "@tanstack/react-query"
import { SendIcon } from "lucide-react-native"
import { Controller, useFormContext } from "react-hook-form"
import { KeyboardAvoidingView, Text, View } from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"

export const Login = () => {
  const { complete } = useOnboarding()
  const { login } = useAuth()
  const { control, handleSubmit, setError } = useFormContext<LoginSchemaInput>()

  const loginMutation = useMutation({
    mutationFn: login,
    onSuccess: async () => {
      await complete()
    },
    onError: (error) => {
      setServerFormErrors<LoginSchemaInput>(error, setError)
    },
  })

  const handleLogin = (input: LoginSchemaInput) => {
    loginMutation.mutate(input)
  }

  return (
    <SafeAreaView edges={["bottom"]} className="flex-1">
      <KeyboardAvoidingView
        className="bg-background flex-1 px-3 pb-8 pt-14"
        behavior="padding"
        keyboardVerticalOffset={54}
      >
        <View className="gap-4">
          <Text className="text-center text-4xl font-bold">شنو رقم هاتفك؟</Text>
          <Text className="text-center text-base font-medium">
            أدخل رقم هاتفك حتى تسجل الدخول إلى حسابك
          </Text>

          <Controller
            control={control}
            name="phoneNumber"
            render={({ field: { value, onChange, onBlur }, fieldState }) => (
              <View className="gap-2">
                <Input
                  value={value}
                  onChangeText={onChange}
                  onBlur={onBlur}
                  placeholder="07XXXXXXXXX"
                  keyboardType="phone-pad"
                  returnKeyType="done"
                  maxLength={11}
                  accessibilityLabel="رقم الهاتف"
                  variant={fieldState?.error?.message ? "error" : undefined}
                  autoFocus
                />

                {fieldState.error?.message ? (
                  <ErrorText className="text-lg">
                    {fieldState.error.message}
                  </ErrorText>
                ) : null}
              </View>
            )}
          />

          {loginMutation.error ? (
            <ErrorText>{loginMutation.error.message}</ErrorText>
          ) : null}
        </View>
        <Button
          className="mt-auto gap-2"
          onPress={handleSubmit(handleLogin)}
          disabled={loginMutation.isPending}
          size="lg"
        >
          <SendIcon size={14} color={ThemesLightColorPrimaryForeground} />
          تسجيل الدخول
        </Button>
      </KeyboardAvoidingView>
    </SafeAreaView>
  )
}

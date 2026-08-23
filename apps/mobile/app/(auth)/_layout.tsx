import AuthStepsProvider from "@/features/auth/providers/AuthStepsProvider"
import { zodResolver } from "@hookform/resolvers/zod"
import { LoginSchema, LoginSchemaInput } from "@repo/validation"
import { Stack } from "expo-router"
import { FormProvider, useForm } from "react-hook-form"

export const unstable_settings = {
  initialRouteName: "login",
}

export default function AuthLayout() {
  const form = useForm<LoginSchemaInput>({
    resolver: zodResolver(LoginSchema),
    defaultValues: { phoneNumber: "" },
    mode: "onSubmit",
  })

  return (
    <AuthStepsProvider>
      <FormProvider {...form}>
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="login" />

          <Stack.Protected guard={false}>
            <Stack.Screen name="otp" />
            <Stack.Screen name="signup" />
          </Stack.Protected>
        </Stack>
      </FormProvider>
    </AuthStepsProvider>
  )
}

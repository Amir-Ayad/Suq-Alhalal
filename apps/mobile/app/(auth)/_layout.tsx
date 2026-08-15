import AuthStepsProvider from "@/features/auth/providers/AuthStepsProvider"
import { zodResolver } from "@hookform/resolvers/zod"
import { LoginSchema, LoginSchemaInput } from "@workspace/validation"
import { Stack } from "expo-router"
import { FormProvider, useForm } from "react-hook-form"

export default function AuthLayout() {
  const form = useForm<LoginSchemaInput>({
    resolver: zodResolver(LoginSchema),
  })
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <AuthStepsProvider>
        <FormProvider {...form}>
          <Stack.Screen name="login" />
          <Stack.Screen name="otp" />
        </FormProvider>
      </AuthStepsProvider>
    </Stack>
  )
}

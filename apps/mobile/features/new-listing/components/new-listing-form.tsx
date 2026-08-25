import { api } from "@/lib/api"
import { useAuth } from "@/providers/auth-provider"
import { zodResolver } from "@hookform/resolvers/zod"
import { apiQueryKeys } from "@repo/api-client"
import { IRAQI_LIVESTOCK_ANIMALS, LIVESTOCK_PURPOSES } from "@repo/constants"
import {
  createListingSchema,
  setServerFormErrors,
  type CreateListingInput,
} from "@repo/validation"
import { ThemesLightColorPrimaryForeground } from "@repo/ui/native"
import { Button } from "@repo/ui/native-ui"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { useRouter } from "expo-router"
import { SendIcon } from "lucide-react-native"
import type { ReactNode } from "react"
import { Controller, useForm } from "react-hook-form"
import { Alert, Keyboard, Text, View } from "react-native"
import { AttachmentsField } from "./attachments-field"
import { FormField } from "./form-field"
import { NativeSelectField } from "./native-select-field"

const animalOptions = IRAQI_LIVESTOCK_ANIMALS.map(({ id, nameAr }) => ({
  label: nameAr,
  value: id,
}))

const purposeOptions = LIVESTOCK_PURPOSES.map(({ id, labelAr }) => ({
  label: labelAr,
  value: id,
}))

const FormSection = ({
  title,
  children,
}: {
  title: string
  children: ReactNode
}) => (
  <View className="gap-4">
    <Text className="text-lg font-bold text-foreground">{title}</Text>
    {children}
  </View>
)

export const NewListingForm = () => {
  const { user } = useAuth()
  const router = useRouter()
  const queryClient = useQueryClient()
  const {
    control,
    handleSubmit,
    reset,
    setError,
    formState: { errors },
  } = useForm<CreateListingInput>({
    resolver: zodResolver(createListingSchema),
    defaultValues: {
      title: "",
      description: "",
      price: "",
      animalType: IRAQI_LIVESTOCK_ANIMALS[0].id,
      animalAge: "",
      state: user?.state ?? "",
      intendedUse: LIVESTOCK_PURPOSES[0].id,
      whatsappPhoneNo: user?.phoneNumber ?? "",
    },
  })

  const createListing = useMutation({
    ...api.listings.createMutationOptions(),
    onSuccess: async () => {
      reset()
      await queryClient.invalidateQueries({
        queryKey: apiQueryKeys.listings.all,
      })
      router.replace("/(tabs)/my-listings")
    },
    onError: (error) => {
      const hasFieldErrors = setServerFormErrors<CreateListingInput>(
        error,
        setError
      )

      if (!hasFieldErrors) {
        Alert.alert(
          "تعذر نشر الإعلان",
          error instanceof Error ? error.message : "يرجى المحاولة مرة أخرى"
        )
      }
    },
  })

  const submit = handleSubmit((values) => {
    Keyboard.dismiss()
    createListing.mutate(values)
  })

  return (
    <View className="gap-6">
      <FormSection title="المعلومات الأساسية">
        <Controller
          control={control}
          name="animalType"
          render={({ field: { value, onChange } }) => (
            <NativeSelectField
              label="نوع الحيوان"
              value={value}
              options={animalOptions}
              onChange={onChange}
              error={errors.animalType?.message}
              required
            />
          )}
        />

        <Controller
          control={control}
          name="title"
          render={({ field: { value, onChange, onBlur } }) => (
            <FormField
              label="عنوان الإعلان"
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              error={errors.title?.message}
              placeholder="مثلاً: عجل هولندي بعمر سنة"
              maxLength={100}
              returnKeyType="next"
              required
            />
          )}
        />

        <Controller
          control={control}
          name="description"
          render={({ field: { value, onChange, onBlur } }) => (
            <FormField
              label="وصف الإعلان"
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              error={errors.description?.message}
              placeholder="اذكر الحالة الصحية والسلالة وأهم التفاصيل"
              className="h-28 items-start py-3"
              multiline
              numberOfLines={4}
              maxLength={1000}
              required
            />
          )}
        />
      </FormSection>

      <View className="h-px bg-border" />

      <FormSection title="تفاصيل البيع والتواصل">
        <Controller
          control={control}
          name="state"
          render={({ field: { value, onChange, onBlur } }) => (
            <FormField
              label="المحافظة"
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              error={errors.state?.message}
              placeholder="مثلاً: بغداد"
              maxLength={50}
              returnKeyType="next"
              required
            />
          )}
        />

        <Controller
          control={control}
          name="animalAge"
          render={({ field: { value, onChange, onBlur } }) => (
            <FormField
              label="عمر الحيوان"
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              error={errors.animalAge?.message}
              placeholder="مثلاً: سنة ونصف"
              maxLength={25}
              returnKeyType="next"
              required
            />
          )}
        />

        <Controller
          control={control}
          name="intendedUse"
          render={({ field: { value, onChange } }) => (
            <NativeSelectField
              label="الغرض من الحيوان"
              value={value}
              options={purposeOptions}
              onChange={onChange}
              error={errors.intendedUse?.message}
              required
            />
          )}
        />

        <Controller
          control={control}
          name="price"
          render={({ field: { value, onChange, onBlur } }) => (
            <FormField
              label="السعر بالدينار العراقي"
              value={value}
              onChangeText={(text) => onChange(text.replace(/[^\d.]/g, ""))}
              onBlur={onBlur}
              error={errors.price?.message}
              placeholder="مثلاً: 1500000"
              keyboardType="decimal-pad"
              returnKeyType="done"
              maxLength={12}
              required
            />
          )}
        />

        <Controller
          control={control}
          name="whatsappPhoneNo"
          render={({ field: { value, onChange, onBlur } }) => (
            <FormField
              label="رقم واتساب"
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              error={errors.whatsappPhoneNo?.message}
              placeholder="07XXXXXXXXX"
              keyboardType="phone-pad"
              autoComplete="tel"
              maxLength={13}
              returnKeyType="done"
              required
            />
          )}
        />

        <AttachmentsField />
      </FormSection>

      <Button
        size="lg"
        disabled={createListing.isPending}
        onPress={submit}
        accessibilityLabel="نشر الإعلان"
      >
        <SendIcon
          size={18}
          color={ThemesLightColorPrimaryForeground}
          strokeWidth={2.3}
        />
        {createListing.isPending ? "جارٍ النشر..." : "نشر الإعلان"}
      </Button>
    </View>
  )
}

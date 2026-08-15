import { ThemesLightColorPrimaryForeground } from "@workspace/ui/native"
import { Button } from "@workspace/ui/native-ui"
import {
  BadgeCheckIcon,
  CircleDollarSignIcon,
  InfoIcon,
  MapPinIcon,
  MessageCircleIcon,
  SendIcon,
} from "lucide-react-native"
import { type ReactNode, useState } from "react"
import { Text, View } from "react-native"
import { FormField } from "./form-field"
import { PhotoUploadField } from "./photo-upload-field"
import { SelectField, type SelectOption } from "./select-field"

const animalOptions: SelectOption[] = [
  { label: "أبقار", value: "cattle", icon: "🐄" },
  { label: "أغنام", value: "sheep", icon: "🐑" },
  { label: "جاموس", value: "buffalo", icon: "🐃" },
  { label: "إبل", value: "camels", icon: "🐪" },
  { label: "ماعز", value: "goats", icon: "🐐" },
]

const provinceOptions: SelectOption[] = [
  { label: "بغداد", value: "baghdad" },
  { label: "بابل", value: "babylon" },
  { label: "كربلاء", value: "karbala" },
  { label: "الأنبار", value: "anbar" },
  { label: "ذي قار", value: "dhi-qar" },
  { label: "نينوى", value: "nineveh" },
]

const purposeOptions: SelectOption[] = [
  { label: "حليب", value: "milk" },
  { label: "تربية", value: "breeding" },
  { label: "لحم", value: "meat" },
  { label: "تضحية", value: "sacrifice" },
]

type FormSectionProps = {
  icon: ReactNode
  title: string
  description: string
  children: ReactNode
}

const FormSection = ({
  icon,
  title,
  description,
  children,
}: FormSectionProps) => (
  <View className="gap-5 rounded-2xl border border-border bg-card p-4">
    <View className="flex-row items-center gap-3">
      <View className="h-10 w-10 items-center justify-center rounded-xl bg-secondary">
        {icon}
      </View>
      <View className="flex-1">
        <Text className="text-lg font-bold text-foreground">{title}</Text>
        <Text className="text-xs text-muted-foreground">{description}</Text>
      </View>
    </View>
    {children}
  </View>
)

export const NewPostForm = () => {
  const [animalType, setAnimalType] = useState("cattle")
  const [province, setProvince] = useState("baghdad")
  const [purpose, setPurpose] = useState("milk")

  return (
    <View className="gap-4">
      <View className="flex-row items-center gap-2 rounded-xl bg-secondary/40 px-3 py-2.5">
        <InfoIcon size={17} color="#4F6C4E" strokeWidth={2.2} />
        <Text className="flex-1 text-xs leading-5 text-muted-foreground">
          الحقول المعلّمة بنجمة مطلوبة لنشر الإعلان
        </Text>
      </View>

      <FormSection
        icon={<BadgeCheckIcon size={20} color="#4F6C4E" strokeWidth={2.2} />}
        title="معلومات الإعلان"
        description="عرّف المشتري بالحيوان بصورة واضحة"
      >
        <View className="gap-5">
          <SelectField
            label="نوع الحيوان"
            value={animalType}
            options={animalOptions}
            onChange={setAnimalType}
            required
          />
          <FormField
            label="عنوان الإعلان"
            placeholder="مثلاً: عجل هولندي بعمر سنة"
            returnKeyType="next"
            maxLength={80}
            required
          />
          <PhotoUploadField />
        </View>
      </FormSection>

      <FormSection
        icon={<CircleDollarSignIcon size={20} color="#4F6C4E" strokeWidth={2.2} />}
        title="تفاصيل البيع"
        description="أضف السعر والموقع والمواصفات الأساسية"
      >
        <View className="gap-5">
          <SelectField
            label="المحافظة"
            value={province}
            options={provinceOptions}
            onChange={setProvince}
            required
          />
          <FormField
            label="السعر"
            hint="بالدينار العراقي"
            placeholder="مثلاً: 1,500,000"
            keyboardType="number-pad"
            returnKeyType="done"
            required
          />
          <View className="flex-row gap-3">
            <View className="flex-1">
              <FormField
                label="العمر"
                placeholder="سنة ونصف"
                returnKeyType="next"
              />
            </View>
            <View className="flex-1">
              <SelectField
                label="الغرض"
                value={purpose}
                options={purposeOptions}
                onChange={setPurpose}
              />
            </View>
          </View>
        </View>
      </FormSection>

      <FormSection
        icon={<MessageCircleIcon size={20} color="#4F6C4E" strokeWidth={2.2} />}
        title="التواصل والوصف"
        description="وضح طريقة التواصل وأي معلومات إضافية"
      >
        <View className="gap-5">
          <FormField
            label="رقم واتساب"
            placeholder="07XXXXXXXXX"
            keyboardType="phone-pad"
            autoComplete="tel"
            maxLength={11}
            returnKeyType="next"
            required
          />
          <FormField
            label="وصف إضافي"
            hint="اختياري"
            placeholder="اكتب تفاصيل الحالة الصحية، السلالة، والتغذية..."
            className="h-32 py-4"
            multiline
            numberOfLines={5}
            textAlignVertical="top"
            maxLength={500}
          />
          <View className="flex-row items-start gap-2 rounded-xl bg-secondary/30 p-3">
            <MapPinIcon size={16} color="#4F6C4E" strokeWidth={2.2} />
            <Text className="flex-1 text-xs leading-5 text-muted-foreground">
              سيظهر اسم المحافظة فقط. لن نعرض موقعك الدقيق للمشترين.
            </Text>
          </View>
        </View>
      </FormSection>

      <Button
        size="lg"
        className="mt-1 h-14 rounded-xl"
        accessibilityLabel="نشر الإعلان"
      >
        <SendIcon
          size={18}
          color={ThemesLightColorPrimaryForeground}
          strokeWidth={2.3}
        />
        نشر الإعلان
      </Button>

      <Text className="px-4 text-center text-xs leading-5 text-muted-foreground">
        بالنشر، أنت تؤكد أن المعلومات والصور صحيحة وتخصك.
      </Text>
    </View>
  )
}

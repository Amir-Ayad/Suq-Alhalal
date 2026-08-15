import { ThemesLightColorPrimaryForeground } from "@workspace/ui/native"
import { Button } from "@workspace/ui/native-ui"
import { useRouter } from "expo-router"
import {
  BadgeCheckIcon,
  EyeIcon,
  IdCardIcon,
  LockKeyholeIcon,
  PhoneIcon,
  ShieldCheckIcon,
  SparklesIcon,
} from "lucide-react-native"
import { ScrollView, Text, View } from "react-native"
import { RequirementItem, VerificationHeader } from "../components"

const benefits = [
  {
    icon: ShieldCheckIcon,
    title: "ثقة أكبر",
    description: "شارة التوثيق تطمئن المشترين عند التواصل معك",
  },
  {
    icon: EyeIcon,
    title: "ظهور أوضح",
    description: "تظهر حالة الحساب الموثق على إعلاناتك وملفك",
  },
  {
    icon: SparklesIcon,
    title: "حساب موثوق",
    description: "تميّز حسابك كبائع جاد داخل سوق الحلال",
  },
]

export const VerificationIntroScreen = () => {
  const router = useRouter()

  return (
    <View className="flex-1 bg-background">
      <VerificationHeader
        title="توثيق الحساب"
        subtitle="خطوة بسيطة تعزز ثقة المشترين"
      />

      <ScrollView
        className="flex-1"
        contentContainerStyle={{ paddingBottom: 112 }}
        showsVerticalScrollIndicator={false}
      >
        <View className="gap-5 px-4 pb-5">
          <View className="items-center gap-3 rounded-3xl border border-border bg-secondary/30 px-5 py-7">
            <View className="h-16 w-16 items-center justify-center rounded-full bg-primary">
              <BadgeCheckIcon
                size={31}
                color="#FFFFFF"
                strokeWidth={2.1}
              />
            </View>
            <View className="items-center gap-1.5">
              <Text className="text-xl font-bold text-foreground">
                خلّي حسابك موثوقاً
              </Text>
              <Text className="text-center text-sm leading-6 text-muted-foreground">
                الحساب الموثق يساعد المشترين على معرفة البائع الجاد ويمنح
                إعلاناتك حضوراً أقوى.
              </Text>
            </View>
          </View>

          <View className="gap-3">
            <Text className="px-1 text-sm font-bold text-foreground">
              لماذا أوثّق حسابي؟
            </Text>
            <View className="gap-2.5">
              {benefits.map(({ icon: Icon, title, description }) => (
                <View
                  key={title}
                  className="flex-row items-center gap-3 rounded-xl bg-secondary/25 p-3"
                >
                  <View className="h-9 w-9 items-center justify-center rounded-lg bg-background">
                    <Icon size={17} color="#4F6C4E" strokeWidth={2.1} />
                  </View>
                  <View className="flex-1">
                    <Text className="text-sm font-bold text-foreground">
                      {title}
                    </Text>
                    <Text className="text-xs leading-5 text-muted-foreground">
                      {description}
                    </Text>
                  </View>
                </View>
              ))}
            </View>
          </View>

          <View className="gap-3">
            <Text className="px-1 text-sm font-bold text-foreground">
              المطلوب للتقديم
            </Text>
            <RequirementItem
              icon={IdCardIcon}
              title="هوية أو بطاقة سكن"
              description="صورة واضحة لإحدى الوثائق للتأكد من هويتك"
            />
            <RequirementItem
              icon={PhoneIcon}
              title="تأكيد رقم الهاتف"
              description="نستخدم نفس الرقم المسجل في حسابك"
            />
          </View>

          <View className="flex-row items-start gap-2.5 rounded-xl border border-border bg-card p-3.5">
            <LockKeyholeIcon size={17} color="#4F6C4E" strokeWidth={2.1} />
            <Text className="flex-1 text-xs leading-5 text-muted-foreground">
              معلوماتك ووثائقك تبقى خاصة، وتُستخدم لمراجعة طلب التوثيق فقط.
            </Text>
          </View>

          <Button
            size="lg"
            className="h-14 rounded-xl"
            onPress={() => router.push("/(tabs)/verification/pending")}
          >
            <BadgeCheckIcon
              size={19}
              color={ThemesLightColorPrimaryForeground}
              strokeWidth={2.2}
            />
            تقديم طلب التوثيق
          </Button>
        </View>
      </ScrollView>
    </View>
  )
}

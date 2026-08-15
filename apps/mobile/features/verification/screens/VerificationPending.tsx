import { Button } from "@workspace/ui/native-ui"
import { Link } from "expo-router"
import {
  BellIcon,
  CheckCircle2Icon,
  Clock3Icon,
  FileCheck2Icon,
  HourglassIcon,
  UserRoundCheckIcon,
} from "lucide-react-native"
import { ScrollView, Text, View } from "react-native"
import { VerificationHeader, VerificationStep } from "../components"

export const VerificationPendingScreen = () => {
  return (
    <View className="flex-1 bg-background">
      <VerificationHeader
        title="حالة طلب التوثيق"
        subtitle="يمكنك متابعة حالة الطلب من هنا"
        backHref="/(tabs)/verification"
      />

      <ScrollView
        className="flex-1"
        contentContainerStyle={{ flexGrow: 1, paddingBottom: 112 }}
        showsVerticalScrollIndicator={false}
      >
        <View className="flex-1 gap-5 px-4 pb-5">
          <View className="items-center gap-3 rounded-3xl border border-border bg-secondary/30 px-5 py-8">
            <View className="h-16 w-16 items-center justify-center rounded-full bg-secondary">
              <HourglassIcon size={30} color="#4F6C4E" strokeWidth={2} />
            </View>
            <View className="items-center gap-1.5">
              <View className="flex-row items-center gap-2">
                <Text className="text-xl font-bold text-foreground">
                  طلبك قيد المراجعة
                </Text>
                <View className="rounded-full bg-primary px-2.5 py-1">
                  <Text className="text-[10px] font-bold text-white">جديد</Text>
                </View>
              </View>
              <Text className="text-center text-sm leading-6 text-muted-foreground">
                استلمنا طلبك بنجاح، وفريقنا يراجع المعلومات المرسلة الآن.
              </Text>
            </View>
          </View>

          <View className="rounded-2xl border border-border bg-card p-4">
            <Text className="mb-5 text-base font-bold text-foreground">
              مراحل الطلب
            </Text>
            <VerificationStep
              icon={FileCheck2Icon}
              title="تم استلام الطلب"
              description="وصلت معلوماتك إلى فريق المراجعة"
              status="complete"
            />
            <VerificationStep
              icon={UserRoundCheckIcon}
              title="مراجعة البيانات"
              description="نتحقق من تطابق المعلومات والوثائق"
              status="current"
            />
            <VerificationStep
              icon={BellIcon}
              title="إشعارك بالنتيجة"
              description="سنرسل لك إشعاراً فور انتهاء المراجعة"
              status="upcoming"
              isLast
            />
          </View>

          <View className="flex-row items-center gap-3 rounded-2xl bg-secondary/30 p-4">
            <View className="h-10 w-10 items-center justify-center rounded-xl bg-background">
              <Clock3Icon size={19} color="#4F6C4E" strokeWidth={2.1} />
            </View>
            <View className="flex-1">
              <Text className="text-sm font-bold text-foreground">
                الوقت المتوقع: 24–48 ساعة
              </Text>
              <Text className="mt-0.5 text-xs leading-5 text-muted-foreground">
                ما تحتاج تسوي أي شيء حالياً، وراح نبلغك بالنتيجة.
              </Text>
            </View>
          </View>

          <View className="mt-auto gap-3 pt-3">
            <Button
              size="lg"
              className="h-14 rounded-xl"
              disabled
              accessibilityLabel="تم إرسال طلب التوثيق"
            >
              <CheckCircle2Icon size={19} color="#FFFFFF" strokeWidth={2.2} />
              تم إرسال طلب التوثيق
            </Button>

            <Link href="/(tabs)/profile" asChild>
              <Button variant="outline" size="lg" className="h-12 rounded-xl">
                العودة إلى حسابي
              </Button>
            </Link>
          </View>
        </View>
      </ScrollView>
    </View>
  )
}

import { useOnboarding } from "@/features/onboarding"
import { useRouter } from "expo-router"
import {
  BadgeCheckIcon,
  CircleHelpIcon,
  HeartIcon,
  ListChecksIcon,
  MessageCircleMoreIcon,
  SettingsIcon,
} from "lucide-react-native"
import { useState } from "react"
import { ScrollView, Text, View } from "react-native"
import {
  LogoutButton,
  ProfileHeader,
  ProfileIdentity,
  ProfileMenuItem,
} from "../components"

type ProfileScreenProps = {
  onLogout?: () => void
}

export const ProfileScreen = ({ onLogout }: ProfileScreenProps) => {
  const { reset } = useOnboarding()
  const router = useRouter()
  const [isLoggingOut, setIsLoggingOut] = useState(false)

  const handleLogout = async () => {
    if (isLoggingOut) return

    setIsLoggingOut(true)

    try {
      await reset()
      await onLogout?.()
      router.replace("/(onboarding)/onboarding")
    } finally {
      setIsLoggingOut(false)
    }
  }

  return (
    <View className="flex-1 bg-background">
      <ProfileHeader />

      <ScrollView
        className="flex-1"
        contentContainerStyle={{ paddingBottom: 112 }}
        showsVerticalScrollIndicator={false}
      >
        <ProfileIdentity />

        <View className="mt-7 gap-3 px-4">
          <Text className="px-1 text-sm font-bold text-muted-foreground">
            نشاطي
          </Text>
          <View
            className="overflow-hidden rounded-2xl border border-border bg-card"
            style={{
              shadowColor: "#2C3A26",
              shadowOffset: { width: 0, height: 3 },
              shadowOpacity: 0.04,
              shadowRadius: 10,
              elevation: 2,
            }}
          >
            <ProfileMenuItem
              icon={ListChecksIcon}
              label="إعلاناتي"
              description="إدارة الإعلانات المنشورة"
              href="/(tabs)/my-listings"
            />
            <ProfileMenuItem
              icon={HeartIcon}
              label="المفضلة"
              description="الإعلانات المحفوظة"
              href="/(tabs)/faviorites"
            />
            <ProfileMenuItem
              icon={MessageCircleMoreIcon}
              label="الرسائل"
              description="محادثات البيع والشراء"
              href="/(tabs)/messages"
              isLast
              badge={
                <View className="min-w-7 items-center rounded-full bg-destructive px-2 py-1">
                  <Text className="text-xs font-bold text-white">2</Text>
                </View>
              }
            />
          </View>
        </View>

        <View className="mt-6 gap-3 px-4">
          <Text className="px-1 text-sm font-bold text-muted-foreground">
            الحساب والدعم
          </Text>
          <View className="overflow-hidden rounded-2xl border border-border bg-card">
            <ProfileMenuItem
              icon={BadgeCheckIcon}
              label="توثيق الحساب"
              description="عزّز ثقة المشترين بحساب موثق"
              href="/(tabs)/verification"
              badge={
                <View className="rounded-full bg-secondary px-2.5 py-1">
                  <Text className="text-[11px] font-bold text-muted-foreground">
                    غير موثق
                  </Text>
                </View>
              }
            />
            <ProfileMenuItem icon={SettingsIcon} label="الإعدادات" />
            <ProfileMenuItem
              icon={CircleHelpIcon}
              label="المساعدة والدعم"
              isLast
            />
          </View>
        </View>

        <View className="mt-6 px-4">
          <LogoutButton onPress={handleLogout} isLoading={isLoggingOut} />
          <Text className="mt-4 text-center text-xs text-muted-foreground">
            سوق الحلال · الإصدار 1.0.0
          </Text>
        </View>
      </ScrollView>
    </View>
  )
}

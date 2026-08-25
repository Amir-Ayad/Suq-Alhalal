import { useOnboarding } from "@/features/onboarding"
import { useAuth } from "@/providers/auth-provider"
import {
  HeartIcon,
  ListChecksIcon,
  MessageCircleMoreIcon,
} from "lucide-react-native"
import { useState } from "react"
import { ScrollView, Text, View } from "react-native"
import {
  LogoutButton,
  ProfileHeader,
  ProfileIdentity,
  ProfileMenuItem,
} from "../components"

export const ProfileScreen = () => {
  const { logout, user } = useAuth()
  const { reset } = useOnboarding()
  const [isLoggingOut, setIsLoggingOut] = useState(false)

  const handleLogout = async () => {
    if (isLoggingOut) return

    setIsLoggingOut(true)

    try {
      await logout()
      await reset()
    } finally {
      setIsLoggingOut(false)
    }
  }

  return (
    <View className="bg-background flex-1">
      <ProfileHeader />
      <ScrollView
        className="flex-1"
        contentContainerStyle={{ paddingBottom: 40 }}
        showsVerticalScrollIndicator={false}
      >
        <ProfileIdentity user={user} />

        <View className="mt-7 gap-3 px-4">
          <Text className="text-muted-foreground px-1 text-sm font-bold">
            نشاطي
          </Text>
          <View
            className="border-border bg-card overflow-hidden rounded-2xl border"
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
              href="/(tabs)/favorites"
            />
            <ProfileMenuItem
              icon={MessageCircleMoreIcon}
              label="الرسائل"
              description="محادثات البيع والشراء"
              href="/(tabs)/messages"
              isLast
              badge={
                <View className="bg-destructive min-w-7 items-center rounded-full px-2 py-1">
                  <Text className="text-xs font-bold text-white">2</Text>
                </View>
              }
            />
          </View>
        </View>

        {/* <View className="mt-6 gap-3 px-4">
          <Text className="text-muted-foreground px-1 text-sm font-bold">
            الحساب والدعم
          </Text>
          <View className="border-border bg-card overflow-hidden rounded-2xl border">
            <ProfileMenuItem
              icon={BadgeCheckIcon}
              label="توثيق الحساب"
              description="عزّز ثقة المشترين بحساب موثق"
              href="/(tabs)/verification"
              badge={
                <View className="bg-secondary rounded-full px-2.5 py-1">
                  <Text className="text-muted-foreground text-[11px] font-bold">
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
        </View> */}

        <View className="mt-6 px-4">
          <LogoutButton onPress={handleLogout} isLoading={isLoggingOut} />
          <Text className="text-muted-foreground mt-4 text-center text-xs">
            سوق الحلال · الإصدار 1.0.0
          </Text>
        </View>
      </ScrollView>
    </View>
  )
}

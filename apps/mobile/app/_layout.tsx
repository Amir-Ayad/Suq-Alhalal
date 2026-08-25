import { ListingDetailsDialogProvider } from "@/components/listing-details-dialog"
import { OnboardingProvider, useOnboarding } from "@/features/onboarding"
import "@/styles/global.css"

import { AuthProvider, useAuth } from "@/providers/auth-provider"
import { QueryProvider } from "@/providers/query-provider"
import { RealtimeProvider } from "@/providers/realtime-provider"
import { useFonts } from "expo-font"
import { SplashScreen, Stack } from "expo-router"
import { useEffect } from "react"
import { I18nManager, Platform } from "react-native"
import { GestureHandlerRootView } from "react-native-gesture-handler"
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context"

const webFonts: Record<string, number> =
  Platform.OS === "web"
    ? {
        "sans-light": require("@repo/ui/fonts/IBM_Plex_Sans_Arabic/IBMPlexSansArabic-Light.ttf"),
        "sans-regular": require("@repo/ui/fonts/IBM_Plex_Sans_Arabic/IBMPlexSansArabic-Regular.ttf"),
        "sans-medium": require("@repo/ui/fonts/IBM_Plex_Sans_Arabic/IBMPlexSansArabic-Medium.ttf"),
        "sans-semibold": require("@repo/ui/fonts/IBM_Plex_Sans_Arabic/IBMPlexSansArabic-SemiBold.ttf"),
        "sans-bold": require("@repo/ui/fonts/IBM_Plex_Sans_Arabic/IBMPlexSansArabic-Bold.ttf"),
      }
    : {}

SplashScreen.preventAutoHideAsync()

export default function RootLayout() {
  const [fontsLoaded, fontError] = useFonts(webFonts)
  if (!fontsLoaded && !fontError) return null

  I18nManager.allowRTL(true)
  I18nManager.forceRTL(true)

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <QueryProvider>
        <AuthProvider>
          <RealtimeProvider>
            <SafeAreaProvider>
              <ListingDetailsDialogProvider>
                <OnboardingProvider>
                  <SafeAreaView
                    className="flex-1"
                    edges={["top", "left", "right", "bottom"]}
                  >
                    <RootNavigator />
                  </SafeAreaView>
                </OnboardingProvider>
              </ListingDetailsDialogProvider>
            </SafeAreaProvider>
          </RealtimeProvider>
        </AuthProvider>
      </QueryProvider>
    </GestureHandlerRootView>
  )
}

function RootNavigator() {
  const { isLoading: isOnboardingLoading, hasCompleted } = useOnboarding()
  const { isLoading: isAuthLoading, isAuthenticated } = useAuth()

  const isLoading = isOnboardingLoading || isAuthLoading

  useEffect(() => {
    if (!isLoading) {
      SplashScreen.hideAsync()
    }
  }, [isLoading])

  if (isLoading) {
    return null
  }

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Protected guard={!hasCompleted}>
        <Stack.Screen name="(onboarding)" />
      </Stack.Protected>

      <Stack.Protected guard={hasCompleted && !isAuthenticated}>
        <Stack.Screen name="(auth)" />
      </Stack.Protected>

      <Stack.Protected guard={hasCompleted && isAuthenticated}>
        <Stack.Screen name="(tabs)" />
      </Stack.Protected>
    </Stack>
  )
}

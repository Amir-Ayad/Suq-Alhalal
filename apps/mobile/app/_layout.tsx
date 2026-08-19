import { OnboardingProvider, useOnboarding } from "@/features/onboarding"
import { ListingDetailsDialogProvider } from "@/components/listing-details-dialog"
import "@/styles/global.css"

import { useFonts } from "expo-font"
import { SplashScreen, Stack } from "expo-router"
import { useEffect } from "react"
import { Platform } from "react-native"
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

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <ListingDetailsDialogProvider>
          <OnboardingProvider>
            <SafeAreaView
              className="flex-1"
              style={{ direction: "rtl" }}
              edges={["top", "left", "right"]}
            >
              <RootNavigator />
            </SafeAreaView>
          </OnboardingProvider>
        </ListingDetailsDialogProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  )
}

function RootNavigator() {
  const { isLoading, hasCompleted } = useOnboarding()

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
        <Stack.Screen name="(auth)" />
      </Stack.Protected>

      <Stack.Protected guard={hasCompleted}>
        <Stack.Screen name="(tabs)" />
      </Stack.Protected>
    </Stack>
  )
}

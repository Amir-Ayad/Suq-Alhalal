import { hiddenTabRoutes, tabs } from "@/constants"
import {
  ThemesLightColorBackground,
  ThemesLightColorPrimary,
} from "@repo/ui/native"
import { clsx } from "clsx"
import { Tabs } from "expo-router"
import { cssInterop } from "nativewind"
import React from "react"
import { Text } from "react-native"
import Animated from "react-native-reanimated"
import { useSafeAreaInsets } from "react-native-safe-area-context"

tabs.forEach(({ icon }) => {
  cssInterop(icon, {
    className: {
      target: "style",
      nativeStyleToProp: {
        color: true,
        fill: true,
      },
    },
  })
})

export const springConfig = {
  mass: 0.8,
  damping: 18,
  stiffness: 180,
  overshootClamping: false,
  restDisplacementThreshold: 0.01,
  restSpeedThreshold: 0.01,
}

function NavbarIcon({
  icon: Icon,
  focused,
  isNewListing,
  size,
}: {
  icon: (typeof tabs)[number]["icon"]
  focused: boolean
  isNewListing: boolean
  size: number
}) {
  return (
    <Animated.View
      className={clsx(
        "rounded-full p-2 duration-500",
        isNewListing && "bg-primary scale-125",
        focused && (isNewListing ? "scale-150" : "scale-110")
      )}
    >
      <Icon
        className={clsx(
          isNewListing ? "text-primary-foreground" : focused && "text-primary",
          focused && (isNewListing ? "text-primary-foreground" : "text-primary")
        )}
        color={"#6B7280"}
        size={size}
      />
    </Animated.View>
  )
}

export default function TabsLayout() {
  const { bottom } = useSafeAreaInsets()
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: ThemesLightColorPrimary,
        tabBarStyle: {
          borderTopWidth: 0,
          backgroundColor: ThemesLightColorBackground,
          position: "absolute",
          elevation: 0,
          padding: 0,
          height: bottom + 56,
          paddingTop: 4,
          shadowColor: "black",
          shadowOffset: {
            width: 0,
            height: 0,
          },
          shadowOpacity: 0.1,
          shadowRadius: 10,
        },
      }}
    >
      {tabs.map((tab) => {
        const TabIcon = tab.icon
        const isNewListingTab =
          tab.path === "/new-listing" || tab.path === "/(tabs)/new-listing"

        return (
          <Tabs.Screen
            name={tab.name}
            key={tab.name}
            options={{
              title: tab.label,
              tabBarLabel: ({ focused }) => (
                <Text
                  style={{
                    color: "#6B7280",
                    fontSize: 12,
                  }}
                  className={clsx(focused && "!text-primary !font-bold")}
                >
                  {tab.label}
                </Text>
              ),
              tabBarIconStyle: {
                width: 64,
                ...(isNewListingTab
                  ? { transform: "translateY(-16px)", height: 32 }
                  : { height: 38 }),
              },
              tabBarIcon: ({ size, focused }) => (
                <NavbarIcon
                  focused={focused}
                  icon={TabIcon}
                  isNewListing={isNewListingTab}
                  size={size}
                />
              ),
              ...tab.options,
            }}
          />
        )
      })}
      {hiddenTabRoutes.map((route) => (
        <Tabs.Screen
          key={route.name}
          name={route.name}
          options={route.options}
        />
      ))}
    </Tabs>
  )
}

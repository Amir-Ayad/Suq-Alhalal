import { hiddenTabRoutes, tabs } from "@/constants"
import {
  ThemesLightColorBackground,
  ThemesLightColorBorder,
  ThemesLightColorPrimary,
  ThemesLightColorPrimaryForeground,
} from "@repo/ui/native"
import { Tabs } from "expo-router"
import type { LucideIcon } from "lucide-react-native"
import { StyleSheet, View } from "react-native"

function TabIcon({
  Icon,
  color,
  focused,
  primary = false,
  size,
}: {
  Icon: LucideIcon
  color: string
  focused: boolean
  primary?: boolean
  size: number
}) {
  return (
    <View
      style={[
        styles.icon,
        primary && styles.primaryIcon,
        !focused && !primary && styles.inactiveIcon,
        focused && styles.activeIcon,
      ]}
    >
      <Icon
        color={primary ? ThemesLightColorPrimaryForeground : color}
        size={size}
      />
    </View>
  )
}

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: ThemesLightColorPrimary,
        tabBarInactiveTintColor: "#6B7280",
        tabBarLabelStyle: styles.label,
        tabBarStyle: styles.tabBar,
      }}
    >
      {tabs.map((tab) => {
        const primary = tab.name === "new-listing"

        return (
          <Tabs.Screen
            key={tab.name}
            name={tab.name}
            options={{
              title: tab.label,
              tabBarIconStyle: primary
                ? styles.primaryIconContainer
                : undefined,
              tabBarIcon: ({ color, focused, size }) => (
                <TabIcon
                  Icon={tab.icon}
                  color={color}
                  focused={focused}
                  primary={primary}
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

const styles = StyleSheet.create({
  tabBar: {
    height: 84,
    paddingTop: 4,
    direction: "rtl",
    backgroundColor: ThemesLightColorBackground,
    borderTopColor: ThemesLightColorBorder,
  },
  label: {
    fontSize: 14,
  },
  icon: {
    padding: 8,
    borderRadius: 999,
  },
  activeIcon: {
    transform: [{ scale: 1.1 }],
  },
  inactiveIcon: {
    opacity: 0.7,
  },
  primaryIcon: {
    backgroundColor: ThemesLightColorPrimary,
  },
  primaryIconContainer: {
    height: 32,
    width: 64,
    transform: [{ translateY: -16 }],
  },
})

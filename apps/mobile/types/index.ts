import type { BottomTabScreenProps } from "@react-navigation/bottom-tabs"
import { Href, Tabs } from "expo-router"
import type { LucideIcon } from "lucide-react-native"
import { ComponentProps } from "react"

type TabOptions = ComponentProps<typeof Tabs.Screen>["options"]

export interface Tab {
  label: string
  icon: LucideIcon
  path: Href
  name: string
  options?: TabOptions
}

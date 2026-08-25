import type { ReactNode } from "react"
import { Text, View } from "react-native"

export const Section = ({
  title,
  children,
}: {
  title: string
  children: ReactNode
}) => (
  <View className="border-border bg-card gap-3 rounded-2xl border p-4">
    <Text className="text-card-foreground text-base font-bold">{title}</Text>
    {children}
  </View>
)

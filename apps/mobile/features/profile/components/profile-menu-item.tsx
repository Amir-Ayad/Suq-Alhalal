import { ThemesLightColorMutedForeground } from "@workspace/ui/native"
import { Link, type Href } from "expo-router"
import { ChevronLeftIcon, type LucideIcon } from "lucide-react-native"
import type { ReactNode } from "react"
import { Pressable, Text, View } from "react-native"

type ProfileMenuItemProps = {
  icon: LucideIcon
  label: string
  description?: string
  href?: Href
  badge?: ReactNode
  isLast?: boolean
}

export const ProfileMenuItem = ({
  icon: Icon,
  label,
  description,
  href,
  badge,
  isLast = false,
}: ProfileMenuItemProps) => {
  const content = (
    <View
      className={`min-h-[68px] flex-row items-center gap-3 px-4 py-3 ${
        isLast ? "" : "border-b border-border"
      }`}
    >
      <View className="h-10 w-10 items-center justify-center rounded-xl bg-secondary">
        <Icon size={19} color="#4F6C4E" strokeWidth={2} />
      </View>

      <View className="flex-1 gap-0.5">
        <Text className="text-base font-bold text-card-foreground">
          {label}
        </Text>
        {description ? (
          <Text className="text-xs text-muted-foreground">{description}</Text>
        ) : null}
      </View>

      {badge}
      <ChevronLeftIcon
        size={18}
        color={ThemesLightColorMutedForeground}
        strokeWidth={1.8}
      />
    </View>
  )

  if (!href) {
    return content
  }

  return (
    <Link href={href} asChild>
      <Pressable accessibilityRole="link">{content}</Pressable>
    </Link>
  )
}

import { Link, type Href } from "expo-router"
import { ChevronRightIcon } from "lucide-react-native"
import { Pressable, Text, View } from "react-native"

type VerificationHeaderProps = {
  title: string
  subtitle?: string
  backHref?: Href
}

export const VerificationHeader = ({
  title,
  subtitle,
  backHref = "/(tabs)/profile",
}: VerificationHeaderProps) => {
  return (
    <View className="h-16 flex-row items-center gap-3 px-4">
      <Link href={backHref} asChild>
        <Pressable
          accessibilityRole="link"
          accessibilityLabel="رجوع"
          className="h-10 w-10 items-center justify-center rounded-full border border-border bg-card active:bg-secondary/40"
        >
          <ChevronRightIcon size={19} color="#2C3A26" strokeWidth={2.2} />
        </Pressable>
      </Link>

      <View className="flex-1">
        <Text className="text-2xl font-bold text-foreground">{title}</Text>
        {subtitle ? (
          <Text className="text-xs text-muted-foreground">{subtitle}</Text>
        ) : null}
      </View>
    </View>
  )
}

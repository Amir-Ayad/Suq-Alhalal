import { Link, type Href } from "expo-router"
import { StarIcon } from "lucide-react-native"
import { Pressable, Text, View } from "react-native"

type ProfileStatProps = {
  label: string
  value: string
  href?: Href
  isRating?: boolean
  hasDivider?: boolean
}

export const ProfileStat = ({
  label,
  value,
  href,
  isRating,
  hasDivider,
}: ProfileStatProps) => {
  const content = (
    <View className="items-center gap-1">
      <View className="flex-row items-center gap-1">
        {isRating ? (
          <StarIcon size={15} color="#D49A29" fill="#D49A29" />
        ) : null}
        <Text className="text-lg font-bold text-foreground">{value}</Text>
      </View>
      <Text className="text-xs text-muted-foreground">{label}</Text>
    </View>
  )

  const className = `flex-1 items-center justify-center py-4 active:bg-secondary/30 ${
    hasDivider ? "border-l border-border" : ""
  }`

  if (!href) {
    return <View className={className}>{content}</View>
  }

  return (
    <Link href={href} asChild>
      <Pressable accessibilityRole="link" className={className}>
        {content}
      </Pressable>
    </Link>
  )
}

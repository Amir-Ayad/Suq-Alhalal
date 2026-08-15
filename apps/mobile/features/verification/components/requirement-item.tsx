import { type LucideIcon } from "lucide-react-native"
import { Text, View } from "react-native"

type RequirementItemProps = {
  icon: LucideIcon
  title: string
  description: string
}

export const RequirementItem = ({
  icon: Icon,
  title,
  description,
}: RequirementItemProps) => {
  return (
    <View className="flex-row items-center gap-3 rounded-xl border border-border bg-background p-3.5">
      <View className="h-11 w-11 items-center justify-center rounded-xl bg-secondary">
        <Icon size={20} color="#4F6C4E" strokeWidth={2.1} />
      </View>
      <View className="flex-1 gap-0.5">
        <Text className="text-sm font-bold text-foreground">{title}</Text>
        <Text className="text-xs leading-5 text-muted-foreground">
          {description}
        </Text>
      </View>
    </View>
  )
}

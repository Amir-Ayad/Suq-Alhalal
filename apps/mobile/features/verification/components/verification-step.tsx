import { CheckIcon, type LucideIcon } from "lucide-react-native"
import { Text, View } from "react-native"

type VerificationStepProps = {
  icon: LucideIcon
  title: string
  description: string
  status: "complete" | "current" | "upcoming"
  isLast?: boolean
}

export const VerificationStep = ({
  icon: Icon,
  title,
  description,
  status,
  isLast = false,
}: VerificationStepProps) => {
  const isComplete = status === "complete"
  const isCurrent = status === "current"

  return (
    <View className="flex-row gap-3">
      <View className="items-center">
        <View
          className={`h-10 w-10 items-center justify-center rounded-full border ${
            isComplete
              ? "border-primary bg-primary"
              : isCurrent
                ? "border-primary bg-secondary"
                : "border-border bg-background"
          }`}
        >
          {isComplete ? (
            <CheckIcon size={18} color="#FFFFFF" strokeWidth={2.6} />
          ) : (
            <Icon
              size={18}
              color={isCurrent ? "#4F6C4E" : "#7E9B70"}
              strokeWidth={2.1}
            />
          )}
        </View>
        {!isLast ? (
          <View
            className={`my-1 h-8 w-0.5 ${
              isComplete ? "bg-primary" : "bg-border"
            }`}
          />
        ) : null}
      </View>

      <View className="flex-1 pt-1">
        <Text
          className={`text-sm font-bold ${
            status === "upcoming" ? "text-muted-foreground" : "text-foreground"
          }`}
        >
          {title}
        </Text>
        <Text className="mt-0.5 text-xs leading-5 text-muted-foreground">
          {description}
        </Text>
      </View>
    </View>
  )
}

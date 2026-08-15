import {
  signupAccountTypeOptions,
  type SignupAccountType,
} from "@workspace/validation"
import { Pressable, Text, View } from "react-native"

type AccountTypeSelectorProps = {
  value: SignupAccountType | null
  onChange: (value: SignupAccountType) => void
}

export const AccountTypeSelector = ({
  value,
  onChange,
}: AccountTypeSelectorProps) => {
  return (
    <View className="gap-2">
      <Text className="text-sm font-medium text-foreground">نوع الحساب</Text>
      <View className="flex-row gap-2">
        {signupAccountTypeOptions.map((option) => {
          const isSelected = value === option.value

          return (
            <Pressable
              key={option.value}
              className={`h-12 flex-1 items-center justify-center rounded-md border ${
                isSelected
                  ? "border-primary bg-primary"
                  : "border-input bg-background"
              }`}
              onPress={() => onChange(option.value)}
              accessibilityRole="radio"
              accessibilityState={{ checked: isSelected }}
            >
              <Text
                className={`text-center text-sm font-medium ${
                  isSelected ? "text-primary-foreground" : "text-foreground"
                }`}
              >
                {option.label}
              </Text>
            </Pressable>
          )
        })}
      </View>
    </View>
  )
}

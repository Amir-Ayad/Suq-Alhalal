import { ThemesLightColorMutedForeground } from "@workspace/ui/native"
import { CheckIcon, ChevronDownIcon } from "lucide-react-native"
import { useState } from "react"
import { Pressable, Text, View } from "react-native"

export type SelectOption = {
  label: string
  value: string
  icon?: string
}

type SelectFieldProps = {
  label: string
  value: string
  options: SelectOption[]
  onChange: (value: string) => void
  required?: boolean
}

export const SelectField = ({
  label,
  value,
  options,
  onChange,
  required,
}: SelectFieldProps) => {
  const [isOpen, setIsOpen] = useState(false)
  const selectedOption = options.find((option) => option.value === value)

  return (
    <View className="gap-2">
      <Text className="text-sm font-bold text-foreground">
        {label}
        {required ? <Text className="text-destructive"> *</Text> : null}
      </Text>

      <Pressable
        accessibilityRole="button"
        accessibilityLabel={label}
        accessibilityState={{ expanded: isOpen }}
        onPress={() => setIsOpen((current) => !current)}
        className="h-14 flex-row items-center justify-between rounded-xl border border-border bg-background px-4 active:bg-secondary/30"
      >
        <View className="flex-row items-center gap-2">
          {selectedOption?.icon ? (
            <Text className="text-lg">{selectedOption.icon}</Text>
          ) : null}
          <Text className="text-base font-medium text-foreground">
            {selectedOption?.label}
          </Text>
        </View>
        <ChevronDownIcon
          size={18}
          color={ThemesLightColorMutedForeground}
          strokeWidth={2.2}
        />
      </Pressable>

      {isOpen ? (
        <View className="overflow-hidden rounded-xl border border-border bg-background">
          {options.map((option, index) => {
            const isSelected = option.value === value

            return (
              <Pressable
                key={option.value}
                accessibilityRole="button"
                accessibilityState={{ selected: isSelected }}
                onPress={() => {
                  onChange(option.value)
                  setIsOpen(false)
                }}
                className={`min-h-12 flex-row items-center justify-between px-4 active:bg-secondary/40 ${
                  index < options.length - 1 ? "border-b border-border" : ""
                } ${isSelected ? "bg-secondary/40" : ""}`}
              >
                <View className="flex-row items-center gap-2">
                  {option.icon ? (
                    <Text className="text-lg">{option.icon}</Text>
                  ) : null}
                  <Text
                    className={`text-sm ${
                      isSelected
                        ? "font-bold text-primary"
                        : "font-medium text-foreground"
                    }`}
                  >
                    {option.label}
                  </Text>
                </View>
                {isSelected ? (
                  <CheckIcon size={17} color="#4F6C4E" strokeWidth={2.5} />
                ) : null}
              </Pressable>
            )
          })}
        </View>
      ) : null}
    </View>
  )
}

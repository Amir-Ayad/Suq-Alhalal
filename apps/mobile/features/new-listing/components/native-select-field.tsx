import { Picker } from "@react-native-picker/picker"
import {
  ThemesLightColorBackground,
  ThemesLightColorForeground,
} from "@repo/ui/native"
import { Text, View } from "react-native"

export type NativeSelectOption<TValue extends string> = {
  label: string
  value: TValue
}

type NativeSelectFieldProps<TValue extends string> = {
  label: string
  value: TValue
  options: readonly NativeSelectOption<TValue>[]
  onChange: (value: TValue) => void
  error?: string
  required?: boolean
}

export const NativeSelectField = <TValue extends string>({
  label,
  value,
  options,
  onChange,
  error,
  required,
}: NativeSelectFieldProps<TValue>) => (
  <View className="gap-2">
    <Text className="text-sm font-bold text-foreground">
      {label}
      {required ? <Text className="text-destructive"> *</Text> : null}
    </Text>

    <View
      className={
        error
          ? "h-14 justify-center overflow-hidden rounded-xl border border-destructive bg-card"
          : "h-14 justify-center overflow-hidden rounded-xl border border-border bg-card"
      }
    >
      <Picker
        selectedValue={value}
        onValueChange={(selectedValue) => onChange(selectedValue as TValue)}
        mode="dropdown"
        dropdownIconColor={ThemesLightColorForeground}
        style={{
          height: 54,
          color: ThemesLightColorForeground,
          backgroundColor: ThemesLightColorBackground,
        }}
      >
        {options.map((option) => (
          <Picker.Item
            key={option.value}
            label={option.label}
            value={option.value}
          />
        ))}
      </Picker>
    </View>

    {error ? <Text className="text-xs text-destructive">{error}</Text> : null}
  </View>
)

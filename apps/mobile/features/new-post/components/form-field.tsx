import { Input } from "@workspace/ui/native-ui"
import { type ComponentProps } from "react"
import { Text, TextInput, View } from "react-native"

type FormFieldProps = ComponentProps<typeof TextInput> & {
  label: string
  hint?: string
  required?: boolean
}

export const FormField = ({
  label,
  hint,
  required,
  className,
  ...props
}: FormFieldProps) => {
  return (
    <View className="gap-2">
      <View className="flex-row items-center justify-between gap-3">
        <Text className="text-sm font-bold text-foreground">
          {label}
          {required ? <Text className="text-destructive"> *</Text> : null}
        </Text>
        {hint ? (
          <Text className="text-xs text-muted-foreground">{hint}</Text>
        ) : null}
      </View>

      <Input
        className={`h-14 rounded-xl border-border px-4 text-base ${className ?? ""}`}
        textAlign="right"
        {...props}
      />
    </View>
  )
}

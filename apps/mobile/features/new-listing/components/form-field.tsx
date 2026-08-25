import { Input } from "@repo/ui/native-ui"
import { type ComponentProps } from "react"
import { Text, View } from "react-native"

type FormFieldProps = ComponentProps<typeof Input> & {
  label: string
  error?: string
  required?: boolean
}

export const FormField = ({
  label,
  error,
  required,
  variant,
  ...props
}: FormFieldProps) => {
  return (
    <View className="gap-2">
      <Text className="text-sm font-bold text-foreground">
        {label}
        {required ? <Text className="text-destructive"> *</Text> : null}
      </Text>

      <Input variant={error ? "error" : variant} {...props} />

      {error ? <Text className="text-xs text-destructive">{error}</Text> : null}
    </View>
  )
}

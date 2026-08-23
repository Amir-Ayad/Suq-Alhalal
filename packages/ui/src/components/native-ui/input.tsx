import { cva, type VariantProps } from "class-variance-authority"
import { type ElementType, useState } from "react"
import type { ColorValue } from "react-native"
import { TextInput, View } from "react-native"
import { cn } from "../../lib/utils"
import { ThemesLightColorPrimary } from "../../tokens/dist/tokens"

type InputVariantProps = {
  variant?: "default" | "success" | "error" | null
}

const inputVariants: (props?: InputVariantProps) => string = cva(
  "h-14 w-full flex-row items-center gap-3 rounded-xl border bg-card px-4 shadow-sm shadow-black/5",
  {
    variants: {
      variant: {
        default: "border-border",
        success: "border-primary",
        error: "border-destructive",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

type InputIconProps = {
  color?: ColorValue
  size?: number | string
  strokeWidth?: number
}

type InputProps = React.ComponentProps<typeof TextInput> &
  VariantProps<typeof inputVariants> & {
    icon?: ElementType<InputIconProps>
    iconProps?: InputIconProps
    iconPosition?: "right" | "left"
  }

const defaultIconProps = {
  color: ThemesLightColorPrimary,
  size: 20,
  strokeWidth: 2,
} satisfies InputIconProps

function Input({
  className,
  variant,
  editable,
  onBlur,
  icon,
  iconProps,
  onFocus,
  iconPosition = "right",
  ...props
}: InputProps) {
  const [isFocused, setIsFocused] = useState(false)
  const Icon = icon

  return (
    <View
      className={cn(
        inputVariants({ variant }),
        isFocused && variant !== "error" && "border-ring",
        editable === false && "opacity-50",
        className
      )}
    >
      {Icon
        ? iconPosition == "right" && (
            <Icon {...defaultIconProps} {...iconProps} />
          )
        : null}
      <TextInput
        {...props}
        editable={editable}
        onBlur={(event) => {
          setIsFocused(false)
          onBlur?.(event)
        }}
        onFocus={(event) => {
          setIsFocused(true)
          onFocus?.(event)
        }}
        textAlignVertical={
          props.textAlignVertical ?? (props.multiline ? "top" : "center")
        }
        className="min-w-0 flex-1 self-stretch p-0 text-lg leading-0! text-foreground placeholder:text-muted-foreground"
      />
      {Icon
        ? iconPosition == "left" && (
            <Icon {...defaultIconProps} {...iconProps} />
          )
        : null}
    </View>
  )
}

export { Input, inputVariants }
export type { InputIconProps, InputProps }

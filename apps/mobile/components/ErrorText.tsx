import clsx from "clsx"
import { ComponentProps, PropsWithChildren } from "react"
import { Text } from "react-native"

export const ErrorText = ({
  children,
  ...props
}: PropsWithChildren & ComponentProps<typeof Text>) => {
  return (
    <Text
      {...props}
      className={clsx(
        props.className,
        "text-destructive text-base font-medium"
      )}
    >
      {children}
    </Text>
  )
}

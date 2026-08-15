import clsx from "clsx"
import {
  Pressable as PressableElement,
  type PressableProps
} from "react-native"

export const Pressable = ({ children, ...props }: PressableProps) => {
  return (
    <PressableElement
      {...props}
      className={clsx(
        props?.className,
        "rounded-sm bg-primary px-4 py-2 font-medium text-primary-foreground"
      )}
    >
      {children}
    </PressableElement>
  )
}

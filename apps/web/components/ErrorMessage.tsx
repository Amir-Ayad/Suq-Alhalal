import clsx from "clsx"
import { ComponentPropsWithoutRef, PropsWithChildren } from "react"

type ErrorMessageProps = PropsWithChildren &
  ComponentPropsWithoutRef<"p"> & {
    show?: boolean
  }
export const ErrorMessage = ({
  children,
  show = false,
  ...props
}: ErrorMessageProps) =>
  show && (
    <p
      className={clsx(
        "text-sm leading-tight font-medium text-destructive",
        props?.className
      )}
      {...props}
    >
      {children}
    </p>
  )

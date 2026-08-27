import { cva, type VariantProps } from "class-variance-authority"
import * as React from "react"

import { cn } from "@repo/ui/lib/utils"

const inputVariants = cva(
  "h-8 w-full min-w-0 rounded-lg border bg-transparent px-2.5 py-1 text-base text-foreground transition-colors outline-none file:inline-flex file:h-6 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:ring-3 disabled:pointer-events-none disabled:cursor-not-allowed disabled:bg-input/50 disabled:opacity-50 aria-invalid:ring-3 md:text-sm dark:bg-input/30 dark:disabled:bg-input/80",
  {
    variants: {
      variant: {
        primary:
          "border-primary/40 focus-visible:border-primary focus-visible:ring-primary/20",
        success:
          "border-emerald-600/50 focus-visible:border-emerald-600 focus-visible:ring-emerald-600/20",
        destructive:
          "border-destructive/50 focus-visible:border-destructive focus-visible:ring-destructive/20 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:focus-visible:ring-destructive/40 dark:aria-invalid:ring-destructive/40",
      },
    },
    defaultVariants: {
      variant: "primary",
    },
  }
)

function Input({
  className,
  type,
  variant,
  ...props
}: React.ComponentProps<"input"> & VariantProps<typeof inputVariants>) {
  return (
    <input
      type={type}
      data-slot="input"
      data-variant={variant}
      dir="rtl"
      className={cn(inputVariants({ variant, className }))}
      {...props}
    />
  )
}

export { Input, inputVariants }

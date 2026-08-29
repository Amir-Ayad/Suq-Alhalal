"use client"

import { Skeleton } from "@repo/ui/components/skeleton"
import { cn } from "@repo/ui/lib/utils"
import { animate } from "framer-motion"
import { type ComponentProps, type ReactNode, useEffect, useState } from "react"

interface Props {
  isPending?: boolean
}

export const StatsCard = ({
  isPending,
  children,
  className,
  ...props
}: ComponentProps<"div"> & Props) => {
  return (
    <div
      className={cn(
        "w-full rounded-xl border border-input/70 bg-background px-4 py-3 shadow-xs",
        className
      )}
      {...props}
    >
      {isPending ? <StatsCardSkeleton /> : children}
    </div>
  )
}

const StatsCardSkeleton = () => (
  <div>
    <div className="flex items-center justify-between gap-2">
      <Skeleton className="h-4 w-24 rounded" />
      <Skeleton className="h-8 w-8 rounded-md" />
    </div>
    <Skeleton className="h-5 w-16 rounded" />
    <Skeleton className="h-2 w-32 rounded mt-1" />
  </div>
)

export const StatsCardHeader = ({
  children,
  className,
  ...props
}: ComponentProps<"div">) => {
  return (
    <div
      className={cn("mb-2 flex items-center justify-between gap-2", className)}
      {...props}
    >
      {children}
    </div>
  )
}

export const StatsCardTitle = ({
  children,
  className,
  ...props
}: ComponentProps<"h3">) => {
  return (
    <h3 className={cn("font-normal text-base", className)} {...props}>
      {children}
    </h3>
  )
}

type StatsCardValueProps = ComponentProps<"div"> & {
  value?: number
  format?: (value: number) => ReactNode
}

export const StatsCardValue = ({
  children,
  className,
  value,
  format = String,
  ...props
}: StatsCardValueProps) => {
  const [displayValue, setDisplayValue] = useState(0)

  useEffect(() => {
    if (value === undefined) return

    const controls = animate(0, value, {
      duration: 0.7,
      ease: "easeOut",
      onUpdate: (latest) => setDisplayValue(Math.round(latest)),
    })

    return () => controls.stop()
  }, [value])

  return (
    <div className={cn("font-bold text-2xl text-right", className)} {...props}>
      {value === undefined ? children : format(displayValue)}
    </div>
  )
}

export const StatsCardCaption = ({
  children,
  className,
  ...props
}: ComponentProps<"div">) => {
  return (
    <div
      className={cn(
        "mt-1 text-xs font-normal text-muted-foreground",
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}

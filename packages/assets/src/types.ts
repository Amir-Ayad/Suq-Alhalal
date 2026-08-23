import type { FunctionComponent } from "react"

export type IconProps = {
  accessibilityLabel?: string
  className?: string
  color?: string
  height?: number | string
  size?: number | string
  strokeWidth?: number
  style?: unknown
  testID?: string
  title?: string
  width?: number | string
}

export type IconComponent = FunctionComponent<IconProps>

export type IconOptions = Readonly<{
  defaultColor?: string
  filled?: boolean
  viewBox?: string
}>

export type IconNode =
  | readonly [
      "circle",
      Readonly<{
        cx: number
        cy: number
        fill?: string
        r: number
        stroke?: string
      }>,
    ]
  | readonly [
      "path",
      Readonly<{
        d: string
        fill?: string
        stroke?: string
      }>,
    ]

import React, { type ComponentType } from "react"
import { Circle, Path, Svg, type SvgProps } from "react-native-svg"
import type { IconComponent, IconNode, IconOptions, IconProps } from "./types"

const NativeSvg = Svg as ComponentType<SvgProps & { className?: string }>

export function createIcon(
  displayName: string,
  nodes: readonly IconNode[],
  options: IconOptions = {}
) {
  const {
    defaultColor = "#000000",
    filled = false,
    viewBox = "0 0 64 64",
  } = options
  const Icon: IconComponent = ({
    accessibilityLabel,
    className,
    color = defaultColor,
    height,
    size = 24,
    strokeWidth = 2.4,
    style,
    testID,
    title,
    width,
  }: IconProps) => (
    <NativeSvg
      viewBox={viewBox}
      fill={filled ? color : "none"}
      stroke={filled ? "none" : color}
      strokeWidth={filled ? undefined : strokeWidth}
      strokeLinecap={filled ? undefined : "round"}
      strokeLinejoin={filled ? undefined : "round"}
      color={color}
      width={width ?? size}
      height={height ?? size}
      accessibilityLabel={accessibilityLabel ?? title}
      accessible={Boolean(accessibilityLabel ?? title)}
      className={className}
      style={style as SvgProps["style"]}
      testID={testID}
    >
      {nodes.map(([element, props], index) => {
        if (element === "circle") {
          return <Circle key={index} {...props} />
        }

        return <Path key={index} {...props} />
      })}
    </NativeSvg>
  )

  Icon.displayName = displayName
  return Icon
}

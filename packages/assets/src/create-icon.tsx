import React, { type CSSProperties } from "react"
import type { IconComponent, IconNode, IconOptions, IconProps } from "./types"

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
  }: IconProps) => {
    const label = accessibilityLabel ?? title

    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox={viewBox}
        fill={filled ? color : "none"}
        stroke={filled ? "none" : color}
        strokeWidth={filled ? undefined : strokeWidth}
        strokeLinecap={filled ? undefined : "round"}
        strokeLinejoin={filled ? undefined : "round"}
        color={color}
        width={width ?? size}
        height={height ?? size}
        aria-hidden={label ? undefined : true}
        aria-label={label}
        className={className}
        data-testid={testID}
        focusable="false"
        role={label ? "img" : undefined}
        style={style as CSSProperties | undefined}
      >
        {title ? <title>{title}</title> : null}
        {nodes.map(([element, props], index) => {
          if (element === "circle") {
            return <circle key={index} {...props} />
          }

          return <path key={index} {...props} />
        })}
      </svg>
    )
  }

  Icon.displayName = displayName
  return Icon
}

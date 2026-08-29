"use client"

import type { GovernorateActivity } from "@repo/types"
import { scaleBand, scaleLinear } from "d3"
import { motion } from "framer-motion"
import { useLayoutEffect, useRef, useState } from "react"
import { ChartTooltip } from "./ChartTooltip"

type GovernorateChartProps = { data: GovernorateActivity[] }

const width = 720
const height = 275
const margin = { top: 14, bottom: 14, left: 42 }
const barHeight = 16
const labelGap = 14
const letterSpacing = 20

export function GovernorateChart({ data }: GovernorateChartProps) {
  const [activeState, setActiveState] = useState<string | null>(null)
  const [labelWidth, setLabelWidth] = useState(0)
  const labelRefs = useRef(new Map<string, SVGTextElement>())
  const innerWidth = width - margin.left - labelWidth - labelGap
  const innerHeight = height - margin.top - margin.bottom
  const x = scaleLinear()
    .domain([0, Math.max(1, ...data.map((item) => item.count))])
    .range([0, innerWidth])
  const y = scaleBand<string>()
    .domain(data.map((item) => item.state))
    .range([0, innerHeight])
    .padding(0.48)
  const active = data.find((item) => item.state === activeState)

  useLayoutEffect(() => {
    const widestLabel = Math.ceil(
      Math.max(
        0,
        ...data.map(
          (item) =>
            labelRefs.current.get(item.state)?.getComputedTextLength() ?? 0
        )
      )
    )

    setLabelWidth((current) =>
      current === widestLabel ? current : widestLabel
    )
  }, [data])

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className="h-fit w-full"
      role="img"
      aria-label="المحافظات الأكثر نشاطاً"
    >
      <g transform={`translate(${margin.left} ${margin.top})`}>
        {data.map((item, index) => {
          const top = y(item.state) ?? 0

          return (
            <g
              key={item.state}
              onPointerEnter={() => setActiveState(item.state)}
              onPointerLeave={() => setActiveState(null)}
            >
              <rect
                y={top}
                width={innerWidth}
                height={barHeight}
                rx={barHeight / 2}
                fill="var(--secondary)"
              />
              <motion.rect
                initial={{ width: 0 }}
                animate={{ width: x(item.count) }}
                transition={{
                  duration: 0.45,
                  delay: index * 0.07,
                  ease: "easeOut",
                }}
                y={top}
                height={barHeight}
                rx={barHeight / 2}
                fill="var(--primary)"
              />
              <text
                ref={(node) => {
                  if (node) labelRefs.current.set(item.state, node)
                }}
                x={innerWidth + item.state.length + labelGap + letterSpacing}
                y={top + barHeight / 2}
                dominantBaseline="middle"
                className="fill-foreground text-[14px]"
              >
                {item.state}
              </text>
              <text
                x={-14}
                y={top + barHeight / 2}
                textAnchor="end"
                dominantBaseline="middle"
                className="fill-muted-foreground text-[13px]"
              >
                {item.count}
              </text>
            </g>
          )
        })}
        <ChartTooltip
          label={active?.state ?? null}
          value={active?.count}
          x={Math.max(70, Math.min(innerWidth - 70, x(active?.count ?? 0) / 2))}
          y={Math.max(32, (y(active?.state ?? "") ?? 0) + barHeight / 2)}
        />
      </g>
    </svg>
  )
}

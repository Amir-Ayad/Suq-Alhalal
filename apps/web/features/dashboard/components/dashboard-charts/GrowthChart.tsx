"use client"

import type { ListingGrowthPoint } from "@repo/types"
import { scaleBand, scaleLinear } from "d3"
import { motion } from "framer-motion"
import { useState } from "react"
import { ChartTooltip } from "./ChartTooltip"

type GrowthChartProps = { data: ListingGrowthPoint[] }

const width = 720
const chartHeight = 190
const dayFormatter = new Intl.DateTimeFormat("ar-IQ", {
  weekday: "short",
  timeZone: "Asia/Baghdad",
})

const formatDay = (date: string) =>
  dayFormatter.format(new Date(`${date}T12:00:00+03:00`))

export function GrowthChart({ data }: GrowthChartProps) {
  const [activeDate, setActiveDate] = useState<string | null>(null)
  const x = scaleBand<string>()
    .domain(data.map((item) => item.date))
    .range([0, width])
    .padding(0.14)
  const y = scaleLinear()
    .domain([0, Math.max(1, ...data.map((item) => item.count))])
    .nice()
    .range([chartHeight, 0])
  const active = data.find((item) => item.date === activeDate)

  return (
    <svg
      viewBox={`0 0 ${width} 235`}
      className="h-60 w-full"
      role="img"
      aria-label="نمو الإعلانات خلال آخر سبعة أيام"
    >
      {data.map((item, index) => {
        const top = y(item.count)

        return (
          <g
            key={item.date}
            onPointerEnter={() => setActiveDate(item.date)}
            onPointerLeave={() => setActiveDate(null)}
          >
            <motion.rect
              initial={{ y: chartHeight, height: 0 }}
              animate={{ y: top, height: chartHeight - top }}
              transition={{
                duration: 0.45,
                delay: index * 0.05,
                ease: "easeOut",
              }}
              x={x(item.date)}
              width={x.bandwidth()}
              rx={6}
              fill="var(--primary)"
            />
            <text
              x={(x(item.date) ?? 0) + x.bandwidth() / 2}
              y={220}
              textAnchor="middle"
              className="fill-muted-foreground text-[12px]"
            >
              {formatDay(item.date)}
            </text>
          </g>
        )
      })}
      <ChartTooltip
        label={active ? formatDay(active.date) : null}
        value={active?.count}
        x={(x(active?.date ?? "") ?? 0) + x.bandwidth() / 2}
        y={Math.max(32, y(active?.count ?? 0))}
      />
    </svg>
  )
}

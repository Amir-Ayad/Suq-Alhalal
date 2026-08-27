"use client"
import { scaleBand, scaleLinear } from "d3"
import { useState } from "react"
const data = [
  { day: "السبت", value: 12 },
  { day: "الأحد", value: 18 },
  { day: "الإثنين", value: 15 },
  { day: "الثلاثاء", value: 24 },
  { day: "الأربعاء", value: 20 },
  { day: "الخميس", value: 28 },
  { day: "الجمعة", value: 31 },
]
export function GrowthChart() {
  const [active, setActive] = useState<(typeof data)[number] | null>(null)
  const x = scaleBand<string>()
    .domain(data.map((d) => d.day))
    .range([0, 700])
    .padding(0.14)
  const y = scaleLinear().domain([0, 31]).range([190, 0])
  return (
    <svg
      viewBox="0 0 700 230"
      className="h-60 w-full"
      role="img"
      aria-label="نمو الإعلانات"
    >
      <g transform="translate(0 10)">
        {data.map((item) => {
          const top = y(item.value)
          return (
            <g
              key={item.day}
              onMouseEnter={() => setActive(item)}
              onMouseLeave={() => setActive(null)}
            >
              <rect
                x={x(item.day)}
                y={top}
                width={x.bandwidth()}
                height={190 - top}
                rx={6}
                fill="#0F5752"
              />
              <text
                x={(x(item.day) ?? 0) + x.bandwidth() / 2}
                y={215}
                textAnchor="middle"
                className="fill-muted-foreground text-[12px]"
              >
                {item.day}
              </text>
            </g>
          )
        })}
        {active && (
          <g pointerEvents="none">
            <rect
              x={(x(active.day) ?? 0) + x.bandwidth() / 2 - 50}
              y={Math.max(0, y(active.value) - 38)}
              width={100}
              height={28}
              rx={5}
              fill="var(--background)"
              stroke="var(--border)"
            />
            <text
              x={(x(active.day) ?? 0) + x.bandwidth() / 2}
              y={Math.max(18, y(active.value) - 20)}
              textAnchor="middle"
              fill="var(--foreground)"
              fontSize="12"
            >
              {active.value} إعلان
            </text>
          </g>
        )}
      </g>
    </svg>
  )
}

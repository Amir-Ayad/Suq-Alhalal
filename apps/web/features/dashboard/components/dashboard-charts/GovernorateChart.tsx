"use client"
import { scaleBand, scaleLinear } from "d3"
import { useEffect, useRef, useState } from "react"
const data = [
  { name: "بغداد", value: 96 },
  { name: "البصرة", value: 74 },
  { name: "كربلاء", value: 58 },
  { name: "النجف", value: 41 },
  { name: "بابل", value: 33 },
]
export function GovernorateChart() {
  const [active, setActive] = useState<(typeof data)[number] | null>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const [width, setWidth] = useState(700)
  useEffect(() => {
    if (!containerRef.current) return
    const observer = new ResizeObserver(([entry]) => {
      if (entry) setWidth(Math.max(320, entry.contentRect.width))
    })
    observer.observe(containerRef.current)
    return () => observer.disconnect()
  }, [])
  const labelMargin = 48
  const margin = { left: 24, right: 24 + labelMargin }
  const innerWidth = width - margin.left - margin.right
  const x = scaleLinear().domain([0, 96]).range([0, innerWidth])
  const y = scaleBand<string>()
    .domain(data.map((d) => d.name))
    .range([0, 230])
    .padding(0.42)
  return (
    <div ref={containerRef} className="w-full">
      <svg
        viewBox={`0 0 ${width} 280`}
        className="h-75 w-full"
        role="img"
        aria-label="نشاط المحافظات"
      >
        <g transform={`translate(${margin.left} 20)`}>
          {data.map((item) => {
            const top = y(item.name) ?? 0
            return (
              <g
                key={item.name}
                onMouseEnter={() => setActive(item)}
                onMouseLeave={() => setActive(null)}
              >
                <rect
                  x={0}
                  y={top}
                  width={innerWidth}
                  height={12}
                  rx={6}
                  fill="var(--secondary)"
                />
                <rect
                  x={0}
                  y={top}
                  width={x(item.value)}
                  height={12}
                  rx={6}
                  fill="var(--primary)"
                />
                <text
                  x={innerWidth + labelMargin}
                  y={top + 10}
                  textAnchor="start"
                  className="fill-foreground text-[14px]"
                >
                  {item.name}
                </text>
                <text
                  x={-24}
                  y={top + 10}
                  textAnchor="end"
                  className="fill-muted-foreground text-[13px]"
                >
                  {item.value}
                </text>
              </g>
            )
          })}
          {active && (
            <g pointerEvents="none">
              <rect
                x={250}
                y={Math.max(0, (y(active.name) ?? 0) - 34)}
                width={120}
                height={26}
                rx={5}
                fill="var(--background)"
                stroke="var(--border)"
              />
              <text
                x={310}
                y={Math.max(17, (y(active.name) ?? 0) - 17)}
                textAnchor="middle"
                fill="var(--foreground)"
                fontSize="12"
              >
                {active.name}: {active.value}
              </text>
            </g>
          )}
        </g>
      </svg>
    </div>
  )
}

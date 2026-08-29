import { AnimatePresence, motion } from "framer-motion"

type ChartTooltipProps = {
  label: string | null
  value?: number
  x: number
  y: number
}

export function ChartTooltip({ label, value, x, y }: ChartTooltipProps) {
  return (
    <AnimatePresence>
      {label && (
        <motion.g
          key={label}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          transform={`translate(${x - 70} ${y - 30})`}
          pointerEvents="none"
        >
          <rect width="140" height="28" rx="6" fill="var(--foreground)" />
          <text
            x="70"
            y="19"
            textAnchor="middle"
            className="fill-background text-[12px]"
          >
            {label}: {value}
          </text>
        </motion.g>
      )}
    </AnimatePresence>
  )
}

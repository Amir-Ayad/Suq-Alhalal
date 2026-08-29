const relativeTimeFormatter = new Intl.RelativeTimeFormat("ar-IQ", {
  numeric: "auto",
})

const relativeUnits = [
  [365 * 24 * 60 * 60, "year"],
  [30 * 24 * 60 * 60, "month"],
  [7 * 24 * 60 * 60, "week"],
  [24 * 60 * 60, "day"],
  [60 * 60, "hour"],
  [60, "minute"],
] as const

export const formatRelativeTime = (value: string | Date) => {
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return ""

  const seconds = Math.max(0, (Date.now() - date.getTime()) / 1_000)
  const unit = relativeUnits.find(([secondsInUnit]) => seconds >= secondsInUnit)

  if (!unit) return "الآن"

  const [secondsInUnit, name] = unit
  return relativeTimeFormatter.format(
    -Math.floor(seconds / secondsInUnit),
    name
  )
}

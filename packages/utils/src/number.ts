type NumberValue = number | string

type ArabicNumberUnit = {
  value: number
  singular: string
  dual: string
  plural: string
}

const numberFormatter = new Intl.NumberFormat("en-US", {
  maximumFractionDigits: 20,
})

const compactNumberFormatter = new Intl.NumberFormat("en-US", {
  maximumFractionDigits: 1,
})

const ARABIC_NUMBER_UNITS: ArabicNumberUnit[] = [
  {
    value: 1_000_000_000,
    singular: "مليار",
    dual: "ملياران",
    plural: "مليارات",
  },
  {
    value: 1_000_000,
    singular: "مليون",
    dual: "مليونان",
    plural: "ملايين",
  },
  {
    value: 1_000,
    singular: "ألف",
    dual: "ألفان",
    plural: "آلاف",
  },
]

const parseNumber = (value: NumberValue) => {
  const normalizedValue =
    typeof value === "string" ? value.replace(/,/g, "").trim() : value

  if (normalizedValue === "") return null

  const number = Number(normalizedValue)
  return Number.isFinite(number) ? number : null
}

export const formatNumber = (value: NumberValue) => {
  const number = parseNumber(value)
  return number === null ? String(value) : numberFormatter.format(number)
}

export const formatCompactArabicNumber = (value: NumberValue) => {
  const number = parseNumber(value)
  if (number === null) return String(value)

  const unit = ARABIC_NUMBER_UNITS.find(
    ({ value: unitValue }) => Math.abs(number) >= unitValue
  )

  if (!unit) return formatNumber(number)

  const scaledNumber = number / unit.value
  const absoluteScaledNumber = Math.abs(scaledNumber)

  if (scaledNumber === 1) return unit.singular
  if (scaledNumber === 2) return unit.dual
  if (scaledNumber === 100) return `مئة ${unit.singular}`

  const label =
    Number.isInteger(absoluteScaledNumber) &&
    absoluteScaledNumber >= 3 &&
    absoluteScaledNumber <= 10
      ? unit.plural
      : unit.singular

  return `${compactNumberFormatter.format(scaledNumber)} ${label}`
}

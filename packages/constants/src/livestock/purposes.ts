export const LIVESTOCK_PURPOSES = [
  {
    id: "milk",
    labelEn: "Milk Production",
    labelAr: "إنتاج الحليب",
    icon: "milk", // Lucide icon name
  },
  {
    id: "slaughter",
    labelEn: "Meat / Slaughter",
    labelAr: "للذبح / اللحم",
    icon: "utensils",
  },
  {
    id: "breeding",
    labelEn: "Breeding & Rearing",
    labelAr: "التربية والتكاثر",
    icon: "heart-handshake",
  },
  {
    id: "sacrifice",
    labelEn: "Sacrifice (Adhhiyah)",
    labelAr: "أضحية",
    icon: "sparkles",
  },
  {
    id: "labor",
    labelEn: "Labor & Transport",
    labelAr: "عمل ونقل",
    icon: "truck",
  },
  {
    id: "fiber",
    labelEn: "Wool & Fiber",
    labelAr: "صوف وألياف",
    icon: "scissors",
  },
  {
    id: "manure",
    labelEn: "Organic Fertilizer",
    labelAr: "سماد عضوي",
    icon: "leaf",
  },
] as const

export type LivestockPurposeId = (typeof LIVESTOCK_PURPOSES)[number]["id"]

export const LIVESTOCK_PURPOSE_IDS = LIVESTOCK_PURPOSES.map(
  (purpose) => purpose.id
) as [LivestockPurposeId, ...LivestockPurposeId[]]

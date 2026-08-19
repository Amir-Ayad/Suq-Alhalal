export const IRAQI_LIVESTOCK_ANIMALS = [
  {
    id: "sheep",
    nameEn: "Sheep",
    nameAr: "أغنام",
    iconUrl: "https://api.iconify.design/fluent-emoji-flat:sheep.svg",
  },
  {
    id: "goat",
    nameEn: "Goat",
    nameAr: "ماعز",
    iconUrl: "https://api.iconify.design/fluent-emoji-flat:goat.svg",
  },
  {
    id: "cattle",
    nameEn: "Cattle",
    nameAr: "أبقار",
    iconUrl: "https://api.iconify.design/fluent-emoji-flat:cow.svg",
  },
  {
    id: "buffalo",
    nameEn: "Water Buffalo",
    nameAr: "جاموس",
    iconUrl: "https://api.iconify.design/fluent-emoji-flat:ox.svg",
  },
  {
    id: "camel",
    nameEn: "Camel",
    nameAr: "إبل / جمال",
    iconUrl: "https://api.iconify.design/fluent-emoji-flat:camel.svg",
  },
  {
    id: "donkey",
    nameEn: "Donkey",
    nameAr: "حمير",
    iconUrl: "https://api.iconify.design/fluent-emoji-flat:donkey.svg",
  },
] as const

export type IraqiAnimalId = (typeof IRAQI_LIVESTOCK_ANIMALS)[number]["id"]
export const IRAQI_ANIMAL_IDS = IRAQI_LIVESTOCK_ANIMALS.map(
  (animal) => animal.id
) as [IraqiAnimalId, ...IraqiAnimalId[]]

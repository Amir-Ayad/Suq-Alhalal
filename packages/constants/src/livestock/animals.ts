export const IRAQI_ANIMAL_IDS = [
  "sheep",
  "goat",
  "cattle",
  "buffalo",
  "camel",
  "donkey",
] as const

export type IraqiAnimalId = (typeof IRAQI_ANIMAL_IDS)[number]

export type IraqiAnimal = {
  id: IraqiAnimalId | "all"
  nameEn: string
  nameAr: string
  icon?: IraqiAnimalId
}

export const IRAQI_LIVESTOCK_ANIMALS = [
  {
    id: "sheep",
    nameEn: "Sheep",
    nameAr: "أغنام",
    icon: "sheep",
  },
  {
    id: "goat",
    nameEn: "Goat",
    nameAr: "ماعز",
    icon: "goat",
  },
  {
    id: "cattle",
    nameEn: "Cattle",
    nameAr: "أبقار",
    icon: "cattle",
  },
  {
    id: "buffalo",
    nameEn: "Water Buffalo",
    nameAr: "جاموس",
    icon: "buffalo",
  },
  {
    id: "camel",
    nameEn: "Camel",
    nameAr: "إبل / جمال",
    icon: "camel",
  },
  {
    id: "donkey",
    nameEn: "Donkey",
    nameAr: "حمير",
    icon: "donkey",
  },
] as const satisfies readonly IraqiAnimal[]

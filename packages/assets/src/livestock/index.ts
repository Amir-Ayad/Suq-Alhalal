export { BuffaloIcon } from "./buffalo"
export { CamelIcon } from "./camel"
export { CattleIcon } from "./cattle"
export { DonkeyIcon } from "./donkey"
export { GoatIcon } from "./goat"
export { SheepIcon } from "./sheep"

import { BuffaloIcon } from "./buffalo"
import { CamelIcon } from "./camel"
import { CattleIcon } from "./cattle"
import { DonkeyIcon } from "./donkey"
import { GoatIcon } from "./goat"
import { SheepIcon } from "./sheep"

export const livestockIcons = {
  buffalo: BuffaloIcon,
  camel: CamelIcon,
  cattle: CattleIcon,
  donkey: DonkeyIcon,
  goat: GoatIcon,
  sheep: SheepIcon,
} as const

export type LivestockIconName = keyof typeof livestockIcons

import type { IraqiAnimalId, LivestockPurposeId } from "@repo/constants"
import type { PaginationInput } from "@repo/validation"

export type GetAllListingsParams = PaginationInput & {
  search?: string
  animalType?: IraqiAnimalId
}

export type Listing = {
  id: string
  userId: string
  title: string
  description: string
  price: string
  animalType: IraqiAnimalId
  attachments: boolean
  animalAge: string
  state: string
  intendedUse: LivestockPurposeId
  whatsappPhoneNo: string
  isFavorite?: boolean
  createdAt: string
  updatedAt: string
}

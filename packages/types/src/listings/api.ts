import { IraqiAnimalId } from "@repo/constants"
import { PaginationInput } from "@repo/validation"

export type GetAllListingsParams = PaginationInput & {
  filters?: { search: string; animalType: IraqiAnimalId }
}

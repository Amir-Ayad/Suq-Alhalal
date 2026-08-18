import { IraqiAnimalId } from "@repo/constants"
import { PaginationInput } from "@repo/validation"

export type GetAllPostsParams = PaginationInput & {
  filters?: { search: string; category: IraqiAnimalId }
}

import { PaginationMeta } from "@repo/types"
import { PaginationInput } from "@repo/validation"

export function paginatedResponse<T>(
  payload: T[],
  total: number,
  query: PaginationInput
): { payload: T[]; pagination: PaginationMeta } {
  return {
    payload,
    pagination: {
      page: query.page,
      limit: query.limit,
      total,
      totalPages: Math.ceil(total / query.limit),
    },
  }
}

export const paginate = (query: PaginationInput) => {
  return {
    limit: query.limit,
    offset: (query.page - 1) * query.limit,
  }
}

export const successResponse = <T, D>(payload: T, data?: D) => {
  return { payload, ...data }
}

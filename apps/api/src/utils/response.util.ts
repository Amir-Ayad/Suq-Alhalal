import { PaginationInput } from "@repo/validation"

export function paginatedResponse<T>(
  payload: T[],
  total = 0,
  { page, limit }: PaginationInput
) {
  return {
    payload,
    pagination: {
      page,
      limit,
      total,
      totalPages: limit > 0 ? Math.ceil(total / limit) : 0,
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

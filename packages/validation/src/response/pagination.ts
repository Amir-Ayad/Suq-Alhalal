import z from "zod"

export const paginationQuerySchema = z.object({
  page: z.coerce.number().int().min(1).optional().default(1),
  limit: z
    .coerce
    .number()
    .int()
    .min(1)
    .max(100, "يجب للحد الا يتعدى ال100.")
    .optional()
    .default(20),
}).default({ page: 1, limit: 20 })

export type PaginationInput = z.infer<typeof paginationQuerySchema>

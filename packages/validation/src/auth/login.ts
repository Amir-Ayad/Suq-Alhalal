import * as z from "zod"

export const LoginSchema = z.object({
  phoneNumber: z
    .string("أدخل رقم هاتف صحيح")
    .trim()
    .min(1, "أدخل رقم الهاتف")
    .max(12, "رقم الهاتف يجب الا يتعدا 12 جزء")
    .regex(/^\d+$/, "استخدم الأرقام فقط")
    .startsWith("07", "رقم الهاتف يجب أن يبدأ بـ 07"),
})

export type LoginSchemaInput = z.infer<typeof LoginSchema>

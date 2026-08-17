import * as z from "zod"

export const LoginSchema = z.object({
  phoneNumber: z
    .string("أدخل رقم هاتف صحيح")
    .trim()
    .length(11, "رقم الهاتف يجب أن يتكون من 11 رقم")
    .regex(/^\d+$/, "استخدم الأرقام فقط")
    .startsWith("07", "رقم الهاتف يجب أن يبدأ بـ 07"),
})

export type LoginSchemaInput = z.infer<typeof LoginSchema>

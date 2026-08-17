import { USER_TYPES } from "@repo/constants"
import * as z from "zod"

export type SignupAccountType = (typeof USER_TYPES)[number]

export const signupAccountTypeLabels: Record<SignupAccountType, string> = {
  buyer: "مشتري",
  seller: "بائع",
  both: "مشتري وبائع",
}

export const signupAccountTypeOptions = USER_TYPES.map((value) => ({
  value,
  label: signupAccountTypeLabels[value],
}))

export const signupSchema = z.object({
  phoneNumber: z
    .string("أدخل رقم هاتف صحيح")
    .trim()
    .length(11, "رقم الهاتف يجب أن يتكون من 11 رقم")
    .regex(/^\d+$/, "استخدم الأرقام فقط")
    .startsWith("07", "رقم الهاتف يجب أن يبدأ بـ 07"),
  firstName: z
    .string()
    .trim()
    .min(1, "الاسم الأول مطلوب")
    .max(100, "الاسم الأول طويل جداً"),
  lastName: z
    .string()
    .trim()
    .min(1, "اسم العائلة مطلوب")
    .max(100, "اسم العائلة طويل جداً"),
  state: z
    .string()
    .trim()
    .min(1, "المحافظة مطلوبة")
    .max(100, "اسم المحافظة طويل جداً"),
  type: z.enum(USER_TYPES, {
    error: "اختر نوع الحساب",
  }),
})

export type SignupSchemaInput = z.input<typeof signupSchema>
export type SignupSchemaOutput = z.output<typeof signupSchema>

import * as z from "zod"

export const signupAccountTypes = ["buyer", "seller", "both"] as const

export type SignupAccountType = (typeof signupAccountTypes)[number]

export const signupAccountTypeLabels: Record<SignupAccountType, string> = {
  buyer: "مشتري",
  seller: "بائع",
  both: "مشتري وبائع",
}

export const signupAccountTypeOptions = signupAccountTypes.map((value) => ({
  value,
  label: signupAccountTypeLabels[value],
}))

export const signupSchema = z.object({
  image: z.url("صورة الملف الشخصي مطلوبة"),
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
  type: z.enum(signupAccountTypes, {
    error: "اختر نوع الحساب",
  }),
})

export type SignupSchemaInput = z.input<typeof signupSchema>
export type SignupSchemaOutput = z.output<typeof signupSchema>

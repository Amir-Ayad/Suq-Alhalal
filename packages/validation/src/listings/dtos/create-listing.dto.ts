import { IRAQI_ANIMAL_IDS, LIVESTOCK_PURPOSE_IDS } from "@repo/constants"
import { z } from "zod"

const priceSchema = z
  .string({ error: "السعر مطلوب" })
  .trim()
  .min(1, "السعر مطلوب")
  .regex(
    /^(?:0|[1-9]\d{0,8})(?:\.\d{1,2})?$/,
    "السعر غير صالح، يجب ألا يتجاوز 9 أرقام قبل الفاصلة ورقمين بعدها"
  )
  .refine((price) => Number(price) > 0, "يجب أن يكون السعر أكبر من صفر")

export const createListingSchema = z.object({
  title: z
    .string({ error: "العنوان مطلوب" })
    .trim()
    .min(1, "العنوان مطلوب")
    .max(100, "يجب ألا يتجاوز العنوان 100 حرف"),

  description: z.string({ error: "الوصف مطلوب" }).trim().min(1, "الوصف مطلوب"),

  price: priceSchema,

  animalType: z.enum(IRAQI_ANIMAL_IDS, {
    error: "نوع الحيوان غير صالح",
  }),

  animalAge: z
    .string({ error: "عمر الحيوان مطلوب" })
    .trim()
    .min(1, "عمر الحيوان مطلوب")
    .max(25, "يجب ألا يتجاوز عمر الحيوان 25 حرفاً"),

  state: z
    .string({ error: "المحافظة مطلوبة" })
    .trim()
    .min(1, "المحافظة مطلوبة")
    .max(50, "يجب ألا يتجاوز اسم المحافظة 50 حرفاً"),

  intendedUse: z.enum(LIVESTOCK_PURPOSE_IDS, {
    error: "الغرض من الحيوان غير صالح",
  }),

  whatsappPhoneNo: z
    .string({ error: "رقم الواتساب مطلوب" })
    .trim()
    .min(1, "رقم الواتساب مطلوب")
    .max(20, "رقم الواتساب طويل جداً")
    .regex(/^(?:\+964|0)7[3-9]\d{8}$/, "رقم الواتساب العراقي غير صالح"),
})

export const updateListingSchema = createListingSchema.partial()
export type UpdateListingInput = z.infer<typeof updateListingSchema>
export type CreateListingInput = z.infer<typeof createListingSchema>

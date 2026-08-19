import type { ListingDetails } from "@/components/listing-details-dialog"

export const favoriteListings: ListingDetails[] = [
  {
    id: "favorite-cow",
    title: "عجل هولندي حليب عالي الإنتاج",
    location: "بابل",
    publishedAt: "منذ 7 أيام",
    price: "2,100,000 دينار",
    image:
      "https://images.unsplash.com/photo-1500595046743-cd271d694d30?auto=format&fit=crop&w=900&q=82",
    photoCount: 3,
    isVerified: true,
    description:
      "عجل هولندي أصيل بصحة ممتازة وإنتاج حليب وفير، متابع بيطرياً بصورة منتظمة وجاهز للنقل.",
    attributes: [
      { label: "النوع", value: "أبقار" },
      { label: "العمر", value: "سنتان" },
      { label: "الغرض", value: "حليب" },
      { label: "الحالة", value: "موثق" },
    ],
    seller: {
      name: "بائع من بابل",
      phone: "0770 123 4567",
      initials: "ب",
    },
  },
  {
    id: "favorite-sheep",
    title: "خروف عواسي سمين جاهز للتضحية",
    location: "كربلاء",
    publishedAt: "منذ 3 أيام",
    price: "650,000 دينار",
    image:
      "https://images.unsplash.com/photo-1484557985045-edf25e08da73?auto=format&fit=crop&w=900&q=82",
    photoCount: 2,
    isVerified: true,
    description:
      "خروف عواسي بصحة جيدة ووزن ممتاز، تغذية طبيعية ومتابعة مستمرة، مناسب للتربية أو التضحية.",
    attributes: [
      { label: "النوع", value: "أغنام" },
      { label: "العمر", value: "18 شهراً" },
      { label: "الغرض", value: "تضحية" },
      { label: "الحالة", value: "ممتازة" },
    ],
    seller: {
      name: "بائع من كربلاء",
      phone: "0781 234 5678",
      initials: "ك",
    },
  },
]

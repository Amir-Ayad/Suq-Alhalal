import type { ManagedListing } from "../components"

export const myListings: ManagedListing[] = [
  {
    id: "my-listing-cow",
    title: "عجل هولندي حليب عالي الإنتاج",
    location: "بابل",
    publishedAt: "منذ 7 أيام",
    price: "2,100,000 دينار",
    image:
      "https://images.unsplash.com/photo-1500595046743-cd271d694d30?auto=format&fit=crop&w=900&q=82",
    photoCount: 3,
    isVerified: true,
    isOwnedByCurrentUser: true,
    status: "active",
    views: 148,
    messages: 6,
    description:
      "عجل هولندي أصيل بصحة ممتازة وإنتاج حليب وفير، متابع بيطرياً بصورة منتظمة وجاهز للنقل.",
    attributes: [
      { label: "النوع", value: "أبقار" },
      { label: "العمر", value: "سنتان" },
      { label: "الغرض", value: "حليب" },
      { label: "الحالة", value: "موثق" },
    ],
    seller: {
      name: "مستخدم سوق الحلال",
      phone: "0770 123 4567",
      initials: "س",
    },
  },
  {
    id: "my-listing-bull",
    title: "ثور تسمين وزن ثقيل",
    location: "بغداد",
    publishedAt: "منذ 12 يوماً",
    price: "3,200,000 دينار",
    image:
      "https://images.unsplash.com/photo-1570042225831-d98fa7577f1e?auto=format&fit=crop&w=900&q=82",
    photoCount: 4,
    isVerified: true,
    isOwnedByCurrentUser: true,
    status: "active",
    views: 96,
    messages: 3,
    description:
      "ثور تسمين قوي وهادئ بوزن ممتاز وتغذية منتظمة، حالته الصحية جيدة وجاهز للمعاينة.",
    attributes: [
      { label: "النوع", value: "أبقار" },
      { label: "العمر", value: "3 سنوات" },
      { label: "الغرض", value: "تسمين" },
      { label: "الحالة", value: "ممتازة" },
    ],
    seller: {
      name: "مستخدم سوق الحلال",
      phone: "0770 123 4567",
      initials: "س",
    },
  },
]

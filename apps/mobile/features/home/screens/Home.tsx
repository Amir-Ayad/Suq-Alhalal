import { useListingDetailsDialog } from "@/components/listing-details-dialog"
import { ScrollView, View } from "react-native"
import {
  CategoryFilters,
  Header,
  ListingsGrid,
  SearchBar,
  SellCta,
  type Category,
  type Listing,
} from "../components"

const categories: Category[] = [
  { id: "all", label: "الكل", isSelected: true },
  { id: "cattle", label: "أبقار", emoji: "🐄" },
  { id: "sheep", label: "أغنام", emoji: "🐑" },
  { id: "buffalo", label: "جاموس", emoji: "🐃" },
  { id: "camels", label: "إبل", emoji: "🐪" },
  { id: "goats", label: "ماعز", emoji: "🐐" },
]

const listings: Listing[] = [
  {
    id: "1",
    title: "عجل هولندي حليب عالي الإنتاج",
    location: "بابل",
    price: "2,100,000 دينار",
    image:
      "https://images.unsplash.com/photo-1500595046743-cd271d694d30?auto=format&fit=crop&w=900&q=82",
    photoCount: 2,
    isVerified: true,
    publishedAt: "منذ 7 أيام",
    description:
      "عجل هولندي أصيل بصحة ممتازة وإنتاج حليب وفير، متابع بيطرياً بصورة منتظمة وجاهز للنقل.",
    attributes: [
      { label: "النوع", value: "أبقار" },
      { label: "العمر", value: "سنتان" },
      { label: "الغرض", value: "حليب" },
      { label: "الحالة", value: "موثق" },
    ],
    seller: { name: "بائع من بابل", phone: "0770 123 4567", initials: "ب" },
  },
  {
    id: "2",
    title: "خروف عواسي سمين جاهز للتضحية",
    location: "كربلاء",
    price: "650,000 دينار",
    image:
      "https://images.unsplash.com/photo-1484557985045-edf25e08da73?auto=format&fit=crop&w=900&q=82",
    photoCount: 2,
    isVerified: true,
    publishedAt: "منذ 3 أيام",
    description:
      "خروف عواسي بصحة جيدة ووزن ممتاز، تغذية طبيعية ومتابعة مستمرة، مناسب للتربية أو التضحية.",
    attributes: [
      { label: "النوع", value: "أغنام" },
      { label: "العمر", value: "18 شهراً" },
      { label: "الغرض", value: "تضحية" },
      { label: "الحالة", value: "ممتازة" },
    ],
    seller: { name: "بائع من كربلاء", phone: "0781 234 5678", initials: "ك" },
  },
  {
    id: "3",
    title: "جاموسة حلابة إنتاج وفير",
    location: "ذي قار",
    price: "1,800,000 دينار",
    image: "https://unsplash.com/photos/lpyFnFxK4DI/download?force=true&w=900",
    photoCount: 4,
    isVerified: true,
    publishedAt: "منذ يومين",
    description:
      "جاموسة حلابة هادئة بإنتاج يومي وفير، حالتها الصحية ممتازة وفحوصاتها مكتملة.",
    attributes: [
      { label: "النوع", value: "جاموس" },
      { label: "العمر", value: "4 سنوات" },
      { label: "الغرض", value: "حليب" },
      { label: "الحالة", value: "ممتازة" },
    ],
    seller: { name: "بائع من ذي قار", phone: "0782 345 6789", initials: "ذ" },
  },
  {
    id: "4",
    title: "ناقة نجيبة للتربية",
    location: "الأنبار",
    price: "4,200,000 دينار",
    image: "https://unsplash.com/photos/B-rnDwqZ_g8/download?force=true&w=900",
    photoCount: 3,
    isVerified: true,
    publishedAt: "منذ 5 أيام",
    description: "ناقة نجيبة هادئة ومناسبة للتربية، بصحة جيدة ومعروفة السلالة.",
    attributes: [
      { label: "النوع", value: "إبل" },
      { label: "العمر", value: "5 سنوات" },
      { label: "الغرض", value: "تربية" },
      { label: "الحالة", value: "جيدة" },
    ],
    seller: { name: "بائع من الأنبار", phone: "0783 456 7890", initials: "أ" },
  },
  {
    id: "5",
    title: "بقرة فريزيان أصيلة",
    location: "بغداد",
    price: "2,650,000 دينار",
    image:
      "https://images.unsplash.com/photo-1570042225831-d98fa7577f1e?auto=format&fit=crop&w=900&q=82",
    photoCount: 5,
    isPromoted: true,
    publishedAt: "اليوم",
    description:
      "بقرة فريزيان أصيلة بإنتاج منتظم وصحة ممتازة، إعلان ممول من بائع موثوق.",
    attributes: [
      { label: "النوع", value: "أبقار" },
      { label: "العمر", value: "3 سنوات" },
      { label: "الغرض", value: "حليب" },
      { label: "الحالة", value: "ممتازة" },
    ],
    seller: { name: "بائع من بغداد", phone: "0771 567 8901", initials: "ب" },
  },
  {
    id: "6",
    title: "ماعز شامي هادئ وصحي",
    location: "الموصل",
    price: "520,000 دينار",
    image: "https://unsplash.com/photos/pnyMoWUhiSs/download?force=true&w=900",
    photoCount: 3,
    isVerified: true,
    publishedAt: "منذ 4 أيام",
    description:
      "ماعز شامي هادئ وصحي، مناسب للتربية وإنتاج الحليب ومتابع بيطرياً.",
    attributes: [
      { label: "النوع", value: "ماعز" },
      { label: "العمر", value: "سنتان" },
      { label: "الغرض", value: "تربية" },
      { label: "الحالة", value: "جيدة" },
    ],
    seller: { name: "بائع من الموصل", phone: "0750 678 9012", initials: "م" },
  },
]

export const HomeScreen = () => {
  const { openListing } = useListingDetailsDialog()

  return (
    <View className="bg-background flex-1">
      <Header />

      <View className="bg-background gap-4 px-4 pb-4 pt-1">
        <SearchBar />
        <SellCta />
        <CategoryFilters categories={categories} />
      </View>

      <ScrollView
        className="flex-1"
        contentContainerStyle={{ paddingBottom: 112 }}
        showsVerticalScrollIndicator={false}
      >
        <View className="gap-4 px-4 pb-5 pt-1">
          <ListingsGrid listings={listings} onListingPress={openListing} />
        </View>
      </ScrollView>
    </View>
  )
}

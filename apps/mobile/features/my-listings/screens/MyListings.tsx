import { useListingDetailsDialog } from "@/components/listing-details-dialog"
import {
  BarChart3Icon,
  CircleCheckIcon,
  MessageCircleMoreIcon,
} from "lucide-react-native"
import { ScrollView, Text, View } from "react-native"
import { MyListingCard, MyListingsHeader } from "../components"
import { myListings } from "../data/my-listings"

const summary = [
  { id: "active", label: "نشط", value: "2", icon: CircleCheckIcon },
  { id: "views", label: "مشاهدة", value: "244", icon: BarChart3Icon },
  { id: "messages", label: "رسائل", value: "9", icon: MessageCircleMoreIcon },
]

export const MyListingsScreen = () => {
  const { openListing } = useListingDetailsDialog()

  return (
    <View className="flex-1 bg-background">
      <MyListingsHeader />

      <ScrollView
        className="flex-1"
        contentContainerStyle={{ paddingBottom: 112 }}
        showsVerticalScrollIndicator={false}
      >
        <View className="px-4 pt-3">
          <View className="flex-row overflow-hidden rounded-2xl bg-secondary/40">
            {summary.map(({ id, label, value, icon: Icon }, index) => (
              <View
                key={id}
                className={`flex-1 items-center gap-1 py-4 ${
                  index < summary.length - 1 ? "border-l border-border" : ""
                }`}
              >
                <Icon size={16} color="#4F6C4E" />
                <Text className="text-lg font-bold text-foreground">
                  {value}
                </Text>
                <Text className="text-xs text-muted-foreground">{label}</Text>
              </View>
            ))}
          </View>

          <View className="mt-6 mb-3 flex-row items-center justify-between">
            <Text className="text-lg font-bold text-foreground">
              الإعلانات النشطة
            </Text>
            <Text className="text-xs text-muted-foreground">
              {myListings.length} إعلانات
            </Text>
          </View>

          <View className="gap-3">
            {myListings.map((listing) => (
              <MyListingCard
                key={listing.id}
                listing={listing}
                onPress={() => openListing(listing)}
              />
            ))}
          </View>
        </View>
      </ScrollView>
    </View>
  )
}

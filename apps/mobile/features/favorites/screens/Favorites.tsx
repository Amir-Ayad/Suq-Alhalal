import { useListingDetailsDialog } from "@/components/listing-details-dialog"
import { EyeIcon } from "lucide-react-native"
import { ScrollView, Text, View } from "react-native"
import { FavoriteListingCard, FavoritesHeader } from "../components"
import { favoriteListings } from "../data/favorite-listings"

export const FavoritesScreen = () => {
  const { openListing } = useListingDetailsDialog()

  return (
    <View className="bg-background flex-1">
      <FavoritesHeader />
      <ScrollView
        className="flex-1"
        contentContainerStyle={{ paddingBottom: 112 }}
        showsVerticalScrollIndicator={false}
      >
        <View className="px-4 pt-3">
          <View className="flex-row items-center justify-between">
            <View>
              <Text className="text-foreground text-lg font-bold">
                إعلاناتك المحفوظة
              </Text>
              <Text className="text-muted-foreground mt-0.5 text-xs">
                قارن بينها وتواصل مع البائع المناسب
              </Text>
            </View>
            <View className="bg-secondary min-w-9 items-center rounded-full px-3 py-1.5">
              <Text className="text-muted-foreground font-bold">
                {favoriteListings.length}
              </Text>
            </View>
          </View>

          <View className="mt-5 flex-row flex-wrap justify-between gap-y-3">
            {favoriteListings.map((listing) => (
              <FavoriteListingCard
                key={listing.id}
                listing={listing}
                onPress={() => openListing(listing)}
              />
            ))}
          </View>

          <View className="bg-secondary/40 mt-5 flex-row items-center gap-2 rounded-2xl px-4 py-3">
            <EyeIcon size={16} color="#4F6C4E" />
            <Text className="text-muted-foreground flex-1 text-xs leading-5">
              اضغط على أي إعلان لعرض التفاصيل الكاملة ومعلومات البائع.
            </Text>
          </View>
        </View>
      </ScrollView>
    </View>
  )
}

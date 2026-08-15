import { View } from "react-native"
import { ListingCard, type Listing } from "./listing-card"

type ListingsGridProps = {
  listings: Listing[]
  onPostPress?: (listing: Listing) => void
}

export const ListingsGrid = ({ listings, onPostPress }: ListingsGridProps) => {
  return (
    <View className="flex-row flex-wrap justify-between gap-y-3">
      {listings.map((listing) => (
        <ListingCard
          key={listing.id}
          listing={listing}
          onPress={onPostPress ? () => onPostPress(listing) : undefined}
        />
      ))}
    </View>
  )
}

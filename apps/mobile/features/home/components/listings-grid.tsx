import { Listing } from "@repo/types"
import { View } from "react-native"
import { ListingCard } from "./listing-card"

type ListingsGridProps = {
  listings: Listing[]
  onListingPress?: (listing: Listing) => void
}

export const ListingsGrid = ({
  listings,
  onListingPress,
}: ListingsGridProps) => {
  return (
    <View className="flex-row flex-wrap justify-between gap-y-3">
      {listings.map((listing) => (
        <ListingCard
          key={listing.id}
          listing={listing}
          onPress={onListingPress ? () => onListingPress(listing) : undefined}
        />
      ))}
    </View>
  )
}

import { useListingDetailsDialog } from "@/components/listing-details-dialog"
import { ListingCard } from "@/features/home"
import { api } from "@/lib/api"
import type { Listing } from "@repo/types"
import { ThemesLightColorPrimary } from "@repo/ui/native"
import { useQuery } from "@tanstack/react-query"
import { useMemo } from "react"
import { FlatList, RefreshControl, View } from "react-native"
import { useSafeAreaInsets } from "react-native-safe-area-context"
import {
  FavoritesEmptyState,
  FavoritesHeader,
  FavoritesListHeader,
} from "../components"

export const FavoritesScreen = () => {
  const favoritesQuery = useQuery(api.favorites.getAllQueryOptions())
  const { openListing } = useListingDetailsDialog()
  const { bottom } = useSafeAreaInsets()

  const listings = useMemo(
    () =>
      favoritesQuery.data?.payload.map(
        ({ listing }) => ({ ...listing, isFavorite: true }) satisfies Listing
      ) ?? [],
    [favoritesQuery.data]
  )

  return (
    <View className="bg-background flex-1">
      <FavoritesHeader />

      <FlatList
        className="flex-1"
        data={listings}
        numColumns={2}
        keyExtractor={(listing) => listing.id}
        renderItem={({ item }) => (
          <View style={{ width: "48.5%" }}>
            <ListingCard listing={item} onPress={() => openListing(item)} />
          </View>
        )}
        columnWrapperStyle={{ justifyContent: "space-between" }}
        ItemSeparatorComponent={ListSeparator}
        ListHeaderComponent={<FavoritesListHeader count={listings.length} />}
        ListEmptyComponent={
          <FavoritesEmptyState
            isPending={favoritesQuery.isPending}
            error={favoritesQuery.error}
            onRetry={() => void favoritesQuery.refetch()}
          />
        }
        contentContainerStyle={{
          paddingHorizontal: 16,
          paddingTop: 12,
          paddingBottom: Math.max(bottom, 16),
        }}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={favoritesQuery.isRefetching}
            onRefresh={() => void favoritesQuery.refetch()}
            colors={[ThemesLightColorPrimary]}
            tintColor={ThemesLightColorPrimary}
          />
        }
      />
    </View>
  )
}

const ListSeparator = () => <View className="h-3" />

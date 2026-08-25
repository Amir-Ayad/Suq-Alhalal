import { useListingDetailsDialog } from "@/components/listing-details-dialog"
import { ListingCard } from "@/features/home"
import { api } from "@/lib/api"
import { apiQueryKeys } from "@repo/api-client"
import type { Listing } from "@repo/types"
import { ThemesLightColorPrimary } from "@repo/ui/native"
import {
  useInfiniteQuery,
  useMutation,
  useQueryClient,
} from "@tanstack/react-query"
import { Alert, FlatList, RefreshControl, View } from "react-native"
import { useSafeAreaInsets } from "react-native-safe-area-context"
import {
  MyListingsEmptyState,
  MyListingsFooter,
  MyListingsHeader,
  MyListingsListHeader,
} from "../components"

const PAGE_SIZE = 20

export const MyListingsScreen = () => {
  const { openListing } = useListingDetailsDialog()
  const { bottom } = useSafeAreaInsets()
  const queryClient = useQueryClient()

  const myListingsQuery = useInfiniteQuery({
    queryKey: apiQueryKeys.listings.mineInfinite(),
    initialPageParam: 1,
    queryFn: ({ pageParam }) =>
      api.listings.getMine({ page: pageParam, limit: PAGE_SIZE }),
    getNextPageParam: (lastPage) => {
      const { page, totalPages } = lastPage.pagination
      return page < totalPages ? page + 1 : undefined
    },
  })

  const listings =
    myListingsQuery.data?.pages.flatMap((page) => page.payload) ?? []
  const totalListings =
    myListingsQuery.data?.pages[0]?.pagination.total ?? listings.length

  const deleteListingMutation = useMutation({
    ...api.listings.deleteMutationOptions(),
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: apiQueryKeys.listings.all,
      })
    },
    onError: (error) => {
      Alert.alert(
        "تعذر حذف الإعلان",
        error instanceof Error ? error.message : "يرجى المحاولة مرة أخرى"
      )
    },
  })

  const confirmDelete = (listing: Listing) => {
    Alert.alert(
      "حذف الإعلان",
      `هل تريد حذف «${listing.title}»؟ لا يمكن التراجع عن هذا الإجراء.`,
      [
        { text: "إلغاء", style: "cancel" },
        {
          text: "حذف",
          style: "destructive",
          onPress: () => deleteListingMutation.mutate(listing.id),
        },
      ]
    )
  }

  const loadNextPage = () => {
    if (myListingsQuery.hasNextPage && !myListingsQuery.isFetchingNextPage) {
      void myListingsQuery.fetchNextPage()
    }
  }

  return (
    <View className="flex-1 bg-background">
      <MyListingsHeader />

      <FlatList
        className="flex-1"
        data={listings}
        numColumns={2}
        keyExtractor={(listing) => listing.id}
        renderItem={({ item }) => (
          <View style={{ width: "48.5%" }}>
            <ListingCard
              listing={item}
              action="delete"
              isDeleting={
                deleteListingMutation.isPending &&
                deleteListingMutation.variables === item.id
              }
              onDelete={() => confirmDelete(item)}
              onPress={() => openListing(item)}
            />
          </View>
        )}
        columnWrapperStyle={{ justifyContent: "space-between" }}
        ItemSeparatorComponent={ListSeparator}
        ListHeaderComponent={<MyListingsListHeader count={totalListings} />}
        ListEmptyComponent={
          <MyListingsEmptyState
            isPending={myListingsQuery.isPending}
            error={myListingsQuery.error}
            onRetry={() => void myListingsQuery.refetch()}
          />
        }
        ListFooterComponent={
          <MyListingsFooter
            isFetching={myListingsQuery.isFetchingNextPage}
            hasError={myListingsQuery.isFetchNextPageError}
            onRetry={() => void myListingsQuery.fetchNextPage()}
          />
        }
        contentContainerStyle={{
          paddingHorizontal: 16,
          paddingTop: 12,
          paddingBottom: Math.max(bottom, 16),
        }}
        showsVerticalScrollIndicator={false}
        onEndReached={loadNextPage}
        onEndReachedThreshold={0.4}
        refreshControl={
          <RefreshControl
            refreshing={
              myListingsQuery.isRefetching &&
              !myListingsQuery.isFetchingNextPage
            }
            onRefresh={() => void myListingsQuery.refetch()}
            colors={[ThemesLightColorPrimary]}
            tintColor={ThemesLightColorPrimary}
          />
        }
      />
    </View>
  )
}

const ListSeparator = () => <View className="h-3" />

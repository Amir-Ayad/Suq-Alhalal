import { useListingDetailsDialog } from "@/components/listing-details-dialog"
import { api } from "@/lib/api"
import { IRAQI_LIVESTOCK_ANIMALS, type IraqiAnimalId } from "@repo/constants"
import { useDebounce } from "@repo/ui/hooks/useDebounce"
import { ThemesLightColorPrimary } from "@repo/ui/native"
import { Input } from "@repo/ui/native-ui"
import { useInfiniteQuery } from "@tanstack/react-query"
import { SearchIcon } from "lucide-react-native"
import { useEffect, useState } from "react"
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  RefreshControl,
  Text,
  View,
} from "react-native"
import { useSafeAreaInsets } from "react-native-safe-area-context"
import { CategoryFilters, Header, ListingCard, SellCta } from "../components"

const PAGE_SIZE = 20

export const HomeScreen = () => {
  const [search, setSearch] = useState("")
  const [isRefreshing, setIsRefreshing] = useState(false)
  const [activeCategory, setActiveCategory] = useState<IraqiAnimalId | "all">(
    "all"
  )
  const debouncedSearch = useDebounce(search.trim(), 300)
  const animalType = activeCategory === "all" ? undefined : activeCategory
  const { bottom } = useSafeAreaInsets()
  const { openListing } = useListingDetailsDialog()

  const listingsQuery = useInfiniteQuery({
    queryKey: ["listings", "infinite", { search: debouncedSearch, animalType }],
    initialPageParam: 1,
    queryFn: ({ pageParam }) =>
      api.listings.getAll({
        page: pageParam,
        limit: PAGE_SIZE,
        ...(debouncedSearch ? { search: debouncedSearch } : {}),
        ...(animalType ? { animalType } : {}),
      }),
    getNextPageParam: (lastPage) => {
      const { page, totalPages } = lastPage.pagination
      return page < totalPages ? page + 1 : undefined
    },
  })

  useEffect(() => {
    setIsRefreshing(listingsQuery.isPending)
  }, [listingsQuery.isPending])

  const listings =
    listingsQuery.data?.pages.flatMap((page) => page.payload) ?? []

  const loadNextPage = () => {
    if (listingsQuery.hasNextPage && !listingsQuery.isFetchingNextPage) {
      void listingsQuery.fetchNextPage()
    }
  }

  return (
    <View className="bg-background flex-1">
      <Header />
      <View className="bg-background gap-4 px-4 pt-1">
        <Input
          placeholder="بحث..."
          icon={SearchIcon}
          iconPosition="left"
          inputMode="search"
          enterKeyHint="search"
          autoComplete="off"
          importantForAutofill="no"
          autoCorrect
          autoCapitalize="none"
          clearButtonMode="while-editing"
          enablesReturnKeyAutomatically
          submitBehavior="blurAndSubmit"
          accessibilityLabel="بحث"
          onChangeText={setSearch}
          value={search}
        />
        <SellCta />
        <CategoryFilters
          categories={IRAQI_LIVESTOCK_ANIMALS}
          setSelectedCategory={setActiveCategory}
          activeCategory={activeCategory}
        />
      </View>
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
        ListEmptyComponent={
          <ListingsEmptyState
            isPending={listingsQuery.isPending}
            error={listingsQuery.error}
            onRetry={() => void listingsQuery.refetch()}
          />
        }
        ListFooterComponent={
          <ListingsFooter
            isFetching={listingsQuery.isFetchingNextPage}
            hasError={listingsQuery.isFetchNextPageError}
            onRetry={() => void listingsQuery.fetchNextPage()}
          />
        }
        contentContainerStyle={{
          paddingHorizontal: 16,
          paddingTop: 12,
          paddingBottom: Math.max(bottom, 16),
        }}
        keyboardShouldPersistTaps="handled"
        onEndReached={loadNextPage}
        onEndReachedThreshold={0.4}
        refreshControl={
          <RefreshControl
            refreshing={isRefreshing}
            onRefresh={() => void listingsQuery.refetch()}
            colors={[ThemesLightColorPrimary]}
            tintColor={ThemesLightColorPrimary}
          />
        }
      />
    </View>
  )
}

const ListSeparator = () => <View className="h-3" />

type ListingsEmptyStateProps = {
  isPending: boolean
  error: Error | null
  onRetry: () => void
}

const ListingsEmptyState = ({
  isPending,
  error,
  onRetry,
}: ListingsEmptyStateProps) => {
  if (isPending) {
    return <ActivityIndicator color={ThemesLightColorPrimary} />
  }

  if (error) {
    return (
      <View className="items-center gap-3 py-8">
        <Text className="text-destructive text-center">{error.message}</Text>
        <Pressable
          accessibilityRole="button"
          onPress={onRetry}
          className="bg-primary rounded-xl px-5 py-3"
        >
          <Text className="text-primary-foreground font-bold">
            إعادة المحاولة
          </Text>
        </Pressable>
      </View>
    )
  }

  return (
    <Text className="text-muted-foreground py-8 text-center">
      لا توجد إعلانات مطابقة
    </Text>
  )
}

type ListingsFooterProps = {
  isFetching: boolean
  hasError: boolean
  onRetry: () => void
}

const ListingsFooter = ({
  isFetching,
  hasError,
  onRetry,
}: ListingsFooterProps) => {
  if (isFetching) {
    return (
      <View className="py-5">
        <ActivityIndicator color={ThemesLightColorPrimary} />
      </View>
    )
  }

  if (hasError) {
    return (
      <Pressable
        accessibilityRole="button"
        onPress={onRetry}
        className="items-center py-5"
      >
        <Text className="text-primary font-bold">
          تعذر تحميل المزيد، حاول مجدداً
        </Text>
      </Pressable>
    )
  }

  return null
}

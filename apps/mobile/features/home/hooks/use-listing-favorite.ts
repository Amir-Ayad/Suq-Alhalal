import { api } from "@/lib/api"
import { apiQueryKeys, type PaginatedApiResponse } from "@repo/api-client"
import type { Listing } from "@repo/types"
import {
  type InfiniteData,
  useMutation,
  useQueryClient,
} from "@tanstack/react-query"
import { useCallback, useEffect, useState } from "react"
import { Alert } from "react-native"

export const useListingFavorite = (listing: Listing) => {
  const [isFavorite, setIsFavorite] = useState(Boolean(listing.isFavorite))
  const queryClient = useQueryClient()

  useEffect(() => {
    setIsFavorite(Boolean(listing.isFavorite))
  }, [listing.id, listing.isFavorite])

  const mutation = useMutation({
    mutationFn: (nextIsFavorite: boolean) =>
      nextIsFavorite
        ? api.favorites.addListing(listing.id)
        : api.favorites.delete(listing.id),
    onMutate: async (nextIsFavorite) => {
      await queryClient.cancelQueries({
        queryKey: apiQueryKeys.favorites.infinite,
      })

      const previousIsFavorite = isFavorite
      const previousListings = queryClient.getQueriesData<
        InfiniteData<PaginatedApiResponse<Listing>>
      >({ queryKey: apiQueryKeys.favorites.infinite })

      setIsFavorite(nextIsFavorite)
      queryClient.setQueriesData<InfiniteData<PaginatedApiResponse<Listing>>>(
        { queryKey: apiQueryKeys.favorites.infinite },
        (data) => {
          if (!data) {
            return data
          }

          return {
            ...data,
            pages: data.pages.map((page) => ({
              ...page,
              payload: page.payload.map((item) =>
                item.id === listing.id
                  ? { ...item, isFavorite: nextIsFavorite }
                  : item
              ),
            })),
          }
        }
      )

      return { previousIsFavorite, previousListings }
    },
    onError: (error, _nextIsFavorite, context) => {
      setIsFavorite(context?.previousIsFavorite ?? false)
      context?.previousListings.forEach(([queryKey, data]) => {
        queryClient.setQueryData(queryKey, data)
      })
      Alert.alert(
        "تعذر تحديث المفضلة",
        error instanceof Error ? error.message : "يرجى المحاولة مرة أخرى"
      )
    },
    onSettled: async () => {
      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: apiQueryKeys.listings.all,
        }),
        queryClient.invalidateQueries({
          queryKey: apiQueryKeys.favorites.all,
        }),
      ])
    },
  })

  const toggleFavorite = useCallback(() => {
    if (!mutation.isPending) {
      mutation.mutate(!isFavorite)
    }
  }, [isFavorite, mutation])

  return {
    isFavorite,
    isPending: mutation.isPending,
    toggleFavorite,
  }
}

import { livestockIcons } from "@repo/assets/livestock"
import { IRAQI_LIVESTOCK_ANIMALS, LIVESTOCK_PURPOSES } from "@repo/constants"
import type { Listing } from "@repo/types"
import { ThemesLightColorPrimary } from "@repo/ui/native"
import { CameraIcon, HeartIcon, MapPinIcon } from "lucide-react-native"
import { useCallback, useEffect, useRef } from "react"
import { Pressable, Text, View } from "react-native"
import Animated from "react-native-reanimated"
import { useListingFavorite } from "../hooks/use-listing-favorite"

const DOUBLE_TAP_DELAY = 260

type ListingCardProps = {
  listing: Listing
  onPress?: () => void
}

export const ListingCard = ({ listing, onPress }: ListingCardProps) => {
  const { isFavorite, isPending, toggleFavorite } = useListingFavorite(listing)
  const lastTap = useRef(0)
  const singleTapTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(
    () => () => {
      if (singleTapTimer.current) {
        clearTimeout(singleTapTimer.current)
      }
    },
    []
  )

  const handleFavorite = useCallback(() => {
    if (isPending) {
      return
    }

    toggleFavorite()
  }, [isPending, toggleFavorite])

  const handleCardPress = useCallback(() => {
    const now = Date.now()

    if (now - lastTap.current <= DOUBLE_TAP_DELAY) {
      if (singleTapTimer.current) {
        clearTimeout(singleTapTimer.current)
        singleTapTimer.current = null
      }
      lastTap.current = 0
      handleFavorite()
      return
    }

    lastTap.current = now
    singleTapTimer.current = setTimeout(() => {
      lastTap.current = 0
      singleTapTimer.current = null
      onPress?.()
    }, DOUBLE_TAP_DELAY)
  }, [handleFavorite, onPress])

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`عرض تفاصيل ${listing.title}`}
      accessibilityHint="اضغط مرتين لإضافته إلى المفضلة"
      onPress={handleCardPress}
      className="border-border bg-card flex-1 overflow-hidden rounded-2xl border active:opacity-90"
      style={{
        shadowColor: "#000000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: 6,
        elevation: 2,
      }}
    >
      <ListingArtwork
        listing={listing}
        isFavorite={isFavorite}
        isPending={isPending}
        onFavorite={handleFavorite}
      />
      <ListingInformation listing={listing} />
    </Pressable>
  )
}

type ListingArtworkProps = {
  listing: Listing
  isFavorite: boolean
  isPending: boolean
  onFavorite: () => void
}

const ListingArtwork = ({
  listing,
  isFavorite,
  isPending,
  onFavorite,
}: ListingArtworkProps) => {
  const Icon = livestockIcons[listing.animalType]
  const animal = IRAQI_LIVESTOCK_ANIMALS.find(
    ({ id }) => id === listing.animalType
  )

  return (
    <View className="bg-secondary relative h-32 items-center justify-center gap-2">
      <Animated.View className="absolute end-2 top-2 z-10">
        <Pressable
          disabled={isPending}
          accessibilityRole="button"
          accessibilityLabel={
            isFavorite ? "إزالة من المفضلة" : "إضافة إلى المفضلة"
          }
          accessibilityState={{ selected: isFavorite, busy: isPending }}
          onPress={(event) => {
            event.stopPropagation()
            onFavorite()
          }}
          className="border-border bg-background h-9 w-9 items-center justify-center rounded-full border"
        >
          <HeartIcon
            size={18}
            color="#B42318"
            fill={isFavorite ? "#B42318" : "transparent"}
          />
        </Pressable>
      </Animated.View>

      <Icon size={56} color={ThemesLightColorPrimary} />
      <Text className="text-secondary-foreground text-xs font-bold">
        {animal?.nameAr}
      </Text>

      {listing.attachments ? (
        <View className="absolute bottom-2 end-2 flex-row items-center gap-1 rounded-full bg-black/60 px-2 py-1">
          <CameraIcon size={11} color="#FFFFFF" />
          <Text className="text-[10px] font-bold text-white">صور</Text>
        </View>
      ) : null}
    </View>
  )
}

const ListingInformation = ({ listing }: { listing: Listing }) => {
  const purpose = LIVESTOCK_PURPOSES.find(
    ({ id }) => id === listing.intendedUse
  )

  return (
    <View className="min-h-36 gap-2 p-3">
      <Text
        className="text-card-foreground min-h-10 text-sm font-bold leading-5"
        numberOfLines={2}
      >
        {listing.title}
      </Text>

      <View className="flex-row items-center gap-1">
        <MapPinIcon size={12} color="#B42318" />
        <Text
          className="text-muted-foreground flex-1 text-xs"
          numberOfLines={1}
        >
          {listing.state}
        </Text>
      </View>

      <Text className="text-muted-foreground text-xs" numberOfLines={1}>
        {listing.animalAge} · {purpose?.labelAr}
      </Text>

      <Text className="text-money mt-auto text-base font-bold">
        {listing.price} د.ع
      </Text>
    </View>
  )
}

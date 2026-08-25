import { livestockIcons } from "@repo/assets/livestock"
import { IRAQI_LIVESTOCK_ANIMALS, LIVESTOCK_PURPOSES } from "@repo/constants"
import type { Listing } from "@repo/types"
import {
  ThemesLightColorDestructive,
  ThemesLightColorPrimary,
} from "@repo/ui/native"
import { formatCompactArabicNumber } from "@repo/utils/number"
import {
  CameraIcon,
  HeartIcon,
  MapPinIcon,
  Trash2Icon,
} from "lucide-react-native"
import { type ReactNode, useCallback } from "react"
import { ActivityIndicator, Pressable, Text, View } from "react-native"
import Animated from "react-native-reanimated"
import { useListingFavorite } from "../hooks/use-listing-favorite"

type ListingCardProps = {
  listing: Listing
  onPress?: () => void
  action?: "favorite" | "delete"
  isDeleting?: boolean
  onDelete?: () => void
}

export const ListingCard = ({
  listing,
  onPress,
  action = "favorite",
  isDeleting = false,
  onDelete,
}: ListingCardProps) => {
  const cardAction =
    action === "delete" ? (
      <DeleteListingAction isPending={isDeleting} onDelete={onDelete} />
    ) : (
      <FavoriteListingAction listing={listing} />
    )

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`عرض تفاصيل ${listing.title}`}
      onPress={onPress}
      className="flex-1 overflow-hidden rounded-2xl border border-border bg-card active:opacity-90"
      style={{
        shadowColor: "#000000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: 6,
        elevation: 2,
      }}
    >
      <ListingArtwork listing={listing} action={cardAction} />
      <ListingInformation listing={listing} />
    </Pressable>
  )
}

const FavoriteListingAction = ({ listing }: { listing: Listing }) => {
  const { isFavorite, isPending, toggleFavorite } = useListingFavorite(listing)

  const handleFavorite = useCallback(() => {
    if (isPending) {
      return
    }

    toggleFavorite()
  }, [isPending, toggleFavorite])

  return (
    <Animated.View>
      <Pressable
        disabled={isPending}
        accessibilityRole="button"
        accessibilityLabel={
          isFavorite ? "إزالة من المفضلة" : "إضافة إلى المفضلة"
        }
        accessibilityState={{ selected: isFavorite, busy: isPending }}
        onPress={(event) => {
          event.stopPropagation()
          handleFavorite()
        }}
        className="h-9 w-9 items-center justify-center rounded-full border border-border bg-background"
      >
        <HeartIcon
          size={18}
          color={ThemesLightColorDestructive}
          fill={isFavorite ? ThemesLightColorDestructive : "transparent"}
        />
      </Pressable>
    </Animated.View>
  )
}

type DeleteListingActionProps = {
  isPending: boolean
  onDelete?: () => void
}

const DeleteListingAction = ({
  isPending,
  onDelete,
}: DeleteListingActionProps) => (
  <Pressable
    disabled={isPending || !onDelete}
    accessibilityRole="button"
    accessibilityLabel="حذف الإعلان"
    accessibilityState={{ disabled: isPending || !onDelete, busy: isPending }}
    onPress={(event) => {
      event.stopPropagation()
      onDelete?.()
    }}
    className="h-9 w-9 items-center justify-center rounded-full border border-destructive/20 bg-background active:bg-destructive/10 disabled:opacity-60"
  >
    {isPending ? (
      <ActivityIndicator size="small" color={ThemesLightColorDestructive} />
    ) : (
      <Trash2Icon size={18} color={ThemesLightColorDestructive} />
    )}
  </Pressable>
)

type ListingArtworkProps = {
  listing: Listing
  action: ReactNode
}

const ListingArtwork = ({ listing, action }: ListingArtworkProps) => {
  const Icon = livestockIcons[listing.animalType]
  const animal = IRAQI_LIVESTOCK_ANIMALS.find(
    ({ id }) => id === listing.animalType
  )

  return (
    <View className="relative h-32 items-center justify-center gap-2 bg-secondary">
      <View className="absolute end-2 top-2 z-10">{action}</View>

      <Icon size={56} color={ThemesLightColorPrimary} />
      <Text className="text-xs font-bold text-secondary-foreground">
        {animal?.nameAr}
      </Text>

      {listing.attachments ? (
        <View className="absolute end-2 bottom-2 flex-row items-center gap-1 rounded-full bg-black/60 px-2 py-1">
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
        className="min-h-10 text-sm leading-5 font-bold text-card-foreground"
        numberOfLines={2}
      >
        {listing.title}
      </Text>

      <View className="flex-row items-center gap-1">
        <MapPinIcon size={12} color="#B42318" />
        <Text
          className="flex-1 text-xs text-muted-foreground"
          numberOfLines={1}
        >
          {listing.state}
        </Text>
      </View>

      <Text className="text-xs text-muted-foreground" numberOfLines={1}>
        {listing.animalAge} · {purpose?.labelAr}
      </Text>

      <Text className="mt-auto text-base font-bold text-money">
        {formatCompactArabicNumber(listing.price)} د.ع
      </Text>
    </View>
  )
}

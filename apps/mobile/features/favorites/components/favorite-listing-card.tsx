import type { ListingDetails } from "@/components/listing-details-dialog"
import { Image } from "expo-image"
import {
  BadgeCheckIcon,
  CameraIcon,
  HeartIcon,
  MapPinIcon,
} from "lucide-react-native"
import { Pressable, Text, View } from "react-native"

type FavoriteListingCardProps = {
  listing: ListingDetails
  onPress: () => void
}

export const FavoriteListingCard = ({ listing, onPress }: FavoriteListingCardProps) => {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`عرض تفاصيل ${listing.title}`}
      onPress={onPress}
      className="w-[48%] overflow-hidden rounded-2xl border border-border bg-card active:opacity-90"
      style={{
        shadowColor: "#2C3A26",
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 0.05,
        shadowRadius: 9,
        elevation: 2,
      }}
    >
      <View className="relative h-32 overflow-hidden bg-secondary">
        <Image
          source={listing.image}
          className="h-full w-full"
          contentFit="cover"
          transition={180}
          cachePolicy="memory-disk"
          accessibilityLabel={listing.title}
        />

        <View className="absolute top-2 left-2 h-8 w-8 items-center justify-center rounded-full bg-white/95">
          <HeartIcon size={17} color="#B42318" fill="#B42318" />
        </View>

        {listing.isVerified ? (
          <View className="absolute top-0 right-0 flex-row items-center gap-0.5 rounded-bl-xl bg-primary px-2 py-1">
            <BadgeCheckIcon size={11} color="#FFFFFF" />
            <Text className="text-[10px] font-bold text-white">موثق</Text>
          </View>
        ) : null}

        <View className="absolute right-2 bottom-2 flex-row items-center gap-1 rounded-full bg-black/55 px-2 py-1">
          <CameraIcon size={11} color="#FFFFFF" />
          <Text className="text-[10px] font-bold text-white">
            {listing.photoCount}
          </Text>
        </View>
      </View>

      <View className="min-h-32 px-3 py-3">
        <Text
          className="min-h-12 text-[15px] leading-5 font-bold text-card-foreground"
          numberOfLines={2}
        >
          {listing.title}
        </Text>
        <View className="mt-1 flex-row items-center gap-1">
          <MapPinIcon size={12} color="#B42318" fill="#B42318" />
          <Text className="text-xs text-muted-foreground" numberOfLines={1}>
            {listing.location}
          </Text>
        </View>
        <Text className="mt-3 text-[15px] font-bold text-destructive">
          {listing.price}
        </Text>
      </View>
    </Pressable>
  )
}

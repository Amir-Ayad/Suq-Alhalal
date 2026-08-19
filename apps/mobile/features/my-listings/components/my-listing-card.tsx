import type { ListingDetails } from "@/components/listing-details-dialog"
import { Image } from "expo-image"
import {
  EyeIcon,
  MessageCircleMoreIcon,
  MoreVerticalIcon,
} from "lucide-react-native"
import { Pressable, Text, View } from "react-native"

export type ManagedListing = ListingDetails & {
  status: "active" | "paused"
  views: number
  messages: number
}

type MyListingCardProps = {
  listing: ManagedListing
  onPress: () => void
}

export const MyListingCard = ({ listing, onPress }: MyListingCardProps) => {
  const isActive = listing.status === "active"

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`عرض تفاصيل ${listing.title}`}
      onPress={onPress}
      className="overflow-hidden rounded-2xl border border-border bg-card p-3 active:bg-secondary/20"
      style={{
        shadowColor: "#2C3A26",
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 0.04,
        shadowRadius: 10,
        elevation: 2,
      }}
    >
      <View className="flex-row gap-3">
        <Image
          source={listing.image}
          className="h-24 w-24 rounded-xl bg-secondary"
          contentFit="cover"
          transition={180}
          cachePolicy="memory-disk"
          accessibilityLabel={listing.title}
        />

        <View className="min-w-0 flex-1 py-0.5">
          <View className="flex-row items-start justify-between gap-2">
            <Text
              className="flex-1 text-base leading-6 font-bold text-card-foreground"
              numberOfLines={2}
            >
              {listing.title}
            </Text>
            <View className="h-8 w-8 items-center justify-center rounded-full bg-secondary/60">
              <MoreVerticalIcon size={17} color="#3B5037" />
            </View>
          </View>

          <Text className="mt-auto text-base font-bold text-destructive">
            {listing.price}
          </Text>

          <View className="mt-1 flex-row items-center gap-1.5">
            <View
              className={`h-2 w-2 rounded-full ${
                isActive ? "bg-success" : "bg-[#D49A29]"
              }`}
            />
            <Text className="text-xs font-medium text-muted-foreground">
              {isActive ? "نشط" : "متوقف مؤقتاً"}
            </Text>
          </View>
        </View>
      </View>

      <View className="mt-3 flex-row items-center gap-5 border-t border-border pt-3">
        <View className="flex-row items-center gap-1.5">
          <EyeIcon size={15} color="#3B5037" />
          <Text className="text-xs text-muted-foreground">
            {listing.views} مشاهدة
          </Text>
        </View>
        <View className="flex-row items-center gap-1.5">
          <MessageCircleMoreIcon size={15} color="#3B5037" />
          <Text className="text-xs text-muted-foreground">
            {listing.messages} رسائل
          </Text>
        </View>
      </View>
    </Pressable>
  )
}

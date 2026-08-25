import { useListingFavorite } from "@/features/home/hooks/use-listing-favorite"
import type { Listing } from "@repo/types"
import { ThemesLightColorDestructive } from "@repo/ui/native"
import { HeartIcon } from "lucide-react-native"
import { Pressable, Text } from "react-native"
import Animated from "react-native-reanimated"

export const FavoriteButton = ({ listing }: { listing: Listing }) => {
  const { isFavorite, isPending, toggleFavorite } = useListingFavorite(listing)

  return (
    <Animated.View>
      <Pressable
        disabled={isPending}
        accessibilityRole="button"
        accessibilityLabel={
          isFavorite ? "إزالة من المفضلة" : "إضافة إلى المفضلة"
        }
        accessibilityState={{ selected: isFavorite, busy: isPending }}
        onPress={toggleFavorite}
        className={
          isFavorite
            ? "border-destructive bg-destructive/5 h-12 flex-row items-center justify-center gap-2 rounded-xl border"
            : "border-border bg-card active:bg-secondary/30 h-12 flex-row items-center justify-center gap-2 rounded-xl border"
        }
      >
        <HeartIcon
          size={19}
          color={ThemesLightColorDestructive}
          fill={isFavorite ? ThemesLightColorDestructive : "transparent"}
        />
        <Text className="text-foreground font-bold">
          {isFavorite ? "محفوظ في المفضلة" : "إضافة إلى المفضلة"}
        </Text>
      </Pressable>
    </Animated.View>
  )
}

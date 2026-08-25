import { IRAQI_LIVESTOCK_ANIMALS } from "@repo/constants"
import type { Listing } from "@repo/types"
import { ThemesLightColorMutedForeground } from "@repo/ui/native"
import { formatCompactArabicNumber } from "@repo/utils/number"
import { CalendarDaysIcon, MapPinIcon } from "lucide-react-native"
import type { LucideIcon } from "lucide-react-native"
import { Text, View } from "react-native"

export const ListingSummary = ({ listing }: { listing: Listing }) => {
  const animal = IRAQI_LIVESTOCK_ANIMALS.find(
    ({ id }) => id === listing.animalType
  )

  return (
    <View className="gap-4 rounded-2xl border border-border bg-card p-5">
      <View className="self-start rounded-full bg-secondary/60 px-3 py-1.5">
        <Text className="text-xs font-bold text-secondary-foreground">
          {animal?.nameAr ?? listing.animalType}
        </Text>
      </View>

      <View className="gap-2">
        <Text className="text-2xl leading-9 font-bold text-card-foreground">
          {listing.title}
        </Text>
        <Text className="text-2xl font-bold text-money">
          {formatCompactArabicNumber(listing.price)} د.ع
        </Text>
      </View>

      <View className="flex-row flex-wrap gap-x-5 gap-y-2">
        <SummaryMeta Icon={MapPinIcon} label={listing.state} />
        <SummaryMeta
          Icon={CalendarDaysIcon}
          label={new Date(listing.createdAt).toLocaleDateString("ar-IQ")}
        />
      </View>
    </View>
  )
}

const SummaryMeta = ({ Icon, label }: { Icon: LucideIcon; label: string }) => (
  <View className="flex-row items-center gap-1.5">
    <Icon size={15} color={ThemesLightColorMutedForeground} />
    <Text className="text-sm text-muted-foreground">{label}</Text>
  </View>
)

import { IRAQI_LIVESTOCK_ANIMALS, LIVESTOCK_PURPOSES } from "@repo/constants"
import type { Listing } from "@repo/types"
import { ThemesLightColorPrimary } from "@repo/ui/native"
import {
  CalendarDaysIcon,
  ImageIcon,
  MapPinIcon,
  ShieldCheckIcon,
  TagIcon,
} from "lucide-react-native"
import type { LucideIcon } from "lucide-react-native"
import { Text, View } from "react-native"
import { Section } from "./section"

export const ListingInformation = ({ listing }: { listing: Listing }) => {
  const animal = IRAQI_LIVESTOCK_ANIMALS.find(
    ({ id }) => id === listing.animalType
  )
  const purpose = LIVESTOCK_PURPOSES.find(
    ({ id }) => id === listing.intendedUse
  )

  return (
    <Section title="معلومات الإعلان">
      <View className="flex-row flex-wrap gap-3">
        <InformationItem
          Icon={TagIcon}
          label="النوع"
          value={animal?.nameAr ?? listing.animalType}
        />
        <InformationItem
          Icon={CalendarDaysIcon}
          label="العمر"
          value={listing.animalAge}
        />
        <InformationItem
          Icon={ShieldCheckIcon}
          label="الغرض"
          value={purpose?.labelAr ?? listing.intendedUse}
        />
        <InformationItem
          Icon={MapPinIcon}
          label="المحافظة"
          value={listing.state}
        />
        <InformationItem
          Icon={ImageIcon}
          label="المرفقات"
          value={listing.attachments ? "متوفرة" : "لا توجد"}
        />
      </View>
    </Section>
  )
}

const InformationItem = ({
  Icon,
  label,
  value,
}: {
  Icon: LucideIcon
  label: string
  value: string
}) => (
  <View className="bg-secondary/35 min-w-[46%] flex-1 flex-row items-center gap-3 rounded-xl p-3">
    <View className="bg-card h-9 w-9 items-center justify-center rounded-lg">
      <Icon size={17} color={ThemesLightColorPrimary} />
    </View>
    <View className="min-w-0 flex-1 gap-0.5">
      <Text className="text-muted-foreground text-xs">{label}</Text>
      <Text className="text-foreground font-bold" numberOfLines={1}>
        {value}
      </Text>
    </View>
  </View>
)

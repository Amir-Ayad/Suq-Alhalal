import { User } from "@repo/types"
import { logoIconWhiteSvg as LogoIcon } from "@repo/ui/assets"
import { CheckCircle2Icon, MapPinIcon } from "lucide-react-native"
import { Text, View } from "react-native"

const stats = [
  { id: "ads", value: "2", label: "إعلانات", href: "/(tabs)/my-listings" },
  { id: "sales", value: "12", label: "مبيعات" },
  { id: "rating", value: "4.8", label: "التقييم", isRating: true },
] as const

export const ProfileIdentity = ({ user }: { user?: User | null }) => {
  return (
    <View className="items-center px-4 pt-4">
      <View
        className="bg-primary h-24 w-24 items-center justify-center rounded-full border-4 border-white"
        style={{
          shadowColor: "#4F6C4E",
          shadowOffset: { width: 0, height: 6 },
          shadowOpacity: 0.2,
          shadowRadius: 14,
          elevation: 5,
        }}
      >
        <LogoIcon width={45} height={45} />
      </View>

      <View className="mt-4 flex-row items-center gap-1.5">
        <CheckCircle2Icon size={17} color="#4F6C4E" fill="#D9E5D5" />
        <Text className="text-foreground text-xl font-bold">
          {user?.firstName} {user?.lastName}
        </Text>
      </View>

      <View className="mt-1.5 flex-row items-center gap-1">
        <MapPinIcon size={13} color="#3B5037" />
        <Text className="text-muted-foreground text-sm">{user?.state}</Text>
      </View>

      {/* <View className="border-border bg-card mt-6 w-full flex-row overflow-hidden rounded-2xl border">
        {stats.map((stat, index) => (
          <ProfileStat
            key={stat.id}
            value={stat.value}
            label={stat.label}
            href={"href" in stat ? stat.href : undefined}
            isRating={"isRating" in stat ? stat.isRating : undefined}
            hasDivider={index < stats.length - 1}
          />
        ))}
      </View> */}
    </View>
  )
}

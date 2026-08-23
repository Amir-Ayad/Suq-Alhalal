import { IRAQI_LIVESTOCK_ANIMALS, LIVESTOCK_PURPOSES } from "@repo/constants"
import type { Listing } from "@repo/types"
import { HeartIcon, XIcon } from "lucide-react-native"
import { Modal, Pressable, ScrollView, Text, View } from "react-native"
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withSpring,
  withTiming,
} from "react-native-reanimated"
import { SafeAreaView } from "react-native-safe-area-context"
import { useListingFavorite } from "@/features/home/hooks/use-listing-favorite"

type ListingDetailsDialogProps = {
  listing: Listing | null
  onClose: () => void
  onMessage?: (listing: Listing) => void
  onCall?: (listing: Listing) => void
  onWhatsApp?: (listing: Listing) => void
}

export const ListingDetailsDialog = ({
  listing,
  onClose,
  onMessage,
  onCall,
  onWhatsApp,
}: ListingDetailsDialogProps) => {
  if (!listing) {
    return null
  }

  return (
    <Modal
      visible
      animationType="slide"
      presentationStyle="fullScreen"
      onRequestClose={onClose}
    >
      <SafeAreaView className="bg-background flex-1">
        <DialogHeader onClose={onClose} />

        <ScrollView
          contentContainerStyle={{ padding: 16, gap: 20 }}
          showsVerticalScrollIndicator={false}
        >
          <View className="gap-3">
            <Text className="text-foreground text-2xl font-bold">
              {listing.title}
            </Text>
            <Text className="text-money text-xl font-bold">
              {listing.price} د.ع
            </Text>
          </View>

          <FavoriteButton listing={listing} />
          <ListingInformation listing={listing} />

          <View className="gap-2">
            <Text className="text-foreground text-base font-bold">
              وصف الإعلان
            </Text>
            <Text className="text-muted-foreground leading-6">
              {listing.description}
            </Text>
          </View>
        </ScrollView>

        <ListingActions
          listing={listing}
          onMessage={onMessage}
          onCall={onCall}
          onWhatsApp={onWhatsApp}
        />
      </SafeAreaView>
    </Modal>
  )
}

const DialogHeader = ({ onClose }: { onClose: () => void }) => (
  <View className="border-border flex-row items-center justify-between border-b px-4 py-3">
    <Text className="text-foreground text-lg font-bold">تفاصيل الإعلان</Text>
    <Pressable
      accessibilityRole="button"
      accessibilityLabel="إغلاق تفاصيل الإعلان"
      onPress={onClose}
      className="h-10 w-10 items-center justify-center"
    >
      <XIcon size={22} color="#2C3A26" />
    </Pressable>
  </View>
)

const FavoriteButton = ({ listing }: { listing: Listing }) => {
  const { isFavorite, isPending, toggleFavorite } = useListingFavorite(listing)
  const scale = useSharedValue(1)
  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }))

  const handlePress = () => {
    if (isPending) {
      return
    }

    scale.value = withSequence(
      withTiming(0.96, {
        duration: 80,
        easing: Easing.out(Easing.quad),
      }),
      withSpring(1.03, { damping: 11, stiffness: 220 }),
      withSpring(1, { damping: 13, stiffness: 200 })
    )
    toggleFavorite()
  }

  return (
    <Animated.View style={animatedStyle}>
      <Pressable
        disabled={isPending}
        accessibilityRole="button"
        accessibilityLabel={
          isFavorite ? "إزالة من المفضلة" : "إضافة إلى المفضلة"
        }
        accessibilityState={{ selected: isFavorite, busy: isPending }}
        onPress={handlePress}
        className={
          isFavorite
            ? "border-destructive bg-destructive/5 h-12 flex-row items-center justify-center gap-2 rounded-lg border"
            : "border-border h-12 flex-row items-center justify-center gap-2 rounded-lg border"
        }
      >
        <HeartIcon
          size={19}
          color="#B42318"
          fill={isFavorite ? "#B42318" : "transparent"}
        />
        <Text className="text-foreground font-bold">
          {isFavorite ? "محفوظ في المفضلة" : "إضافة إلى المفضلة"}
        </Text>
      </Pressable>
    </Animated.View>
  )
}

const ListingInformation = ({ listing }: { listing: Listing }) => {
  const animal = IRAQI_LIVESTOCK_ANIMALS.find(
    ({ id }) => id === listing.animalType
  )
  const purpose = LIVESTOCK_PURPOSES.find(
    ({ id }) => id === listing.intendedUse
  )

  return (
    <View>
      <DetailRow label="النوع" value={animal?.nameAr ?? listing.animalType} />
      <DetailRow label="العمر" value={listing.animalAge} />
      <DetailRow
        label="الغرض"
        value={purpose?.labelAr ?? listing.intendedUse}
      />
      <DetailRow label="المحافظة" value={listing.state} />
      <DetailRow label="رقم واتساب" value={listing.whatsappPhoneNo} />
      <DetailRow
        label="المرفقات"
        value={listing.attachments ? "متوفرة" : "لا توجد"}
      />
      <DetailRow
        label="تاريخ النشر"
        value={new Date(listing.createdAt).toLocaleDateString("ar-IQ")}
      />
    </View>
  )
}

const DetailRow = ({ label, value }: { label: string; value: string }) => (
  <View className="border-border flex-row justify-between gap-4 border-b py-3">
    <Text className="text-muted-foreground">{label}</Text>
    <Text className="text-foreground flex-1 text-left font-medium">
      {value}
    </Text>
  </View>
)

type ListingActionsProps = {
  listing: Listing
  onMessage?: (listing: Listing) => void
  onCall?: (listing: Listing) => void
  onWhatsApp?: (listing: Listing) => void
}

const ListingActions = ({
  listing,
  onMessage,
  onCall,
  onWhatsApp,
}: ListingActionsProps) => {
  if (!onMessage && !onCall && !onWhatsApp) {
    return null
  }

  return (
    <View className="border-border gap-2 border-t p-4">
      {onMessage ? (
        <ActionButton
          label="مراسلة البائع"
          onPress={() => onMessage(listing)}
        />
      ) : null}
      <View className="flex-row gap-2">
        {onCall ? (
          <ActionButton label="اتصال" onPress={() => onCall(listing)} />
        ) : null}
        {onWhatsApp ? (
          <ActionButton label="واتساب" onPress={() => onWhatsApp(listing)} />
        ) : null}
      </View>
    </View>
  )
}

const ActionButton = ({
  label,
  onPress,
}: {
  label: string
  onPress: () => void
}) => (
  <Pressable
    accessibilityRole="button"
    onPress={onPress}
    className="bg-primary h-12 flex-1 items-center justify-center rounded-lg"
  >
    <Text className="text-primary-foreground font-bold">{label}</Text>
  </Pressable>
)

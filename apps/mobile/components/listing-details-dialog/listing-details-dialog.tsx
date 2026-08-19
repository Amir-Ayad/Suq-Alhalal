import { Image } from "expo-image"
import {
  BadgeCheckIcon,
  CameraIcon,
  HeartIcon,
  MapPinIcon,
  MessageCircleMoreIcon,
  PauseCircleIcon,
  PencilLineIcon,
  PhoneIcon,
  ShieldCheckIcon,
  XIcon,
} from "lucide-react-native"
import { Modal, Pressable, ScrollView, Text, View } from "react-native"
import { useSafeAreaInsets } from "react-native-safe-area-context"
import type { ListingDetails } from "./types"

type ListingDetailsDialogProps = {
  listing: ListingDetails | null
  onClose: () => void
  onMessage?: (listing: ListingDetails) => void
  onCall?: (listing: ListingDetails) => void
  onWhatsApp?: (listing: ListingDetails) => void
}

export const ListingDetailsDialog = ({
  listing,
  onClose,
  onMessage,
  onCall,
  onWhatsApp,
}: ListingDetailsDialogProps) => {
  const { bottom } = useSafeAreaInsets()

  if (!listing) {
    return null
  }

  return (
    <Modal
      visible
      transparent
      animationType="slide"
      presentationStyle="overFullScreen"
      statusBarTranslucent
      navigationBarTranslucent
      onRequestClose={onClose}
    >
      <View
        className="flex-1 justify-end bg-black/10"
        style={{ direction: "rtl" }}
      >
        <Pressable
          className="absolute inset-0"
          accessibilityRole="button"
          accessibilityLabel="إغلاق تفاصيل الإعلان"
          onPress={onClose}
        />

        <View
          className="overflow-hidden rounded-t-[30px] bg-background"
          style={{ maxHeight: "92%" }}
        >
          <View className="relative h-12 items-center justify-center">
            <View className="h-1.5 w-12 rounded-full bg-border" />
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="إغلاق"
              onPress={onClose}
              className="absolute right-4 h-9 w-9 items-center justify-center rounded-full bg-secondary/70 active:bg-secondary"
            >
              <XIcon size={19} color="#2C3A26" strokeWidth={2.2} />
            </Pressable>
          </View>

          <ScrollView
            style={{ flexShrink: 1 }}
            contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 20 }}
            showsVerticalScrollIndicator={false}
          >
            <View className="relative h-52 overflow-hidden rounded-2xl bg-secondary">
              <Image
                source={listing.image}
                className="h-full w-full"
                contentFit="cover"
                transition={180}
                cachePolicy="memory-disk"
                accessibilityLabel={listing.title}
              />

              <View className="absolute top-3 left-3 h-10 w-10 items-center justify-center rounded-full bg-white/95">
                <HeartIcon size={20} color="#B42318" fill="#B42318" />
              </View>

              {listing.isVerified ? (
                <View className="absolute top-3 right-3 flex-row items-center gap-1 rounded-full bg-primary px-3 py-1.5">
                  <BadgeCheckIcon size={14} color="#FFFFFF" />
                  <Text className="text-xs font-bold text-white">
                    إعلان موثق
                  </Text>
                </View>
              ) : null}

              <View className="absolute right-3 bottom-3 flex-row items-center gap-1 rounded-full bg-black/60 px-2.5 py-1.5">
                <CameraIcon size={13} color="#FFFFFF" />
                <Text className="text-xs font-bold text-white">
                  {listing.photoCount} صور
                </Text>
              </View>
            </View>

            <View className="mt-5 gap-2">
              <Text className="text-2xl leading-8 font-bold text-foreground">
                {listing.title}
              </Text>
              <View className="flex-row items-center gap-1.5">
                <MapPinIcon size={14} color="#B42318" fill="#B42318" />
                <Text className="text-sm text-muted-foreground">
                  {listing.location} · {listing.publishedAt}
                </Text>
              </View>
            </View>

            <View className="mt-5 flex-row flex-wrap justify-between gap-y-3">
              {listing.attributes.map((attribute) => (
                <View
                  key={attribute.label}
                  className="w-[48.5%] gap-1 rounded-2xl border border-border bg-card px-4 py-3"
                >
                  <Text className="text-xs text-muted-foreground">
                    {attribute.label}
                  </Text>
                  <Text className="text-base font-bold text-card-foreground">
                    {attribute.value}
                  </Text>
                </View>
              ))}
            </View>

            <View className="mt-5 rounded-2xl bg-secondary/45 p-4">
              <Text className="text-sm font-bold text-foreground">
                عن الإعلان
              </Text>
              <Text className="mt-2 text-sm leading-6 text-muted-foreground">
                {listing.description}
              </Text>
            </View>

            <View className="mt-5 flex-row items-center justify-between rounded-2xl bg-primary px-4 py-4">
              <Text className="text-sm font-medium text-primary-foreground/80">
                السعر المطلوب
              </Text>
              <Text className="text-xl font-bold text-primary-foreground">
                {listing.price}
              </Text>
            </View>

            <View className="mt-5 flex-row items-center gap-3 rounded-2xl border border-border bg-card p-4">
              <View className="h-12 w-12 items-center justify-center rounded-full bg-primary">
                <Text className="text-lg font-bold text-primary-foreground">
                  {listing.seller.initials}
                </Text>
              </View>
              <View className="flex-1 gap-0.5">
                <View className="flex-row items-center gap-1">
                  <Text className="font-bold text-card-foreground">
                    {listing.seller.name}
                  </Text>
                  <ShieldCheckIcon size={15} color="#4F6C4E" />
                </View>
                <Text className="text-sm text-muted-foreground">
                  {listing.seller.phone}
                </Text>
              </View>
              <View className="rounded-full bg-secondary px-2.5 py-1">
                <Text className="text-[11px] font-bold text-muted-foreground">
                  بائع موثق
                </Text>
              </View>
            </View>
          </ScrollView>

          <View
            className="gap-2 border-t border-border bg-background px-4 pt-3"
            style={{ paddingBottom: Math.max(bottom, 16) }}
          >
            {listing.isOwnedByCurrentUser ? (
              <>
                <Pressable
                  accessibilityRole="button"
                  className="h-14 flex-row items-center justify-center gap-2 rounded-2xl bg-primary active:bg-primary/90"
                >
                  <PencilLineIcon size={19} color="#FFFFFF" />
                  <Text className="text-base font-bold text-primary-foreground">
                    تعديل الإعلان
                  </Text>
                </Pressable>
                <Pressable
                  accessibilityRole="button"
                  className="h-12 flex-row items-center justify-center gap-2 rounded-2xl border border-border bg-card active:bg-secondary/40"
                >
                  <PauseCircleIcon size={18} color="#3B5037" />
                  <Text className="font-bold text-muted-foreground">
                    إيقاف الإعلان مؤقتاً
                  </Text>
                </Pressable>
              </>
            ) : (
              <>
                <Pressable
                  accessibilityRole="button"
                  onPress={() => onMessage?.(listing)}
                  className="h-14 flex-row items-center justify-center gap-2 rounded-2xl bg-primary active:bg-primary/90"
                >
                  <MessageCircleMoreIcon size={19} color="#FFFFFF" />
                  <Text className="text-base font-bold text-primary-foreground">
                    مراسلة البائع داخل التطبيق
                  </Text>
                </Pressable>

                <View className="flex-row gap-2">
                  <Pressable
                    accessibilityRole="button"
                    onPress={() => onCall?.(listing)}
                    className="h-12 flex-1 flex-row items-center justify-center gap-2 rounded-2xl border border-primary bg-card active:bg-secondary/40"
                  >
                    <PhoneIcon size={17} color="#4F6C4E" />
                    <Text className="font-bold text-primary">اتصال</Text>
                  </Pressable>
                  <Pressable
                    accessibilityRole="button"
                    onPress={() => onWhatsApp?.(listing)}
                    className="border-success h-12 flex-1 flex-row items-center justify-center gap-2 rounded-2xl border bg-card active:bg-secondary/40"
                  >
                    <MessageCircleMoreIcon size={17} color="#16A34A" />
                    <Text className="text-success font-bold">واتساب</Text>
                  </Pressable>
                </View>
              </>
            )}
          </View>
        </View>
      </View>
    </Modal>
  )
}

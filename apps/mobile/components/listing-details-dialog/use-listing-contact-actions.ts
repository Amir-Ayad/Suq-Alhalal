import { api } from "@/lib/api"
import { useAuth } from "@/providers/auth-provider"
import { apiQueryKeys } from "@repo/api-client"
import type { Listing } from "@repo/types"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { useRouter } from "expo-router"
import { useCallback } from "react"
import { Alert, Linking } from "react-native"
import { normalizeWhatsAppNumber } from "./utils"

type UseListingContactActionsProps = {
  listing: Listing | null
  onClose: () => void
}

export const useListingContactActions = ({
  listing,
  onClose,
}: UseListingContactActionsProps) => {
  const router = useRouter()
  const queryClient = useQueryClient()
  const { user } = useAuth()

  const messageMutation = useMutation({
    mutationFn: async (selectedListing: Listing) => {
      if (!user) throw new Error("يجب تسجيل الدخول لإرسال رسالة")
      if (selectedListing.userId === user.id) {
        throw new Error("لا يمكنك مراسلة نفسك بخصوص إعلانك")
      }

      return api.conversations.create({ listingId: selectedListing.id })
    },
    onSuccess: async (conversation) => {
      await queryClient.invalidateQueries({
        queryKey: apiQueryKeys.conversations.all,
      })
      onClose()
      router.push({
        pathname: "/(tabs)/messages/[id]",
        params: { id: conversation.id },
      })
    },
    onError: (error) => {
      Alert.alert(
        "تعذر فتح المحادثة",
        error instanceof Error ? error.message : "يرجى المحاولة مرة أخرى"
      )
    },
  })

  const openWhatsApp = useCallback(async () => {
    if (!listing) return

    const phoneNumber = normalizeWhatsAppNumber(listing.whatsappPhoneNo)
    if (!phoneNumber) {
      Alert.alert("رقم واتساب غير صالح")
      return
    }

    const message = `السلام عليكم، أتواصل بخصوص إعلان: ${listing.title}`
    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`

    try {
      await Linking.openURL(url)
    } catch {
      Alert.alert("تعذر فتح واتساب", "تحقق من الرقم وحاول مرة أخرى")
    }
  }, [listing])

  const messageSeller = useCallback(() => {
    if (listing) messageMutation.mutate(listing)
  }, [listing, messageMutation])

  return {
    isMessaging: messageMutation.isPending,
    isOwnListing: listing?.userId === user?.id,
    messageSeller,
    openWhatsApp,
  }
}

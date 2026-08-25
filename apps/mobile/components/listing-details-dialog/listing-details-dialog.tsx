import type { Listing } from "@repo/types"
import { Modal, ScrollView, Text } from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"
import {
  DialogHeader,
  FavoriteButton,
  ListingActions,
  ListingInformation,
  ListingSummary,
  Section,
} from "./components"
import { useListingContactActions } from "./use-listing-contact-actions"

type ListingDetailsDialogProps = {
  listing: Listing | null
  onClose: () => void
}

export const ListingDetailsDialog = ({
  listing,
  onClose,
}: ListingDetailsDialogProps) => {
  const { isMessaging, isOwnListing, messageSeller, openWhatsApp } =
    useListingContactActions({ listing, onClose })

  if (!listing) return null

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
          contentContainerStyle={{ padding: 16, paddingBottom: 28, gap: 16 }}
          showsVerticalScrollIndicator={false}
        >
          <ListingSummary listing={listing} />
          <FavoriteButton listing={listing} />
          <ListingInformation listing={listing} />

          <Section title="وصف الإعلان">
            <Text className="text-foreground text-[15px] leading-7">
              {listing.description}
            </Text>
          </Section>

          {/* <WhatsAppContact listing={listing} onPress={openWhatsApp} /> */}
        </ScrollView>

        <ListingActions
          isMessaging={isMessaging}
          isOwnListing={isOwnListing}
          onMessage={messageSeller}
          onWhatsApp={openWhatsApp}
        />
      </SafeAreaView>
    </Modal>
  )
}

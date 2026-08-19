import {
  createContext,
  type PropsWithChildren,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react"
import { ListingDetailsDialog } from "./listing-details-dialog"
import type { ListingDetails } from "./types"

type ListingDetailsDialogContextValue = {
  openListing: (listing: ListingDetails) => void
  closePost: () => void
  modalShown: boolean
}

const ListingDetailsDialogContext =
  createContext<ListingDetailsDialogContextValue | null>(null)

export const ListingDetailsDialogProvider = ({ children }: PropsWithChildren) => {
  const [selectedPost, setSelectedPost] = useState<ListingDetails | null>(null)
  const [modalShown, setModalShown] = useState(false)

  const openListing = useCallback((listing: ListingDetails) => {
    setSelectedPost(listing)
    setModalShown(true)
  }, [])

  const closePost = useCallback(() => {
    setSelectedPost(null)
    setModalShown(false)
  }, [])

  const value = useMemo(
    () => ({ openListing, closePost, modalShown }),
    [closePost, openListing, modalShown]
  )

  return (
    <ListingDetailsDialogContext.Provider value={value}>
      {children}
      <ListingDetailsDialog listing={selectedPost} onClose={closePost} />
    </ListingDetailsDialogContext.Provider>
  )
}

export const useListingDetailsDialog = () => {
  const context = useContext(ListingDetailsDialogContext)

  if (!context) {
    throw new Error(
      "useListingDetailsDialog must be used within ListingDetailsDialogProvider"
    )
  }

  return context
}

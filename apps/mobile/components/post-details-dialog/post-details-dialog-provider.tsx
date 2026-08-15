import {
  createContext,
  type PropsWithChildren,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react"
import { PostDetailsDialog } from "./post-details-dialog"
import type { PostDetails } from "./types"

type PostDetailsDialogContextValue = {
  openPost: (post: PostDetails) => void
  closePost: () => void
  modalShown: boolean
}

const PostDetailsDialogContext =
  createContext<PostDetailsDialogContextValue | null>(null)

export const PostDetailsDialogProvider = ({ children }: PropsWithChildren) => {
  const [selectedPost, setSelectedPost] = useState<PostDetails | null>(null)
  const [modalShown, setModalShown] = useState(false)

  const openPost = useCallback((post: PostDetails) => {
    setSelectedPost(post)
    setModalShown(true)
  }, [])

  const closePost = useCallback(() => {
    setSelectedPost(null)
    setModalShown(false)
  }, [])

  const value = useMemo(
    () => ({ openPost, closePost, modalShown }),
    [closePost, openPost, modalShown]
  )

  return (
    <PostDetailsDialogContext.Provider value={value}>
      {children}
      <PostDetailsDialog post={selectedPost} onClose={closePost} />
    </PostDetailsDialogContext.Provider>
  )
}

export const usePostDetailsDialog = () => {
  const context = useContext(PostDetailsDialogContext)

  if (!context) {
    throw new Error(
      "usePostDetailsDialog must be used within PostDetailsDialogProvider"
    )
  }

  return context
}

import type { SignupAccountType } from "@repo/validation/auth"
import type { Listing } from "../listings/api"

export type ConversationUser = {
  id: string
  firstName: string
  lastName: string
  phoneNumber: string
  state: string
  type: SignupAccountType
}

export type ConversationParticipant = {
  id: string
  conversationId: string
  userId: string
  lastReadAt: string | null
  joinedAt: string
  createdAt: string
  updatedAt: string
  user?: ConversationUser
}

export type Conversation = {
  id: string
  listingId: string | null
  buyerId: string | null
  createdAt: string
  updatedAt: string
  listing?: Pick<
    Listing,
    "id" | "title" | "animalType" | "price" | "state" | "userId"
  > | null
  participants?: ConversationParticipant[]
}

export type ConversationMessage = {
  id: string
  conversationId: string
  senderId: string
  content: string
  editedAt: string | null
  deletedAt: string | null
  createdAt: string
  updatedAt: string
}
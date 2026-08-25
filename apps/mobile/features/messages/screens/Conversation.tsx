import { useAuth } from "@/providers/auth-provider"
import { Alert } from "react-native"
import { ConversationState, ConversationView } from "../components"
import { useConversation } from "../hooks"

type ConversationScreenProps = {
  conversationId: string
}

export const ConversationScreen = ({
  conversationId,
}: ConversationScreenProps) => {
  const { user } = useAuth()
  const {
    conversation: conversationQuery,
    messages: messagesQuery,
    sendMessage,
  } = useConversation(conversationId)

  const handleSend = async (content: string) => {
    try {
      await sendMessage.mutateAsync({
        conversationId,
        input: { content },
      })
    } catch (error) {
      Alert.alert(
        "تعذر إرسال الرسالة",
        error instanceof Error ? error.message : "يرجى المحاولة مرة أخرى"
      )
      throw error
    }
  }

  const retry = () => {
    void Promise.all([conversationQuery.refetch(), messagesQuery.refetch()])
  }

  if (conversationQuery.isLoading || messagesQuery.isLoading) {
    return <ConversationState loading />
  }

  if (conversationQuery.isError || messagesQuery.isError) {
    return <ConversationState onRetry={retry} />
  }

  const otherParticipant = conversationQuery.data?.participants?.find(
    (participant) => participant.userId !== user?.id
  )
  const otherUser = otherParticipant?.user
  const name = otherUser
    ? `${otherUser.firstName} ${otherUser.lastName}`.trim()
    : "صاحب الإعلان"

  return (
    <ConversationView
      name={name}
      initials={name.charAt(0)}
      listingTitle={conversationQuery.data?.listing?.title}
      messages={[...(messagesQuery.data ?? [])].reverse()}
      currentUserId={user?.id}
      isRefreshing={messagesQuery.isRefetching}
      onRefresh={() => void messagesQuery.refetch()}
      isSending={sendMessage.isPending}
      onSend={handleSend}
    />
  )
}

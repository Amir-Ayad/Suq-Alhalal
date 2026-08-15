import { ConversationScreen } from "@/features/messages"
import { useLocalSearchParams } from "expo-router"

export default function Conversation() {
  const { id } = useLocalSearchParams<{ id: string }>()

  return <ConversationScreen conversationId={id} />
}

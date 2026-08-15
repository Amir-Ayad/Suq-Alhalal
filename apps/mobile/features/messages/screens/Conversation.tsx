import { ScrollView, Text, View } from "react-native"
import {
  ChatComposer,
  ChatHeader,
  ListingContext,
  MessageBubble,
} from "../components"
import { getConversationById } from "../data/conversations"

type ConversationScreenProps = {
  conversationId: string
}

export const ConversationScreen = ({
  conversationId,
}: ConversationScreenProps) => {
  const conversation = getConversationById(conversationId)

  if (!conversation) {
    return (
      <View className="flex-1 items-center justify-center bg-background px-6">
        <Text className="text-lg font-bold text-foreground">
          المحادثة غير موجودة
        </Text>
        <Text className="mt-2 text-center text-sm text-muted-foreground">
          ربما تم حذف هذه المحادثة أو لم تعد متاحة.
        </Text>
      </View>
    )
  }

  return (
    <View className="flex-1 bg-background">
      <ChatHeader
        name={conversation.name}
        initials={conversation.initials}
        isOnline={conversation.isOnline}
      />

      <ListingContext title={conversation.listing} />

      <ScrollView
        className="flex-1"
        contentContainerStyle={{ paddingHorizontal: 16, paddingVertical: 18 }}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View className="mb-5 items-center">
          <Text className="rounded-full bg-secondary/60 px-3 py-1 text-[11px] text-muted-foreground">
            اليوم
          </Text>
        </View>

        <View className="gap-3">
          {conversation.messages.map((message) => (
            <MessageBubble key={message.id} message={message} />
          ))}
        </View>
      </ScrollView>

      <ChatComposer />
    </View>
  )
}

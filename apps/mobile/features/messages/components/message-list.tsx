import type { ConversationMessage } from "@repo/types"
import { useRef } from "react"
import { FlatList, Text, View } from "react-native"
import { MessageBubble } from "./message-bubble"

type MessageListProps = {
  messages: ConversationMessage[]
  currentUserId?: string
  refreshing: boolean
  keyboardVisible: boolean
  onRefresh: () => void
}

export const MessageList = ({
  messages,
  currentUserId,
  refreshing,
  keyboardVisible,
  onRefresh,
}: MessageListProps) => {
  const listRef = useRef<FlatList<ConversationMessage>>(null)

  return (
    <FlatList
      ref={listRef}
      style={{ flex: 1 }}
      data={messages}
      keyExtractor={(message) => message.id}
      renderItem={({ item }) => (
        <MessageBubble message={item} currentUserId={currentUserId} />
      )}
      ItemSeparatorComponent={MessageSeparator}
      ListEmptyComponent={EmptyMessages}
      contentContainerStyle={{
        flexGrow: 1,
        paddingHorizontal: 16,
        paddingVertical: 18,
      }}
      refreshing={refreshing}
      onRefresh={onRefresh}
      onContentSizeChange={() => listRef.current?.scrollToEnd()}
      onLayout={() => {
        if (keyboardVisible) {
          listRef.current?.scrollToEnd({ animated: true })
        }
      }}
      keyboardShouldPersistTaps="handled"
      keyboardDismissMode="none"
      showsVerticalScrollIndicator={false}
    />
  )
}

const MessageSeparator = () => <View className="h-3" />

const EmptyMessages = () => (
  <View className="flex-1 items-center justify-center px-8">
    <Text className="text-muted-foreground text-center text-sm leading-6">
      ابدأ المحادثة واسأل عن تفاصيل الإعلان
    </Text>
  </View>
)

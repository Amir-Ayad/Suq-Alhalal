import { ScrollView, Text, View } from "react-native"
import { ConversationItem, ConversationsHeader } from "../components"
import { conversations } from "../data/conversations"

export const ConversationsScreen = () => {
  return (
    <View className="flex-1 bg-background">
      <ConversationsHeader />

      <ScrollView
        className="flex-1"
        contentContainerStyle={{ paddingBottom: 112 }}
        showsVerticalScrollIndicator={false}
      >
        <View className="gap-3 px-4 pt-3">
          <View className="mb-1 flex-row items-center justify-between px-1">
            <Text className="text-sm font-bold text-foreground">
              كل المحادثات
            </Text>
            <View className="rounded-full bg-secondary px-2.5 py-1">
              <Text className="text-xs font-bold text-muted-foreground">
                رسالة جديدة
              </Text>
            </View>
          </View>

          {conversations.map((conversation) => (
            <ConversationItem
              key={conversation.id}
              conversation={conversation}
            />
          ))}
        </View>
      </ScrollView>
    </View>
  )
}

import { api } from "@/lib/api"
import { useAuth } from "@/providers/auth-provider"
import { ThemesLightColorPrimary } from "@repo/ui/native"
import { useQuery } from "@tanstack/react-query"
import { FlatList, RefreshControl, Text, View } from "react-native"
import { useSafeAreaInsets } from "react-native-safe-area-context"
import {
  ConversationItem,
  ConversationsHeader,
  ConversationsListState,
} from "../components"

export const ConversationsScreen = () => {
  const { user } = useAuth()
  const { bottom } = useSafeAreaInsets()
  const conversationsQuery = useQuery({
    ...api.conversations.allQueryOptions(),
    enabled: Boolean(user),
  })
  const conversations = conversationsQuery.data ?? []

  return (
    <View className="bg-background flex-1">
      <ConversationsHeader count={conversations.length} />

      <FlatList
        className="flex-1"
        data={conversations}
        keyExtractor={({ id }) => id}
        renderItem={({ item }) => (
          <ConversationItem
            conversation={item}
            currentUserId={user?.id ?? ""}
          />
        )}
        ItemSeparatorComponent={ConversationSeparator}
        ListHeaderComponent={ConversationsListHeader}
        ListEmptyComponent={
          <ConversationsListState
            isPending={conversationsQuery.isPending}
            error={conversationsQuery.error}
            onRetry={() => void conversationsQuery.refetch()}
          />
        }
        contentContainerStyle={{
          flexGrow: 1,
          paddingHorizontal: 16,
          paddingTop: 12,
          paddingBottom: bottom + 80,
        }}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={
              conversationsQuery.isRefetching && !conversationsQuery.isPending
            }
            onRefresh={() => void conversationsQuery.refetch()}
            colors={[ThemesLightColorPrimary]}
            tintColor={ThemesLightColorPrimary}
          />
        }
      />
    </View>
  )
}

const ConversationsListHeader = () => (
  <Text className="text-foreground mb-3 px-1 text-sm font-bold">
    كل المحادثات
  </Text>
)

const ConversationSeparator = () => <View className="h-3" />

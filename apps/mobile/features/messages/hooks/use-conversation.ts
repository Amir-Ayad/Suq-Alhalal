import { api } from "@/lib/api"
import { apiQueryKeys } from "@repo/api-client"
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"

export const useConversation = (conversationId: string) => {
  const queryClient = useQueryClient()
  const conversation = useQuery(
    api.conversations.oneQueryOptions(conversationId)
  )
  const messages = useQuery(
    api.conversations.messagesQueryOptions(conversationId)
  )
  const sendMessage = useMutation({
    ...api.conversations.sendMessageMutationOptions(),
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: apiQueryKeys.conversations.messages(conversationId),
        }),
        queryClient.invalidateQueries({
          queryKey: apiQueryKeys.conversations.list(),
        }),
      ])
    },
  })

  return { conversation, messages, sendMessage }
}

import { getAccessToken } from "@/lib/auth-token"
import {
  apiQueryKeys,
  createRealtimeClient,
  type RealtimeClient,
  type RealtimeStatus,
} from "@repo/api-client"
import type { ConversationMessage } from "@repo/types"
import { useQueryClient } from "@tanstack/react-query"
import {
  createContext,
  type PropsWithChildren,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react"
import { useAuth } from "./auth-provider"

type NativeWebSocketConstructor = new (
  url: string,
  protocols?: string | string[] | null,
  options?: { headers?: Record<string, string> }
) => WebSocket

const NativeWebSocket = WebSocket as unknown as NativeWebSocketConstructor

const RealtimeContext = createContext<{
  client: RealtimeClient
  status: RealtimeStatus
} | null>(null)

export const RealtimeProvider = ({ children }: PropsWithChildren) => {
  const { user } = useAuth()
  const queryClient = useQueryClient()
  const baseURL = process.env.EXPO_PUBLIC_API_URL

  if (!baseURL) throw new Error("EXPO_PUBLIC_API_URL is not configured")

  const client = useMemo(
    () =>
      createRealtimeClient({
        baseURL,
        getAccessToken,
        createSocket: (url, token) =>
          new NativeWebSocket(url, null, {
            headers: token ? { Authorization: `Bearer ${token}` } : undefined,
          }),
      }),
    [baseURL]
  )

  const [status, setStatus] = useState(client.status)

  useEffect(() => client.subscribeToStatus(setStatus), [client])

  useEffect(
    () =>
      client.subscribe((event) => {
        if (event.type !== "message.created") return

        const { message } = event
        queryClient.setQueryData<ConversationMessage[]>(
          apiQueryKeys.conversations.messages(message.conversationId),
          (messages) => {
            if (!messages) return messages
            if (messages.some(({ id }) => id === message.id)) return messages
            return [message, ...messages]
          }
        )

        void queryClient.invalidateQueries({
          queryKey: apiQueryKeys.conversations.list(),
        })
      }),
    [client, queryClient]
  )

  useEffect(() => {
    if (!user) {
      client.disconnect()
      return
    }

    void client.connect().catch(() => undefined)

    return () => client.disconnect()
  }, [client, user])

  return (
    <RealtimeContext.Provider value={{ client, status }}>
      {children}
    </RealtimeContext.Provider>
  )
}

export const useRealtime = () => {
  const context = useContext(RealtimeContext)

  if (!context) {
    throw new Error("useRealtime must be used inside RealtimeProvider")
  }

  return context
}

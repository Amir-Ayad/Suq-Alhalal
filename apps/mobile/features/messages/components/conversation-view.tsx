import type { ConversationMessage } from "@repo/types"
import { useEffect, useState } from "react"
import { Keyboard, KeyboardAvoidingView, Platform, View } from "react-native"
import { ChatComposer } from "./chat-composer"
import { ChatHeader } from "./chat-header"
import { ListingContext } from "./listing-context"
import { MessageList } from "./message-list"

type ConversationViewProps = {
  name: string
  initials: string
  listingTitle?: string
  messages: ConversationMessage[]
  currentUserId?: string
  isRefreshing: boolean
  isSending: boolean
  onRefresh: () => void
  onSend: (message: string) => Promise<void>
}

export const ConversationView = ({
  name,
  initials,
  listingTitle,
  messages,
  currentUserId,
  isRefreshing,
  isSending,
  onRefresh,
  onSend,
}: ConversationViewProps) => {
  const [isKeyboardVisible, setIsKeyboardVisible] = useState(false)

  useEffect(() => {
    const showSubscription = Keyboard.addListener("keyboardDidShow", () => {
      setIsKeyboardVisible(true)
    })
    const hideSubscription = Keyboard.addListener("keyboardDidHide", () => {
      setIsKeyboardVisible(false)
    })

    return () => {
      showSubscription.remove()
      hideSubscription.remove()
    }
  }, [])

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      keyboardVerticalOffset={isKeyboardVisible ? 48 : 0}
    >
      <View className="bg-background flex-1">
        <ChatHeader name={name} initials={initials} />

        {listingTitle ? <ListingContext title={listingTitle} /> : null}

        <MessageList
          messages={messages}
          currentUserId={currentUserId}
          refreshing={isRefreshing}
          keyboardVisible={isKeyboardVisible}
          onRefresh={onRefresh}
        />

        <ChatComposer isSending={isSending} onSend={onSend} />
      </View>
    </KeyboardAvoidingView>
  )
}

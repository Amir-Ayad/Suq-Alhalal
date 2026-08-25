import { ThemesLightColorMutedForeground } from "@repo/ui/native"
import { Input } from "@repo/ui/native-ui"
import { SendIcon } from "lucide-react-native"
import { useState } from "react"
import { ActivityIndicator, Pressable, View } from "react-native"

type ChatComposerProps = {
  isSending?: boolean
  onSend?: (message: string) => Promise<void> | void
}

export const ChatComposer = ({ isSending, onSend }: ChatComposerProps) => {
  const [message, setMessage] = useState("")

  const sendMessage = async () => {
    const content = message.trim()
    if (!content || isSending || !onSend) return

    try {
      await onSend(content)
      setMessage("")
    } catch {
      // The caller owns the error UI; keep the draft so it can be retried.
    }
  }

  return (
    <View className="bg-background shrink-0 px-3 py-3">
      <View className="flex-row items-end gap-2">
        <Pressable
          disabled={!message.trim() || isSending || !onSend}
          accessibilityRole="button"
          accessibilityLabel="إرسال الرسالة"
          accessibilityState={{ disabled: !message.trim() || isSending }}
          onPress={sendMessage}
          className="bg-primary active:bg-primary/90 h-12 w-12 items-center justify-center rounded-full disabled:opacity-50"
        >
          {isSending ? (
            <ActivityIndicator color="#FFFFFF" />
          ) : (
            <SendIcon size={19} color="#FFFFFF" strokeWidth={2.2} />
          )}
        </Pressable>

        <Input
          value={message}
          onChangeText={setMessage}
          className="h-14 flex-1"
          accessibilityLabel="نص الرسالة"
          placeholder="اكتب رسالتك..."
          placeholderTextColor={ThemesLightColorMutedForeground}
          // editable={!isSending}
          maxLength={2000}
          multiline
          autoCorrect
          textAlignVertical="center"
        />
      </View>
    </View>
  )
}

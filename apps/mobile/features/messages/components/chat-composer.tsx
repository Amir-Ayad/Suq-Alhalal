import { ThemesLightColorMutedForeground } from "@workspace/ui/native"
import { CameraIcon, PaperclipIcon, SendIcon } from "lucide-react-native"
import { Pressable, TextInput, View } from "react-native"
import { useSafeAreaInsets } from "react-native-safe-area-context"

export const ChatComposer = () => {
  const { bottom } = useSafeAreaInsets()

  return (
    <View
      className="border-t border-border bg-background px-3 pt-3"
      style={{ paddingBottom: bottom + 64 }}
    >
      <View className="flex-row items-end gap-2">
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="إرسال الرسالة"
          className="h-12 w-12 items-center justify-center rounded-full bg-primary active:bg-primary/90"
        >
          <SendIcon size={19} color="#FFFFFF" strokeWidth={2.2} />
        </Pressable>

        <View className="min-h-12 flex-1 flex-row items-center gap-2 rounded-2xl border border-border bg-card px-3 py-1.5">
          <TextInput
            className="max-h-28 min-h-9 flex-1 text-right text-[15px] text-foreground"
            placeholder="اكتب رسالتك..."
            placeholderTextColor={ThemesLightColorMutedForeground}
            multiline
            textAlign="right"
          />

          <Pressable
            accessibilityRole="button"
            accessibilityLabel="إرفاق ملف"
            className="h-9 w-9 items-center justify-center"
          >
            <PaperclipIcon size={19} color="#3B5037" strokeWidth={2} />
          </Pressable>

          <Pressable
            accessibilityRole="button"
            accessibilityLabel="إرفاق صورة"
            className="h-9 w-9 items-center justify-center"
          >
            <CameraIcon size={19} color="#3B5037" strokeWidth={2} />
          </Pressable>
        </View>
      </View>
    </View>
  )
}

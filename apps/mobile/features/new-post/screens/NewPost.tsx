import { KeyboardAvoidingView, Platform, ScrollView, View } from "react-native"
import { NewPostForm, NewPostHeader } from "../components"

export const NewPostScreen = () => {
  return (
    <KeyboardAvoidingView
      className="flex-1 bg-background"
      behavior={Platform.OS === "ios" ? "padding" : undefined}
      keyboardVerticalOffset={8}
    >
      <NewPostHeader />

      <ScrollView
        className="flex-1"
        contentContainerStyle={{ paddingBottom: 128 }}
        keyboardDismissMode="interactive"
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View className="px-4 pb-4">
          <NewPostForm />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  )
}

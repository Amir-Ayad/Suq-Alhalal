import { KeyboardAvoidingView, Platform, ScrollView, View } from "react-native"
import { NewListingForm, NewListingHeader } from "../components"

export const NewListingScreen = () => {
  return (
    <View className="bg-background flex-1">
      <NewListingHeader />

      <KeyboardAvoidingView
        className="flex-1"
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={8}
      >
        <ScrollView
          className="flex-1"
          contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 28 }}
          automaticallyAdjustKeyboardInsets
          keyboardDismissMode="interactive"
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <NewListingForm />
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  )
}

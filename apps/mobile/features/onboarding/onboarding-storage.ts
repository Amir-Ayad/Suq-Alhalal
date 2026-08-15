import AsyncStorage from "@react-native-async-storage/async-storage"

const STORAGE_KEY = "suq-alhalal:onboarding-version"
const CURRENT_VERSION = 1

export async function hasCompletedOnboarding() {
  const storedVersion = await AsyncStorage.getItem(STORAGE_KEY)

  return Number(storedVersion) >= CURRENT_VERSION
}

export async function saveOnboardingCompletion() {
  await AsyncStorage.setItem(STORAGE_KEY, String(CURRENT_VERSION))
}

export async function resetOnboarding() {
  await AsyncStorage.removeItem(STORAGE_KEY)
}

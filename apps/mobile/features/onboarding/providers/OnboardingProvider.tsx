import {
  createContext,
  PropsWithChildren,
  useContext,
  useEffect,
  useState,
} from "react"
import {
  hasCompletedOnboarding,
  resetOnboarding,
  saveOnboardingCompletion,
} from "../onboarding-storage"

type OnboardingContextValue = {
  isLoading: boolean
  hasCompleted: boolean
  complete: () => Promise<void>
  reset: () => Promise<void>
}

const OnboardingContext = createContext<OnboardingContextValue | null>(null)

export function OnboardingProvider({ children }: PropsWithChildren) {
  const [isLoading, setIsLoading] = useState(true)
  const [hasCompleted, setHasCompleted] = useState(false)

  useEffect(() => {
    hasCompletedOnboarding()
      .then(setHasCompleted)
      .catch(() => setHasCompleted(false))
      .finally(() => setIsLoading(false))
  }, [])

  async function complete() {
    await saveOnboardingCompletion()
    setHasCompleted(true)
  }

  async function reset() {
    await resetOnboarding()
    setHasCompleted(false)
  }

  return (
    <OnboardingContext.Provider
      value={{ isLoading, hasCompleted, complete, reset }}
    >
      {children}
    </OnboardingContext.Provider>
  )
}

export function useOnboarding() {
  const context = useContext(OnboardingContext)

  if (!context) {
    throw new Error("useOnboarding must be used inside OnboardingProvider")
  }

  return context
}

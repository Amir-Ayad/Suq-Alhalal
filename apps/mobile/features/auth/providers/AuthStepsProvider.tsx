import React, { createContext, PropsWithChildren, useContext, useState } from "react"
import { AuthStep } from "../types"

type AuthStepsContext = {
  currentAuthStep: AuthStep | null
  setAuthStep: (state: AuthStep) => void
}

const authStepsContext = createContext<AuthStepsContext | undefined>(undefined)

const AuthStepsProvider = ({ children }: PropsWithChildren) => {
  const [authStep, setAuthStep] = useState<AuthStep>("login")
  return (
    <authStepsContext.Provider
      value={{ currentAuthStep: authStep, setAuthStep }}
    >
      {children}
    </authStepsContext.Provider>
  )
}

export function useAuthSteps() {
  const context = useContext(authStepsContext);

  if (!context) {
    throw new Error(
      'useAuthStepsContext must be used inside OnboardingProvider',
    );
  }

  return context;
}


export default AuthStepsProvider

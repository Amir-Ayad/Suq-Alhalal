import { api } from "@/lib/api"
import {
  getRefreshToken,
  removeAuthTokens,
  saveAuthTokens,
} from "@/lib/auth-token"
import { queryClient } from "@/lib/query-client"
import { ApiError } from "@repo/api-client"
import { MobileAuthResponse, User } from "@repo/types"
import { LoginSchemaInput, SignupSchemaInput } from "@repo/validation"
import {
  createContext,
  PropsWithChildren,
  useContext,
  useEffect,
  useState,
} from "react"

type AuthContextValue = {
  user: User | null
  isLoading: boolean
  isAuthenticated: boolean
  login: (input: LoginSchemaInput) => Promise<void>
  signup: (input: SignupSchemaInput) => Promise<void>
  logout: () => Promise<void>
}

const AuthContext = createContext<AuthContextValue | null>(null)

export const AuthProvider = ({ children }: PropsWithChildren) => {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  const applySession = async (session: MobileAuthResponse) => {
    await saveAuthTokens(session)
    setUser(session.payload)
  }

  const signup = async (input: SignupSchemaInput) => {
    const session = await api.auth.mobileSignup(input)
    await applySession(session)
  }

  const login = async (input: LoginSchemaInput) => {
    const session = await api.auth.mobileLogin(input)
    await applySession(session)
  }

  const logout = async () => {
    const refreshToken = await getRefreshToken()
    try {
      if (refreshToken) {
        await api.auth.mobileLogout({ refreshToken })
      }
    } finally {
      await removeAuthTokens()
      queryClient.clear()
      setUser(null)
    }
  }

  useEffect(() => {
    let isMounted = true

    const restoreSession = async () => {
      try {
        console.log("AUTH-PROVIDER: Restore session reached.")
        const refreshToken = await getRefreshToken()
        if (!refreshToken) {
          await removeAuthTokens()
          console.log("AUTH-PROVIDER: Invalid Session.")
          return
        }
        const session = await api.auth.mobileRefresh({ refreshToken })
        if (isMounted) {
          console.log("AUTH-PROVIDER: Mounted and applying session.")
          await applySession(session)
        }
      } catch (error) {
        console.log("Error.")
        const sessionIsInvalid =
          error instanceof ApiError &&
          (error.status === 400 || error.status === 401)
        if (sessionIsInvalid) await removeAuthTokens()
        if (isMounted) setUser(null)
      } finally {
        if (isMounted) setIsLoading(false)
      }
    }
    void restoreSession()
    return () => {
      isMounted = false
    }
  }, [])

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        isAuthenticated: user !== null,
        login,
        signup,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) throw new Error("useAuth must be used inside AuthProvider")
  return context
}

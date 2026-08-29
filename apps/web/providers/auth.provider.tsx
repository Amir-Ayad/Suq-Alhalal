"use client"
import {
  api,
  clearAccessToken,
  onSessionExpired,
  refreshSession,
  setAccessToken,
} from "@/lib/api"
import type { AuthResponse } from "@repo/api-client"
import { ApiError } from "@repo/api-client"
import type { RegisteredUser, User } from "@repo/types"
import type { LoginSchemaInput, SignupSchemaInput } from "@repo/validation"
import {
  useMutation,
  type UseMutationResult,
  useQueryClient,
} from "@tanstack/react-query"
import { usePathname, useRouter } from "next/navigation"
import {
  createContext,
  type PropsWithChildren,
  useContext,
  useEffect,
  useState,
} from "react"

type AuthContextValue = {
  isAuthenticated: boolean
  user: User | null
  isLoading: boolean
  login: (input: LoginSchemaInput) => Promise<AuthResponse<User>>
  logout: () => Promise<void>
  signup: (input: SignupSchemaInput) => Promise<void>
  loginMutation: UseMutationResult<
    AuthResponse<User>,
    Error,
    LoginSchemaInput,
    unknown
  >
  logoutMutation: UseMutationResult<void, Error, void, unknown>
  signupMutation: UseMutationResult<
    AuthResponse<RegisteredUser>,
    Error,
    SignupSchemaInput,
    unknown
  >
}

const AuthContext = createContext<AuthContextValue | null>(null)

export const AuthProvider = ({ children }: PropsWithChildren) => {
  const queryClient = useQueryClient()
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const router = useRouter()
  const pathname = usePathname()
  const loginMutation = useMutation(api.auth.loginMutationOptions())
  const signupMutation = useMutation(api.auth.signupMutationOptions())
  const logoutMutation = useMutation(api.auth.logoutMutationOptions())

  const login = async (input: LoginSchemaInput) => {
    const session = await loginMutation.mutateAsync(input)
    if (session.payload.role !== "admin") {
      throw new ApiError(403, {
        message: "هذا الحساب ليس مسؤولاً",
        code: "FORBIDDEN",
      })
    }

    queryClient.clear()
    setAccessToken(session.accessToken)
    setUser(session.payload)
    router.replace("/")
    return session
  }

  const signup = async (input: SignupSchemaInput) => {
    const session = await signupMutation.mutateAsync(input)
    queryClient.removeQueries()
    setAccessToken(session.accessToken)
    setUser(session.payload)
  }

  const logout = async () => {
    try {
      await logoutMutation.mutateAsync()
    } finally {
      clearAccessToken()
      queryClient.clear()
      setUser(null)
    }
  }

  useEffect(
    () =>
      onSessionExpired(() => {
        router.replace("/login")
        queryClient.clear()
        setUser(null)
      }),
    [queryClient, router]
  )

  useEffect(() => {
    let mounted = true
    refreshSession()
      .then((user) => {
        if (pathname === "/login" && user.role === "admin") {
          router.replace("/")
        } else if (pathname === "/login") {
          router.replace("/unauthorized")
        }
        mounted && setUser(user)
      })
      .catch(() => {
        mounted && setUser(null)
        router.replace("/login")
      })
      .finally(() => mounted && setIsLoading(false))
    return () => {
      mounted = false
    }
  }, [])
  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        isAuthenticated: user !== null,
        login,
        loginMutation,
        logout,
        logoutMutation,
        signup,
        signupMutation,
      }}
    >
      {!isLoading && children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider")
  }

  return context
}

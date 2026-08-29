"use client"

import { useRouter } from "next/navigation"
import { type PropsWithChildren, type ReactNode, useEffect } from "react"
import { useAuth } from "./auth.provider"

type AuthGuardProps = PropsWithChildren<{
  fallback?: ReactNode
  redirectTo?: string
  requiredRole?: "admin" | "user"
}>

export function AuthGuard({
  children,
  fallback = null,
  redirectTo = "/login",
  requiredRole = "admin",
}: AuthGuardProps) {
  const router = useRouter()
  const { isAuthenticated, isLoading, user } = useAuth()

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.replace(redirectTo)
      return
    }

    if (!isLoading && user && requiredRole && user.role !== requiredRole) {
      router.replace("/unauthorized")
    }
  }, [isAuthenticated, isLoading, redirectTo, requiredRole, router, user?.role])

  if (isLoading) return fallback
  if (!isAuthenticated) return null
  if (requiredRole && user?.role !== requiredRole) return null

  return children
}

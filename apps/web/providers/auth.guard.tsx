"use client"

import { useRouter } from "next/navigation"
import { type PropsWithChildren, type ReactNode, useEffect } from "react"
import { useAuth } from "./auth.provider"

type AuthGuardProps = PropsWithChildren<{
  fallback?: ReactNode
  redirectTo?: string
}>

export function AuthGuard({
  children,
  fallback = null,
  redirectTo = "/login",
}: AuthGuardProps) {
  const router = useRouter()
  const { isAuthenticated, isLoading } = useAuth()

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.replace(redirectTo)
    }
  }, [isAuthenticated, isLoading, redirectTo, router])

  if (isLoading) return fallback
  if (!isAuthenticated) return null

  return children
}

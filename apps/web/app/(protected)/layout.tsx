import { AuthGuard } from "@/providers/auth.guard"
import { Sidebar } from "@/components/sidebar"
import type { PropsWithChildren } from "react"

export default function ProtectedRoutesLayout({ children }: PropsWithChildren) {
  return (
    <AuthGuard>
      <div className="flex min-h-screen bg-muted">
        <Sidebar />
        <main className="min-w-0 flex-1 p-4">{children}</main>
      </div>
    </AuthGuard>
  )
}

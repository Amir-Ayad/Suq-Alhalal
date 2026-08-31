"use client"

import { useAuth } from "@/providers/auth.provider"
import { Button } from "@repo/ui/components/button"
import { cn } from "@repo/ui/lib/utils"
import { FileText, LayoutDashboard, LogOut, Users } from "lucide-react"
import { useRouter } from "next/navigation"
import { SidebarHeader } from "./sidebar-header"
import { SidebarLink } from "./sidebar-link"

const links = [
  { href: "/", label: "نظرة عامة", icon: LayoutDashboard },
  { href: "/listings", label: "إدارة الإعلانات", icon: FileText },
  { href: "/users", label: "المستخدمون", icon: Users },
]

export function Sidebar() {
  const router = useRouter()
  const { logout, logoutMutation } = useAuth()

  const handleLogout = async () => {
    try {
      await logout()
    } finally {
      router.replace("/login")
    }
  }

  return (
    <aside className="sticky inset-s-0 top-0 flex h-screen w-64 shrink-0 flex-col border-l border-border bg-white">
      <SidebarHeader />
      <nav
        className="flex flex-1 flex-col gap-1 px-3 py-5"
        aria-label="التنقل الرئيسي"
      >
        {links.map((link) => (
          <SidebarLink key={link.href} {...link} />
        ))}
      </nav>
      <div className="border-t border-border p-3 py-2">
        <Button
          type="button"
          variant="ghost"
          size={"lg"}
          className={cn(
            "w-full justify-start gap-3 text-destructive hover:bg-destructive/10 hover:text-destructive"
          )}
          onClick={handleLogout}
          disabled={logoutMutation.isPending}
        >
          <LogOut className="size-4" />
          <span>
            {logoutMutation.isPending ? "جارِ تسجيل الخروج..." : "تسجيل الخروج"}
          </span>
        </Button>
      </div>
    </aside>
  )
}

import { Toaster } from "@repo/ui/components/sonner"
import "@repo/ui/globals.css"
import type { ReactNode } from "react"
import { Providers } from "../providers"

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode
}>) {
  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning>
      <body className="bg-background">
        <Providers>
          <Toaster richColors />
          {children}
        </Providers>
      </body>
    </html>
  )
}

import { logoIconPrimarySvg as LogoIcon } from "@repo/ui/assets"
import Link from "next/link"

export function SidebarHeader() {
  return (
    <div className="border-b border-border px-5 py-5">
      <Link href={"/"} className="flex items-center gap-2">
        <LogoIcon width={38} height={38} aria-hidden="true" />
        <span className="text-lg font-bold text-primary">سوق الحلال</span>
      </Link>
    </div>
  )
}

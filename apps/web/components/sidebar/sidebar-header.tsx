import { logoIconPrimarySvg as LogoIcon } from "@repo/ui/assets"

export function SidebarHeader() {
  return (
    <div className="flex items-center gap-3 border-b border-border px-5 py-5">
      <LogoIcon width={38} height={38} aria-hidden="true" />
      <span className="text-lg font-bold text-primary">سوق الحلال</span>
    </div>
  )
}

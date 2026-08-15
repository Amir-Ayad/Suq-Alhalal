declare module "*.png" {
  const source: number
  export default source
}

declare module "*.svg" {
  import type { ComponentType } from "react"

  const component: ComponentType<Record<string, unknown>>
  export default component
}

export * from "./navbar"

export const hiddenTabRoutes = [
  {
    name: "messages/[id]",
    options: { href: null },
  },
  {
    name: "my-posts",
    options: { href: null },
  },
  {
    name: "verification/index",
    options: { href: null },
  },
  {
    name: "verification/pending",
    options: { href: null },
  },
] as const

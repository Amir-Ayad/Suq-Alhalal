export * from "./navbar"

export const hiddenTabRoutes = [
  {
    name: "messages/[id]",
    options: {
      href: null,
      animation: "shift",
      tabBarStyle: { display: "none" },
    },
  },
  {
    name: "my-listings",
    options: { href: null, animation: "shift" },
  },
  {
    name: "verification/index",
    options: { href: null, animation: "shift" },
  },
  {
    name: "verification/pending",
    options: { href: null, animation: "shift" },
  },
] as const

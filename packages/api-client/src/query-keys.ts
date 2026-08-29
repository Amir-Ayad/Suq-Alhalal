export const apiQueryKeys = {
  auth: {
    all: ["auth"] as const,
    login: () => ["auth", "login"] as const,
    signup: () => ["auth", "signup"] as const,
    refresh: () => ["auth", "refresh"] as const,
    logout: () => ["auth", "logout"] as const,
    mobileLogin: () => ["auth", "mobile", "login"] as const,
    mobileSignup: () => ["auth", "mobile", "signup"] as const,
    mobileRefresh: () => ["auth", "mobile", "refresh"] as const,
    mobileLogout: () => ["auth", "mobile", "logout"] as const,
  },
  conversations: {
    all: ["conversations"] as const,
    list: () => ["conversations", "list"] as const,
    detail: (conversationId: string) =>
      ["conversations", "detail", conversationId] as const,
    messages: (conversationId: string) =>
      ["conversations", conversationId, "messages"] as const,
    participants: (conversationId: string) =>
      ["conversations", conversationId, "participants"] as const,
    create: () => ["conversations", "create"] as const,
    delete: () => ["conversations", "delete"] as const,
    sendMessage: () => ["conversations", "send-message"] as const,
    deleteMessage: () => ["conversations", "delete-message"] as const,
    addParticipant: () => ["conversations", "add-participant"] as const,
    removeParticipant: () => ["conversations", "remove-participant"] as const,
  },
  listings: {
    all: ["listings"] as const,
    list: (params: unknown) => ["listings", "list", params] as const,
    publicList: (params: unknown) => ["listings", "public", params] as const,
    mine: (params: unknown) => ["listings", "mine", params] as const,
    mineInfinite: () => ["listings", "mine", "infinite"] as const,
    create: () => ["listings", "create"] as const,
    delete: () => ["listings", "delete"] as const,
  },
  users: {
    all: ["users"] as const,
    list: (params: unknown) => ["users", "list", params] as const,
  },
  favorites: {
    all: ["favorites"] as const,
    addListing: ["favorites", "add-listing"] as const,
    delete: ["favorites", "delete"] as const,
    infinite: ["favorites", "infinite"],
  },
  dashboard: {
    all: ["dashboard"] as const,
    stats: ["dashboard", "stats"] as const,
    charts: ["dashboard", "charts"] as const,
  },
} as const

export const apiQueryKeys = {
  auth: {
    all: ["auth"] as const,
    login: () => ["auth", "login"] as const,
    signup: () => ["auth", "signup"] as const,
    refresh: () => ["auth", "refresh"] as const,
    logout: () => ["auth", "logout"] as const,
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
} as const

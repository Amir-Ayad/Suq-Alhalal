import type {
  Conversation,
  ConversationMessage,
  ConversationParticipant,
} from "@repo/types"
import type {
  AddParticipantInput,
  CreateConversationInput,
  CreateMessageInput,
} from "@repo/validation"
import { mutationOptions, queryOptions } from "@tanstack/react-query"
import type { ApiClient } from "../client.js"
import { API_PATHS, QUERY_STALE_TIME } from "../config.js"
import { apiQueryKeys } from "../query-keys.js"
import { BaseApi } from "./base.api.js"

export class ConversationsApi extends BaseApi {
  constructor(client: ApiClient) {
    super(client, API_PATHS.conversations)
  }

  getAll = () => this.client.requestPayload<Conversation[]>(this.path())

  getOne = (conversationId: string) =>
    this.client.requestPayload<Conversation>(this.path(`/${conversationId}`))

  create = (body: CreateConversationInput) =>
    this.client.requestPayload<Conversation>(this.path(), {
      method: "POST",
      body,
    })

  deleteOne = (conversationId: string) =>
    this.client.requestPayload<{ id: string }>(
      this.path(`/${conversationId}`),
      { method: "DELETE" }
    )

  getMessages = (conversationId: string) =>
    this.client.requestPayload<ConversationMessage[]>(
      this.path(`/${conversationId}/messages`)
    )

  sendMessage = (conversationId: string, body: CreateMessageInput) =>
    this.client.requestPayload<ConversationMessage>(
      this.path(`/${conversationId}/messages`),
      { method: "POST", body }
    )

  deleteMessage = (conversationId: string, messageId: string) =>
    this.client.requestPayload<ConversationMessage>(
      this.path(`/${conversationId}/messages/${messageId}`),
      { method: "DELETE" }
    )

  getParticipants = (conversationId: string) =>
    this.client.requestPayload<ConversationParticipant[]>(
      this.path(`/${conversationId}/participants`)
    )

  addParticipant = (conversationId: string, input: AddParticipantInput) =>
    this.client.requestPayload<ConversationParticipant>(
      this.path(`/${conversationId}/participants`),
      { method: "POST", body: input }
    )

  removeParticipant = (conversationId: string, participantId: string) =>
    this.client.requestPayload<ConversationParticipant>(
      this.path(`/${conversationId}/participants/${participantId}`),
      { method: "DELETE" }
    )

  allQueryOptions = () =>
    queryOptions({
      queryKey: apiQueryKeys.conversations.list(),
      queryFn: this.getAll,
      staleTime: QUERY_STALE_TIME.conversations,
    })

  oneQueryOptions = (conversationId: string) =>
    queryOptions({
      queryKey: apiQueryKeys.conversations.detail(conversationId),
      queryFn: () => this.getOne(conversationId),
      staleTime: QUERY_STALE_TIME.conversation,
    })

  messagesQueryOptions = (conversationId: string) =>
    queryOptions({
      queryKey: apiQueryKeys.conversations.messages(conversationId),
      queryFn: () => this.getMessages(conversationId),
      staleTime: QUERY_STALE_TIME.messages,
    })

  participantsQueryOptions = (conversationId: string) =>
    queryOptions({
      queryKey: apiQueryKeys.conversations.participants(conversationId),
      queryFn: () => this.getParticipants(conversationId),
      staleTime: QUERY_STALE_TIME.participants,
    })

  createMutationOptions = () =>
    mutationOptions({
      mutationKey: apiQueryKeys.conversations.create(),
      mutationFn: this.create,
    })

  deleteMutationOptions = () =>
    mutationOptions({
      mutationKey: apiQueryKeys.conversations.delete(),
      mutationFn: this.deleteOne,
    })

  sendMessageMutationOptions = () =>
    mutationOptions({
      mutationKey: apiQueryKeys.conversations.sendMessage(),
      mutationFn: ({
        conversationId,
        input,
      }: {
        conversationId: string
        input: CreateMessageInput
      }) => this.sendMessage(conversationId, input),
    })

  deleteMessageMutationOptions = () =>
    mutationOptions({
      mutationKey: apiQueryKeys.conversations.deleteMessage(),
      mutationFn: ({
        conversationId,
        messageId,
      }: {
        conversationId: string
        messageId: string
      }) => this.deleteMessage(conversationId, messageId),
    })

  addParticipantMutationOptions = () =>
    mutationOptions({
      mutationKey: apiQueryKeys.conversations.addParticipant(),
      mutationFn: ({
        conversationId,
        input,
      }: {
        conversationId: string
        input: AddParticipantInput
      }) => this.addParticipant(conversationId, input),
    })

  removeParticipantMutationOptions = () =>
    mutationOptions({
      mutationKey: apiQueryKeys.conversations.removeParticipant(),
      mutationFn: ({
        conversationId,
        participantId,
      }: {
        conversationId: string
        participantId: string
      }) => this.removeParticipant(conversationId, participantId),
    })
}

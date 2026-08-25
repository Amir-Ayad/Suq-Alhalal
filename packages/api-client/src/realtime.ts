import type { ServerEvent } from "@repo/types"
import type { ClientEvent } from "@repo/validation"

export type RealtimeStatus = "disconnected" | "connecting" | "connected"

export type RealtimeClientOptions = {
  baseURL: string
  path?: string
  reconnectDelayMs?: number
  getAccessToken?: () => string | null | Promise<string | null>
  createSocket: (url: string, accessToken: string | null) => WebSocket
}

type EventListener = (event: ServerEvent) => void
type StatusListener = (status: RealtimeStatus) => void
const SOCKET_OPEN = 1
const SOCKET_CLOSED = 3

const isServerEvent = (value: unknown): value is ServerEvent => {
  if (!value || typeof value !== "object" || !("type" in value)) return false

  return (
    value.type === "message.ack" ||
    value.type === "message.created" ||
    value.type === "error"
  )
}

export const createRealtimeURL = (baseURL: string, path = "/v1/realtime") => {
  const url = new URL(path, baseURL)

  if (url.protocol === "http:") url.protocol = "ws:"
  else if (url.protocol === "https:") url.protocol = "wss:"
  else throw new Error("Realtime base URL must use HTTP or HTTPS")

  return url.toString()
}

export class RealtimeClient {
  private socket: WebSocket | null = null
  private reconnectTimer: ReturnType<typeof setTimeout> | null = null
  private maintainConnection = false
  private connectionAttempt = 0
  private eventListeners = new Set<EventListener>()
  private statusListeners = new Set<StatusListener>()
  private currentStatus: RealtimeStatus = "disconnected"

  constructor(private readonly options: RealtimeClientOptions) {}

  get status() {
    return this.currentStatus
  }

  connect = async () => {
    this.maintainConnection = true
    this.clearReconnectTimer()
    if (this.currentStatus !== "disconnected") return

    const attempt = ++this.connectionAttempt
    this.setStatus("connecting")

    try {
      const accessToken = (await this.options.getAccessToken?.()) ?? null
      if (attempt !== this.connectionAttempt) return

      const socket = this.options.createSocket(
        createRealtimeURL(this.options.baseURL, this.options.path),
        accessToken
      )
      this.socket = socket

      socket.onopen = () => {
        if (this.socket === socket) this.setStatus("connected")
      }

      socket.onmessage = ({ data }) => {
        if (this.socket !== socket || typeof data !== "string") return

        try {
          const event: unknown = JSON.parse(data)
          if (isServerEvent(event)) {
            this.eventListeners.forEach((listener) => listener(event))
          }
        } catch {
          // Ignore malformed server events and keep the connection alive.
        }
      }

      socket.onclose = () => {
        this.handleSocketClosed(socket)
      }

      socket.onerror = () => {
        if (this.socket === socket && socket.readyState === SOCKET_CLOSED) {
          this.handleSocketClosed(socket)
        }
      }
    } catch (error) {
      if (attempt === this.connectionAttempt) {
        this.socket = null
        this.setStatus("disconnected")
        this.scheduleReconnect()
      }
      throw error
    }
  }

  disconnect = () => {
    this.maintainConnection = false
    this.clearReconnectTimer()
    this.connectionAttempt += 1
    const socket = this.socket
    this.socket = null
    socket?.close(1000, "Client disconnected")
    this.setStatus("disconnected")
  }

  send = (event: ClientEvent) => {
    if (!this.socket || this.socket.readyState !== SOCKET_OPEN) {
      throw new Error("Realtime connection is not open")
    }

    this.socket.send(JSON.stringify(event))
  }

  subscribe = (listener: EventListener) => {
    this.eventListeners.add(listener)
    return () => {
      this.eventListeners.delete(listener)
    }
  }

  subscribeToStatus = (listener: StatusListener) => {
    this.statusListeners.add(listener)
    listener(this.currentStatus)
    return () => {
      this.statusListeners.delete(listener)
    }
  }

  private setStatus(status: RealtimeStatus) {
    if (status === this.currentStatus) return
    this.currentStatus = status
    this.statusListeners.forEach((listener) => listener(status))
  }

  private handleSocketClosed(socket: WebSocket) {
    if (this.socket !== socket) return
    this.socket = null
    this.setStatus("disconnected")
    this.scheduleReconnect()
  }

  private scheduleReconnect() {
    if (!this.maintainConnection || this.reconnectTimer) return

    this.reconnectTimer = setTimeout(() => {
      this.reconnectTimer = null
      void this.connect().catch(() => undefined)
    }, this.options.reconnectDelayMs ?? 2_000)
  }

  private clearReconnectTimer() {
    if (!this.reconnectTimer) return
    clearTimeout(this.reconnectTimer)
    this.reconnectTimer = null
  }
}

export const createRealtimeClient = (options: RealtimeClientOptions) =>
  new RealtimeClient(options)

export type { ServerEvent } from "@repo/types"
export type { ClientEvent } from "@repo/validation"

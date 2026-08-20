import type { ApiClient } from "../client.js"

export abstract class BaseApi {
  constructor(
    protected readonly client: ApiClient,
    private readonly basePath: string
  ) {}

  protected path(segment = "") {
    const normalizedSegment = segment.replace(/^\/+/, "")
    return normalizedSegment
      ? `${this.basePath}/${normalizedSegment}`
      : this.basePath
  }
}

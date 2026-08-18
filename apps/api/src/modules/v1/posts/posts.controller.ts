import { GetAllPostsParams } from "@repo/types"
import { FastifyReply, FastifyRequest } from "fastify"
import { paginatedResponse } from "../../../utils/response.util.js"
import { PostsService } from "./posts.service.js"

export class PostsController {
  constructor(private readonly postsService: PostsService) {}

  getAll = async (
    req: FastifyRequest<{ Querystring: GetAllPostsParams }>,
    reply: FastifyReply
  ) => {
    const { limit, page, posts, total } = await this.postsService.getAll(
      req.query
    )
    reply.status(200).send(paginatedResponse(posts, total, { page, limit }))
  }
}

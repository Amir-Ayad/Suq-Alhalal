import type { GetAllUsersParams } from "@repo/types"
import type { FastifyReply, FastifyRequest } from "fastify"
import { paginatedResponse } from "../../../utils/response.util.js"
import { UsersService } from "./users.service.js"

export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  getAll = async (
    req: FastifyRequest<{ Querystring: GetAllUsersParams }>,
    reply: FastifyReply
  ) => {
    const { users, total, page, limit } = await this.usersService.getAll(req.query)
    reply.status(200).send(paginatedResponse(users, Number(total), { page, limit }))
  }
}

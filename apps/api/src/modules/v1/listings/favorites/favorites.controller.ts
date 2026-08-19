import { FastifyReply, FastifyRequest } from "fastify"
import { successResponse } from "../../../../utils/response.util.js"
import { FavoritesService } from "./favorites.service.js"

type ListingParams = {
  listingId: string
}

export class FavoritesController {
  constructor(private readonly favoritesService: FavoritesService) {}

  getAll = async (req: FastifyRequest, reply: FastifyReply) => {
    const favorites = await this.favoritesService.getAll(req.user.sub)
    return reply.send(successResponse(favorites))
  }

  create = async (
    req: FastifyRequest<{ Params: ListingParams }>,
    reply: FastifyReply
  ) => {
    const favorite = await this.favoritesService.create(
      req.params.listingId,
      req.user.sub
    )
    return reply.status(201).send(successResponse(favorite))
  }

  deleteOne = async (
    req: FastifyRequest<{ Params: ListingParams }>,
    reply: FastifyReply
  ) => {
    const favorite = await this.favoritesService.deleteOne(
      req.params.listingId,
      req.user.sub
    )
    return reply.send(successResponse(favorite))
  }
}

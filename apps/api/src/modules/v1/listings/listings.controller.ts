import { GetAllListingsParams } from "@repo/types"
import { CreateListingInput, UpdateListingInput } from "@repo/validation"
import { FastifyReply, FastifyRequest } from "fastify"
import { HttpError } from "../../../errors/http.js"
import {
  paginatedResponse,
  successResponse,
} from "../../../utils/response.util.js"
import { ListingsService } from "./listings.service.js"

export class ListingsController {
  constructor(private readonly listingsService: ListingsService) {}

  getAll = async (
    req: FastifyRequest<{ Querystring: GetAllListingsParams }>,
    reply: FastifyReply
  ) => {
    const token = req.headers?.authorization
    if (token) {
      try {
        await req.jwtVerify()
      } catch (error) {
        throw HttpError.unauthorized("المصادقة مطلوبة", "UNAUTHORIZED")
      }
    }
    const { limit, page, listings, total } = await this.listingsService.getAll({
      ...req.query,
      userId: req?.user?.sub,
    })
    reply.status(200).send(paginatedResponse(listings, total, { page, limit }))
  }

  getMine = async (
    req: FastifyRequest<{ Querystring: GetAllListingsParams }>,
    reply: FastifyReply
  ) => {
    const { limit, page, listings, total } = await this.listingsService.getMine(
      {
        ...req.query,
        userId: req?.user?.sub,
      }
    )
    reply.status(200).send(paginatedResponse(listings, total, { page, limit }))
  }

  getOne = async (
    req: FastifyRequest<{ Params: { id: string } }>,
    reply: FastifyReply
  ) => {
    const id = req?.params?.id
    const listing = await this.listingsService.getOne(id)
    reply.status(200).send(successResponse(listing))
  }

  create = async (
    req: FastifyRequest<{ Body: CreateListingInput }>,
    reply: FastifyReply
  ) => {
    const body = req?.body
    if (!body) throw HttpError.badRequest("المدخلات مطلوبة!")
    const userId = req.user.sub
    const listing = await this.listingsService.create(body, userId)
    return reply.status(201).send(successResponse(listing))
  }

  update = async (
    req: FastifyRequest<{ Body: UpdateListingInput; Params: { id: string } }>,
    reply: FastifyReply
  ) => {
    const body = req.body
    if (!body) throw HttpError.badRequest("المدخلات مطلوبة!")
    const userId = req.user.sub
    const listingId = req.params.id
    const listing = await this.listingsService.update(body, userId, listingId)
    return reply.status(200).send(successResponse(listing))
  }

  deleteOne = async (
    req: FastifyRequest<{ Params: { id: string } }>,
    reply: FastifyReply
  ) => {
    const deletedListing = await this.listingsService.deleteOne(
      req.params.id,
      req.user.sub
    )
    return reply.status(200).send(successResponse(deletedListing))
  }

  deleteUsersAllListings = async (req: FastifyRequest, reply: FastifyReply) => {
    const userId = req.user.sub
    const result = await this.listingsService.deleteUsersAllListings(userId)
    return reply.status(200).send(successResponse(result))
  }

  deleteAll = async (_req: FastifyRequest, reply: FastifyReply) => {
    const result = await this.listingsService.deleteAll()
    return reply.status(200).send(successResponse(result))
  }
}

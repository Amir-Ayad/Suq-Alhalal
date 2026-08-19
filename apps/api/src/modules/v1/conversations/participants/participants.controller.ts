import { FastifyReply, FastifyRequest } from "fastify"
import { successResponse } from "../../../../utils/response.util.js"
import { ParticipantsService } from "./participants.service.js"

// participantId is present only on the nested delete route.
type ParticipantParams = { conversationId: string; participantId?: string }
type AddParticipantBody = { userId: string }

// Converts participant HTTP input into service calls and standard responses.
export class ParticipantsController {
  constructor(private readonly participantsService: ParticipantsService) {}

  // Lists memberships after the service verifies the requester is a member.
  getAll = async (
    req: FastifyRequest<{ Params: ParticipantParams }>,
    reply: FastifyReply
  ) => {
    const participants = await this.participantsService.getAll(
      req.params.conversationId,
      req.user.sub
    )
    return reply.send(successResponse(participants))
  }

  // Adds the body user ID to the conversation and responds with 201.
  add = async (
    req: FastifyRequest<{
      Params: ParticipantParams
      Body: AddParticipantBody
    }>,
    reply: FastifyReply
  ) => {
    const participant = await this.participantsService.add(
      req.params.conversationId,
      req.user.sub,
      req.body.userId
    )
    return reply.status(201).send(successResponse(participant))
  }

  // The delete route guarantees participantId exists despite its shared type.
  remove = async (
    req: FastifyRequest<{ Params: ParticipantParams }>,
    reply: FastifyReply
  ) => {
    const participant = await this.participantsService.remove(
      req.params.conversationId,
      req.user.sub,
      req.params.participantId!
    )
    return reply.send(successResponse(participant))
  }
}

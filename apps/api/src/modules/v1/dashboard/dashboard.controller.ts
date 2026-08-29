import { FastifyReply, FastifyRequest } from "fastify"
import { successResponse } from "../../../utils/response.util.js"
import { DashboardService } from "./dashboard.service.js"

export class DashboardController {
  constructor(private readonly dashboardService: DashboardService) {}
  getStats = async (_req: FastifyRequest, reply: FastifyReply) => {
    const stats = await this.dashboardService.getStats()
    reply.status(200).send(successResponse(stats))
  }

  getCharts = async (_req: FastifyRequest, reply: FastifyReply) => {
    const charts = await this.dashboardService.getCharts()
    reply.status(200).send(successResponse(charts))
  }

  getRecentListings = async () => {
    // TODO: Return recent listings with successResponse.
  }
}

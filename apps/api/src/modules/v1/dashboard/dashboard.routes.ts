import { FastifyInstance } from "fastify"
import { requireRole } from "../../../auth/authorization.js"
import { DashboardController } from "./dashboard.controller.js"
import { DashboardService } from "./dashboard.service.js"

export default function dashboardRoutes(app: FastifyInstance) {
  // TODO: Create DashboardService and DashboardController.
  const dashboardService = new DashboardService(app.db)
  const dashboardController = new DashboardController(dashboardService)
  app.get("/stats", {
    preHandler: [app.authenticate, requireRole("admin")],
    handler: dashboardController.getStats,
  })

  app.get("/charts", {
    preHandler: [app.authenticate, requireRole("admin")],
    handler: dashboardController.getCharts,
  })

  // TODO: Register admin-only GET /stats, GET /charts, and GET /recent-listings routes.
}

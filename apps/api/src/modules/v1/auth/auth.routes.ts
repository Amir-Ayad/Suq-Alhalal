import { FastifyInstance } from "fastify"
import { AuthController } from "./auth.controller.js"
import { AuthService } from "./auth.service.js"

export default function authRoutes(app: FastifyInstance) {
  const authService = new AuthService(app.db)
  const authController = new AuthController(authService)

  app.post("/login", authController.login)
  app.post("/signup", authController.signup)
  app.post("/refresh", authController.refresh)
  app.post("/logout", authController.logout)

  app.post("/mobile/login", authController.mobileLogin)
  app.post("/mobile/signup", authController.mobileSignup)
  app.post("/mobile/refresh", authController.mobileRefresh)
  app.post("/mobile/logout", authController.mobileLogout)

  app.delete("/account", {
    preHandler: app.authenticate,
    handler: authController.deleteAccount,
  })
}

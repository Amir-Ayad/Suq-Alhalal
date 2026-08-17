import jwt from "@fastify/jwt"
import { FastifyInstance, FastifyRequest } from "fastify"
import { env } from "../config/env.config.js"
import { HttpError } from "../errors/http.js"
import fastifyPlugin from "fastify-plugin"

async function authPlugin(app: FastifyInstance) {
  await app.register(jwt, {
    secret: env.JWT_SECRET,
    sign: {
      algorithm: "HS256",
      expiresIn: env.JWT_EXPIRES_IN,
      iss: env.JWT_ISSUER,
      aud: env.JWT_AUDIENCE,
    },
    verify: {
      algorithms: ["HS256"],
      allowedIss: env.JWT_ISSUER,
      allowedAud: env.JWT_AUDIENCE,
    },
  })

  app.decorate("authenticate", async (req: FastifyRequest) => {
    try {
      await req.jwtVerify()
    } catch {
      throw HttpError.unauthorized("المصادقة مطلوبة", "UNAUTHORIZED")
    }
  })
}

export default fastifyPlugin(authPlugin, {
  name: "auth",
})

import {
  LoginSchema,
  LoginSchemaInput,
  RefreshTokenInput,
  RefreshTokenSchema,
  SignupSchemaInput,
} from "@repo/validation/auth"
import { FastifyReply, FastifyRequest } from "fastify"
import {
  REFRESH_COOKIE,
  refreshCookieOptions,
} from "../../../auth/refreshCookie.js"
import { HttpError } from "../../../errors/http.js"
import { successResponse } from "../../../utils/response.util.js"
import { AuthService } from "./auth.service.js"

const authResponse = <TUser>(
  user: TUser,
  accessToken: string,
  refreshToken?: string
) =>
  successResponse(user, {
    accessToken,
    ...(refreshToken ? { refreshToken } : {}),
  })

export class AuthController {
  constructor(private readonly authService: AuthService) {}

  login = async (
    req: FastifyRequest<{ Body: LoginSchemaInput }>,
    reply: FastifyReply
  ) => {
    const parsed = LoginSchema.safeParse(req.body)

    if (!parsed.success) {
      throw HttpError.fromZod(parsed.error, "خطأ بالمدخلات")
    }

    const user = await this.authService.login(parsed.data.phoneNumber)
    const session = await this.authService.createSession(user.id)
    const accessToken = await reply.jwtSign({ sub: user.id, role: user.role })

    reply.setCookie(
      REFRESH_COOKIE,
      session.refreshToken,
      refreshCookieOptions()
    )
    reply.status(200).send(authResponse(user, accessToken))
  }

  signup = async (
    req: FastifyRequest<{ Body: SignupSchemaInput }>,
    reply: FastifyReply
  ) => {
    const session = await this.authService.signup(req.body)
    const accessToken = await reply.jwtSign({
      sub: session.user.id,
      role: session.user.role,
    })

    reply.setCookie(
      REFRESH_COOKIE,
      session.refreshToken,
      refreshCookieOptions()
    )
    reply.status(201).send(authResponse(session.user, accessToken))
  }

  refresh = async (req: FastifyRequest, reply: FastifyReply) => {
    const session = await this.authService.rotateSession(
      req.cookies[REFRESH_COOKIE]
    )

    if (!session.ok) {
      throw HttpError.unauthorized(
        "جلسة غير صالحة أو منتهية الصلاحية",
        "INVALID_REFRESH_TOKEN"
      )
    }

    const accessToken = await reply.jwtSign({
      sub: session.user.id,
      role: session.user.role,
    })
    const maxAge = Math.max(
      0,
      Math.ceil((session.expiresAt.getTime() - Date.now()) / 1000)
    )

    reply.setCookie(
      REFRESH_COOKIE,
      session.refreshToken,
      refreshCookieOptions(maxAge)
    )
    reply.status(200).send(authResponse(session.user, accessToken))
  }

  logout = async (req: FastifyRequest, reply: FastifyReply) => {
    await this.authService.revokeSession(req.cookies[REFRESH_COOKIE])
    reply.clearCookie(REFRESH_COOKIE, refreshCookieOptions(0))
    reply.status(204).send()
  }

  mobileLogin = async (
    req: FastifyRequest<{ Body: LoginSchemaInput }>,
    reply: FastifyReply
  ) => {
    const parsed = LoginSchema.safeParse(req.body)

    if (!parsed.success) {
      throw HttpError.fromZod(parsed.error, "خطأ بالمدخلات")
    }

    const user = await this.authService.login(parsed.data.phoneNumber)
    const session = await this.authService.createSession(user.id)
    const accessToken = await reply.jwtSign({
      sub: user.id,
      role: user.role,
    })

    reply
      .status(200)
      .send(authResponse(user, accessToken, session.refreshToken))
  }

  mobileSignup = async (
    req: FastifyRequest<{ Body: SignupSchemaInput }>,
    reply: FastifyReply
  ) => {
    const session = await this.authService.signup(req.body)
    const accessToken = await reply.jwtSign({
      sub: session.user.id,
      role: session.user.role,
    })

    reply
      .status(201)
      .send(authResponse(session.user, accessToken, session.refreshToken))
  }

  mobileRefresh = async (
    req: FastifyRequest<{ Body: RefreshTokenInput }>,
    reply: FastifyReply
  ) => {
    const parsed = RefreshTokenSchema.safeParse(req.body)

    if (!parsed.success) {
      throw HttpError.fromZod(parsed.error, "خطأ بالمدخلات")
    }

    const session = await this.authService.rotateSession(
      parsed.data.refreshToken
    )

    if (!session.ok) {
      throw HttpError.unauthorized(
        "جلسة غير صالحة أو منتهية الصلاحية",
        "INVALID_REFRESH_TOKEN"
      )
    }

    const accessToken = await reply.jwtSign({
      sub: session.user.id,
      role: session.user.role,
    })

    reply
      .status(200)
      .send(authResponse(session.user, accessToken, session.refreshToken))
  }

  mobileLogout = async (
    req: FastifyRequest<{ Body: RefreshTokenInput }>,
    reply: FastifyReply
  ) => {
    const parsed = RefreshTokenSchema.safeParse(req.body)

    if (!parsed.success) {
      throw HttpError.fromZod(parsed.error, "خطأ بالمدخلات")
    }

    await this.authService.revokeSession(parsed.data.refreshToken)
    reply.status(204).send()
  }
  deleteAccount = async (req: FastifyRequest, reply: FastifyReply) => {
    await this.authService.deleteAccount(req.user.sub)
    reply.clearCookie(REFRESH_COOKIE, refreshCookieOptions(0))
    return reply.status(204).send()
  }
}

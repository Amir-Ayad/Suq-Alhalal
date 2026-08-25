import { DB_CONSTRAINTS } from "@repo/constants"
import { authSessions, Database, users } from "@repo/database"
import { signupSchema, SignupSchemaInput } from "@repo/validation"
import { and, eq, isNull } from "drizzle-orm"
import { REFRESH_TTL_MS } from "../../../auth/refreshCookie.js"
import {
  createRefreshToken,
  hashesMatch,
  hashRefreshToken,
  parseRefreshToken,
} from "../../../auth/refreshToken.js"
import { handleDatabaseError } from "../../../errors/database-errors-handler.js"
import { HttpError } from "../../../errors/http.js"

const authUserColumns = {
  id: users.id,
  firstName: users.firstName,
  lastName: users.lastName,
  phoneNumber: users.phoneNumber,
  state: users.state,
  type: users.type,
  role: users.role,
  createdAt: users.createdAt,
  updatedAt: users.updatedAt,
}

export class AuthService {
  constructor(private readonly db: Database) {}

  async createSession(userId: string) {
    const token = createRefreshToken()
    const expiresAt = new Date(Date.now() + REFRESH_TTL_MS)
    await this.db.insert(authSessions).values({
      id: token.sessionId,
      userId,
      tokenHash: token.tokenHash,
      expiresAt,
    })

    return { refreshToken: token.raw, expiresAt }
  }

  async rotateSession(rawToken?: string) {
    const parsed = parseRefreshToken(rawToken)

    if (!parsed) {
      throw HttpError.unauthorized(
        "جلسة غير صالحة أو منتهية الصلاحية",
        "INVALID_REFRESH_TOKEN"
      )
    }
    return this.db.transaction(async (tx) => {
      const [session] = await tx
        .select()
        .from(authSessions)
        .where(eq(authSessions.id, parsed.sessionId))

      if (!session || session.revokedAt || session.expiresAt <= new Date()) {
        return { ok: false as const }
      }

      const presentedHash = hashRefreshToken(parsed.secret)

      if (!hashesMatch(presentedHash, session.tokenHash)) {
        await tx
          .update(authSessions)
          .set({ revokedAt: new Date() })
          .where(eq(authSessions.id, session.id))

        return { ok: false as const }
      }

      const [user] = await tx
        .select(authUserColumns)
        .from(users)
        .where(eq(users.id, session.userId))
        .limit(1)

      if (!user) {
        await tx
          .update(authSessions)
          .set({ revokedAt: new Date() })
          .where(eq(authSessions.id, session.id))

        return { ok: false as const }
      }

      const nextRefreshToken = createRefreshToken(session.id)

      await tx
        .update(authSessions)
        .set({ tokenHash: nextRefreshToken.tokenHash })
        .where(eq(authSessions.id, session.id))

      return {
        ok: true as const,
        user,
        expiresAt: session.expiresAt,
        refreshToken: nextRefreshToken.raw,
      }
    })
  }

  async revokeSession(rawToken?: string) {
    const parsed = parseRefreshToken(rawToken)

    if (!parsed) return

    await this.db
      .update(authSessions)
      .set({ revokedAt: new Date() })
      .where(
        and(
          eq(authSessions.id, parsed.sessionId),
          eq(authSessions.tokenHash, hashRefreshToken(parsed.secret)),
          isNull(authSessions.revokedAt)
        )
      )
  }

  async login(phone: string) {
    const [user] = await this.db
      .select(authUserColumns)
      .from(users)
      .where(eq(users.phoneNumber, phone))
      .limit(1)

    if (!user) throw HttpError.notFound("رقم المستخدم غير موجود!")
    return user
  }

  async signup(data: SignupSchemaInput) {
    const parsed = signupSchema.safeParse(data)
    if (!parsed.success) {
      throw HttpError.fromZod(parsed.error, "خطأ بالمدخلات!")
    }

    try {
      return await this.db.transaction(async (tx) => {
        const [user] = await tx
          .insert(users)
          .values({ ...parsed.data, role: "user" })
          .returning(authUserColumns)

        if (!user) {
          throw HttpError.internal("تعذر إنشاء المستخدم")
        }

        const token = createRefreshToken()
        const expiresAt = new Date(Date.now() + REFRESH_TTL_MS)

        await tx.insert(authSessions).values({
          id: token.sessionId,
          userId: user.id,
          tokenHash: token.tokenHash,
          expiresAt,
        })

        return {
          user,
          refreshToken: token.raw,
          expiresAt,
        }
      })
    } catch (error) {
      handleDatabaseError(error, {
        unique: {
          [DB_CONSTRAINTS.unique.usersPhoneNumber]: "رقم الهاتف مستخدم بالفعل",
        },
      })
    }
  }

  deleteAccount = async (userId: string) => {
    if (!userId) throw HttpError.badRequest("معرف المستخدم مطلوب")
    const [deletedUser] = await this.db
      .delete(users)
      .where(eq(users.id, userId))
      .returning()

    if (!deletedUser) throw HttpError.notFound("المستخدم غير موجود")
  }
}

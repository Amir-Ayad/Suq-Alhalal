"use client"

import { ErrorMessage } from "@/components/ErrorMessage"
import { useAuth } from "@/providers/auth.provider"
import { zodResolver } from "@hookform/resolvers/zod"
import {
  logoIconPrimarySvg as LogoIcon,
  logoIconWhiteSvg as LogoIconWhite,
} from "@repo/ui/assets"
import { Button } from "@repo/ui/components/button"
import { Input } from "@repo/ui/components/input"
import { Label } from "@repo/ui/components/label"
import { toast } from "@repo/ui/components/sonner"
import {
  LoginSchema,
  setServerFormErrors,
  type LoginSchemaInput,
} from "@repo/validation"
import { ArrowLeft, Phone, ShieldCheck } from "lucide-react"
import { useEffect } from "react"
import { useForm } from "react-hook-form"

export const Login = () => {
  const {
    login,
    loginMutation: { isPending, error },
  } = useAuth()
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<LoginSchemaInput>({
    resolver: zodResolver(LoginSchema),
  })

  useEffect(() => {
    if (error) {
      const hasFieldErrors = setServerFormErrors(error, setError)
      if (!hasFieldErrors) toast.error(error?.message)
    }
  }, [error, setError])

  return (
    <main className="relative grid min-h-screen overflow-hidden bg-muted/30 lg:grid-cols-2">
      <div className="absolute -top-32 -right-32 size-96 rounded-full bg-primary/10 blur-3xl" />
      <section className="relative hidden flex-col justify-between bg-primary p-12 text-primary-foreground lg:flex">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-primary-foreground/10 p-2.5">
            <LogoIconWhite width={38} height={38} aria-hidden="true" />
          </div>
          <span className="text-xl font-bold">سوق الحلال</span>
        </div>

        <div className="max-w-md">
          <div className="mb-6 inline-flex rounded-full bg-primary-foreground/10 p-3">
            <ShieldCheck className="size-7" />
          </div>
          <h1 className="text-4xl leading-tight font-bold">
            إدارة السوق،
            <br />
            من مكان واحد.
          </h1>
          <p className="mt-5 text-base leading-7 text-primary-foreground/75">
            سجّل الدخول للوصول إلى لوحة الإدارة ومتابعة الإعلانات والمستخدمين.
          </p>
        </div>

        <p className="text-sm text-primary-foreground/60">سوق الحلال © ٢٠٢٦</p>
      </section>

      <section className="relative flex items-center justify-center px-4 py-10 sm:p-8">
        <div className="w-full max-w-md rounded-2xl border border-border/80 bg-background p-6 shadow-xl shadow-primary/5 sm:p-8">
          <div className="mb-8">
            <div className="mb-5 flex items-center gap-3 lg:hidden">
              <LogoIcon width={42} height={42} aria-hidden="true" />
              <span className="text-lg font-bold text-primary">سوق الحلال</span>
            </div>
            <p className="text-sm font-medium text-primary">بوابة الإدارة</p>
            <h2 className="mt-2 text-2xl font-bold">مرحباً بعودتك</h2>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              أدخل رقم هاتف حساب المسؤول للمتابعة.
            </p>
          </div>

          <form
            onSubmit={handleSubmit(async (input) => {
              try {
                const session = await login(input)
                if (session?.payload?.role != "admin")
                  setError("phoneNumber", {
                    message: "هذا الحساب غير مسجل كمسؤول",
                  })
              } catch (error) {}
            })}
          >
            <div className="grid gap-2.5">
              <Label htmlFor="phoneNumber">رقم الهاتف</Label>
              <div className="relative">
                <Phone className="pointer-events-none absolute inset-s-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  {...register("phoneNumber")}
                  id="phoneNumber"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  aria-invalid={!!errors.phoneNumber}
                  variant={
                    errors.phoneNumber?.message ? "destructive" : "primary"
                  }
                  placeholder="07XXXXXXXXX"
                  className="h-11 ps-10"
                />
              </div>
              <ErrorMessage show={!!errors.phoneNumber?.message}>
                {errors.phoneNumber?.message}
              </ErrorMessage>
            </div>
            <Button
              className="mt-7 h-11 w-full"
              type="submit"
              disabled={isPending}
            >
              {isPending ? "جارِ تسجيل الدخول..." : "تسجيل الدخول"}
              {!isPending && <ArrowLeft data-icon="inline-end" />}
            </Button>
          </form>
        </div>
      </section>
    </main>
  )
}

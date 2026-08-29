"use client"

import { ErrorMessage } from "@/components/ErrorMessage"
import { useAuth } from "@/providers/auth.provider"
import { zodResolver } from "@hookform/resolvers/zod"
import { logoIconPrimarySvg as LogoIcon } from "@repo/ui/assets"
import { Button } from "@repo/ui/components/button"
import { Input } from "@repo/ui/components/input"
import { Label } from "@repo/ui/components/label"
import { toast } from "@repo/ui/components/sonner"
import {
  LoginSchema,
  setServerFormErrors,
  type LoginSchemaInput,
} from "@repo/validation"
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
    <div className="flex h-screen w-full justify-center px-4 py-4 pt-20">
      <div className="h-fit w-full max-w-md rounded-sm border border-border bg-background p-4 pt-0 shadow-sm">
        <div className="flex items-center justify-center gap-2">
          <LogoIcon width={80} className="mt-1" />
        </div>
        <form
          className="mt-4"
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
          <div className="flex flex-col gap-4">
            <div className="grid gap-2">
              <Label>رقم الهاتف</Label>
              <Input
                {...register("phoneNumber")}
                type="tel"
                variant={
                  (errors?.phoneNumber?.message && "destructive") || null
                }
                placeholder="ادخل رقم الهاتف الخاص بالادمن"
              />
              <ErrorMessage show={!!errors?.phoneNumber?.message}>
                {errors?.phoneNumber?.message}
              </ErrorMessage>
            </div>
          </div>
          <Button className="mt-4 w-full" type="submit" disabled={isPending}>
            {isPending ? "يرجى الانتضار..." : "تسجيل الدخول"}
          </Button>
        </form>
      </div>
    </div>
  )
}

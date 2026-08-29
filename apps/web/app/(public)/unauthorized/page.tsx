import Link from "next/link"

export default function UnauthorizedPage() {
  return (
    <main className="flex min-h-screen items-center justify-center p-6 text-center">
      <div className="space-y-3">
        <h1 className="text-2xl font-bold">غير مصرح بالدخول</h1>
        <p className="text-muted-foreground">هذا الحساب لا يملك صلاحية دخول لوحة التحكم.</p>
        <Link className="text-primary underline underline-offset-4" href="/login">العودة لتسجيل الدخول</Link>
      </div>
    </main>
  )
}

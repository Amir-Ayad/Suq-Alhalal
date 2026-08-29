"use client"

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@repo/ui/components/card"
import { Input } from "@repo/ui/components/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@repo/ui/components/select"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@repo/ui/components/table"
import { Search } from "lucide-react"
import { useMemo, useState } from "react"

const users = [
  {
    name: "أحمد الجبوري",
    phone: "07901234567",
    state: "بابل",
    type: "seller",
    role: "user",
  },
  {
    name: "سارة محمد",
    phone: "07809876543",
    state: "بغداد",
    type: "buyer",
    role: "user",
  },
  {
    name: "ستار السعدي",
    phone: "07705554433",
    state: "الأنبار",
    type: "both",
    role: "user",
  },
  {
    name: "مدير النظام",
    phone: "07501112233",
    state: "بغداد",
    type: "both",
    role: "admin",
  },
]

const typeLabels = { buyer: "مشتري", seller: "بائع", both: "مشتري وبائع" }

export function UsersFeature() {
  const [search, setSearch] = useState("")
  const [type, setType] = useState("all")
  const filtered = useMemo(
    () =>
      users.filter(
        (user) =>
          `${user.name} ${user.phone}`.includes(search) &&
          (type === "all" || user.type === type)
      ),
    [search, type]
  )
  return (
    <section className="space-y-5">
      <div>
        <h1 className="text-2xl font-bold">المستخدمون</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          استعرض حسابات المستخدمين المسجلة
        </p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>قائمة المستخدمين</CardTitle>
          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="relative flex-1">
              <Search className="absolute inset-s-3 top-2 size-4 text-muted-foreground" />
              <Input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="البحث بالاسم أو رقم الهاتف..."
                className="ps-9"
              />
            </div>
            <Select value={type} onValueChange={setType}>
              <SelectTrigger className="w-full sm:w-48">
                <SelectValue placeholder="نوع الحساب" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">كل الأنواع</SelectItem>
                <SelectItem value="buyer">مشتري</SelectItem>
                <SelectItem value="seller">بائع</SelectItem>
                <SelectItem value="both">مشتري وبائع</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>الاسم</TableHead>
                <TableHead>رقم الهاتف</TableHead>
                <TableHead>المحافظة</TableHead>
                <TableHead>نوع الحساب</TableHead>
                <TableHead>الدور</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((user) => (
                <TableRow key={user.phone}>
                  <TableCell className="font-medium">{user.name}</TableCell>
                  <TableCell className="text-start">{user.phone}</TableCell>
                  <TableCell>{user.state}</TableCell>
                  <TableCell>
                    {typeLabels[user.type as keyof typeof typeLabels]}
                  </TableCell>
                  <TableCell>
                    {user.role === "admin" ? "مدير" : "مستخدم"}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          {filtered.length === 0 && (
            <p className="py-8 text-center text-sm text-muted-foreground">
              لا توجد حسابات مطابقة
            </p>
          )}
        </CardContent>
      </Card>
    </section>
  )
}

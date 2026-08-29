"use client"

import { api } from "@/lib/api"
import { USER_TYPES, USER_TYPES_LABELED, UserType } from "@repo/constants"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@repo/ui/components/card"
import { Input } from "@repo/ui/components/input"
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@repo/ui/components/pagination"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@repo/ui/components/select"
import { Skeleton } from "@repo/ui/components/skeleton"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@repo/ui/components/table"
import useDebounce from "@repo/ui/hooks/useDebounce"
import { getPages } from "@repo/utils"
import { useQuery } from "@tanstack/react-query"
import { Search } from "lucide-react"
import { useMemo, useState } from "react"

const typeLabels = { buyer: "مشتري", seller: "بائع", both: "مشتري وبائع" }
const limit = 20

export function UsersFeature() {
  const [search, setSearch] = useState("")
  const [type, setType] = useState<UserType | "all">("all")
  const [page, setPage] = useState(1)
  const debouncedSearch = useDebounce(search)

  const params = useMemo(
    () => ({
      page,
      limit,
      search: debouncedSearch?.trim(),
      ...(type !== "all" ? { type } : {}),
    }),
    [page, debouncedSearch, type]
  )

  const usersQuery = useQuery(api.users.allQueryOptions(params))
  const users = usersQuery.data?.payload
  const pagination = usersQuery.data?.pagination

  const pages = pagination ? getPages(pagination.totalPages, page) : []

  const updateSearch = (value: string) => {
    setSearch(value)
    setPage(1)
  }

  const updateType = (value: UserType) => {
    setType(value)
    setPage(1)
  }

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
                onChange={(event) => updateSearch(event.target.value)}
                placeholder="البحث بالاسم أو رقم الهاتف..."
                className="ps-9"
              />
            </div>
            <Select
              value={type}
              onValueChange={(val: UserType) => updateType(val)}
            >
              <SelectTrigger className="w-full sm:w-48">
                <SelectValue placeholder="نوع الحساب" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value={"all"}>الكل</SelectItem>
                {USER_TYPES.map((type) => (
                  <SelectItem value={type} key={type}>
                    {USER_TYPES_LABELED[type]}
                  </SelectItem>
                ))}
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
              {usersQuery.isPending ? (
                Array.from({ length: 5 }, (_, index) => (
                  <TableRow key={index}>
                    {Array.from({ length: 4 }, (_, cellIndex) => (
                      <TableCell key={cellIndex}>
                        <Skeleton className="h-4 w-24" />
                      </TableCell>
                    ))}
                  </TableRow>
                ))
              ) : users?.length ? (
                users.map((user) => (
                  <TableRow key={user.phoneNumber}>
                    <TableCell className="font-medium">
                      {user.firstName} {user.lastName}
                    </TableCell>
                    <TableCell className="text-start">
                      {user.phoneNumber}
                    </TableCell>
                    <TableCell>{user.state}</TableCell>
                    <TableCell>
                      {typeLabels[user.type as keyof typeof typeLabels]}
                    </TableCell>
                    <TableCell>
                      {user.role === "admin" ? "مدير" : "مستخدم"}
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell
                    colSpan={4}
                    className="py-8 text-center text-muted-foreground"
                  >
                    {usersQuery.isError
                      ? "تعذر تحميل المستخدمين."
                      : search || type
                        ? "لا يوجد مستخدمون مطابقون لهذا البحث."
                        : "لا يوجد مستخدمون."}
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
          {pagination && pagination.totalPages > 1 && (
            <Pagination className="mt-5" dir="rtl">
              <PaginationContent>
                <PaginationItem>
                  <PaginationPrevious
                    href="#"
                    text="السابق"
                    aria-disabled={page === 1}
                    className={
                      page === 1 ? "pointer-events-none opacity-50" : ""
                    }
                    onClick={(event) => {
                      event.preventDefault()
                      setPage((current) => Math.max(1, current - 1))
                    }}
                  />
                </PaginationItem>
                {pages.map((item) =>
                  typeof item === "number" ? (
                    <PaginationItem key={item}>
                      <PaginationLink
                        href="#"
                        isActive={item === page}
                        onClick={(event) => {
                          event.preventDefault()
                          setPage(item)
                        }}
                      >
                        {item}
                      </PaginationLink>
                    </PaginationItem>
                  ) : (
                    <PaginationItem key={item}>
                      <PaginationEllipsis />
                    </PaginationItem>
                  )
                )}
                <PaginationItem>
                  <PaginationNext
                    href="#"
                    text="التالي"
                    aria-disabled={page === pagination.totalPages}
                    className={
                      page === pagination.totalPages
                        ? "pointer-events-none opacity-50"
                        : ""
                    }
                    onClick={(event) => {
                      event.preventDefault()
                      setPage((current) =>
                        Math.min(pagination.totalPages, current + 1)
                      )
                    }}
                  />
                </PaginationItem>
              </PaginationContent>
            </Pagination>
          )}
        </CardContent>
      </Card>
    </section>
  )
}

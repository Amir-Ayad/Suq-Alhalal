"use client"

import { api } from "@/lib/api"
import { IRAQI_LIVESTOCK_ANIMALS, type IraqiAnimalId } from "@repo/constants"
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
import { useDebounce } from "@repo/ui/hooks/useDebounce"
import { formatNumber, getPages } from "@repo/utils"
import { useQuery } from "@tanstack/react-query"
import { Search } from "lucide-react"
import { useMemo, useState } from "react"

type AnimalFilter = IraqiAnimalId | "all"
const pageSize = 10

export function ListingsFeature() {
  const [search, setSearch] = useState("")
  const [animal, setAnimal] = useState<AnimalFilter>("all")
  const [page, setPage] = useState(1)
  const debouncedSearch = useDebounce(search)
  const params = useMemo(
    () => ({
      page,
      limit: pageSize,
      search: debouncedSearch.trim() || undefined,
      animalType: animal === "all" ? undefined : animal,
    }),
    [animal, debouncedSearch, page]
  )
  const listingsQuery = useQuery(api.listings.publicQueryOptions(params))
  const listings = listingsQuery.data?.payload ?? []
  const pagination = listingsQuery.data?.pagination
  const pages = pagination ? getPages(pagination.totalPages, page) : []

  const updateSearch = (value: string) => {
    setSearch(value)
    setPage(1)
  }

  const updateAnimal = (value: AnimalFilter) => {
    setAnimal(value)
    setPage(1)
  }

  return (
    <section className="space-y-5">
      <div>
        <h1 className="text-2xl font-bold">إدارة الإعلانات</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          استعرض الإعلانات وفلترها بسرعة
        </p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>الإعلانات</CardTitle>
          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="relative flex-1">
              <Search className="absolute inset-s-3 top-2 size-4 text-muted-foreground" />
              <Input
                value={search}
                onChange={(event) => updateSearch(event.target.value)}
                placeholder="البحث بالكلمة المفتاحية..."
                className="ps-9"
              />
            </div>
            <Select
              value={animal}
              onValueChange={(value) => updateAnimal(value as AnimalFilter)}
            >
              <SelectTrigger className="w-full sm:w-48">
                <SelectValue placeholder="نوع الحيوان" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">كل الحيوانات</SelectItem>
                {IRAQI_LIVESTOCK_ANIMALS.map((item) => (
                  <SelectItem key={item.id} value={item.id}>
                    {item.nameAr}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardHeader>
        <CardContent>
          <Table dir="rtl">
            <TableHeader>
              <TableRow>
                <TableHead>الإعلان</TableHead>
                <TableHead>النوع</TableHead>
                <TableHead>المحافظة</TableHead>
                <TableHead>السعر</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {listingsQuery.isPending ? (
                Array.from({ length: 5 }, (_, index) => (
                  <TableRow key={index}>
                    {Array.from({ length: 4 }, (_, cellIndex) => (
                      <TableCell key={cellIndex}>
                        <Skeleton className="h-4 w-24" />
                      </TableCell>
                    ))}
                  </TableRow>
                ))
              ) : listings.length ? (
                listings.map((listing) => (
                  <TableRow key={listing.id}>
                    <TableCell className="font-medium">
                      {listing.title}
                    </TableCell>
                    <TableCell>
                      {
                        IRAQI_LIVESTOCK_ANIMALS.find(
                          (item) => item.id === listing.animalType
                        )?.nameAr
                      }
                    </TableCell>
                    <TableCell>{listing.state}</TableCell>
                    <TableCell className="font-medium text-money">
                      {formatNumber(listing.price)} د.ع
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell
                    colSpan={4}
                    className="py-8 text-center text-muted-foreground"
                  >
                    {listingsQuery.isError
                      ? "تعذر تحميل الإعلانات."
                      : "لا توجد إعلانات مطابقة."}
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

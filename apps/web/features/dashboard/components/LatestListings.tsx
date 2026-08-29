"use client"

import { api } from "@/lib/api"
import { IRAQI_LIVESTOCK_ANIMALS } from "@repo/constants"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@repo/ui/components/card"
import { Skeleton } from "@repo/ui/components/skeleton"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@repo/ui/components/table"
import { formatNumber, formatRelativeTime } from "@repo/utils"
import { useQuery } from "@tanstack/react-query"
import Link from "next/link"

const latestListingsParams = { page: 1, limit: 5 }

export function LatestListings() {
  const listingsQuery = useQuery(
    api.listings.publicQueryOptions(latestListingsParams)
  )
  const listings = listingsQuery.data?.payload ?? []

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>آخر الإعلانات المضافة</CardTitle>
        <Link
          href="/listings"
          className="text-sm text-muted-foreground underline underline-offset-4 hover:text-foreground"
        >
          عرض الكل
        </Link>
      </CardHeader>
      <CardContent>
        <Table dir="rtl">
          <TableHeader>
            <TableRow>
              <TableHead>الإعلان</TableHead>
              <TableHead>النوع</TableHead>
              <TableHead>المحافظة</TableHead>
              <TableHead>السعر</TableHead>
              <TableHead>أضيف</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {listingsQuery.isPending ? (
              Array.from({ length: 5 }, (_, index) => (
                <TableRow key={index}>
                  {Array.from({ length: 5 }, (_, cellIndex) => (
                    <TableCell key={cellIndex}>
                      <Skeleton className="h-4 w-24" />
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : listings.length ? (
              listings.map((listing) => (
                <TableRow key={listing.id}>
                  <TableCell className="font-medium">{listing.title}</TableCell>
                  <TableCell>
                    {
                      IRAQI_LIVESTOCK_ANIMALS.find(
                        (animal) => animal.id === listing.animalType
                      )?.nameAr
                    }
                  </TableCell>
                  <TableCell>{listing.state}</TableCell>
                  <TableCell className="font-medium text-money">
                    {formatNumber(Number(listing.price))} د.ع
                  </TableCell>
                  <TableCell className="text-muted-foreground">
                    {formatRelativeTime(listing.createdAt)}
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={5}
                  className="py-8 text-center text-muted-foreground"
                >
                  لا توجد إعلانات حالياً.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}

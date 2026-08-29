"use client"

import { api } from "@/lib/api"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@repo/ui/components/card"
import { Skeleton } from "@repo/ui/components/skeleton"
import { useQuery } from "@tanstack/react-query"
import { GovernorateChart } from "./GovernorateChart"
import { GrowthChart } from "./GrowthChart"

const ChartFallback = ({ message }: { message: string }) => (
  <div className="flex h-60 items-center justify-center text-sm text-muted-foreground">
    {message}
  </div>
)

export function DashboardCharts() {
  const chartsQuery = useQuery(api.dashboard.getChartsQuery())
  const charts = chartsQuery.data

  return (
    <div className="grid gap-4 xl:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>نمو الإعلانات (آخر 7 أيام)</CardTitle>
          <p className="text-sm text-muted-foreground">
            الإعلانات المنشورة يومياً
          </p>
        </CardHeader>
        <CardContent>
          {chartsQuery.isPending ? (
            <Skeleton className="h-60 w-full" />
          ) : charts ? (
            <GrowthChart data={charts.listingGrowth} />
          ) : (
            <ChartFallback message="تعذر تحميل بيانات الرسم البياني." />
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>الأكثر نشاطاً بالمحافظات</CardTitle>
          <p className="text-sm text-muted-foreground">
            الإعلانات حسب المحافظة
          </p>
        </CardHeader>
        <CardContent>
          {chartsQuery.isPending ? (
            <Skeleton className="h-72 w-full" />
          ) : charts ? (
            <GovernorateChart data={charts.topGovernorates} />
          ) : (
            <ChartFallback message="تعذر تحميل بيانات الرسم البياني." />
          )}
        </CardContent>
      </Card>
    </div>
  )
}

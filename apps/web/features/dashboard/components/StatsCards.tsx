"use client"

import {
  StatsCard,
  StatsCardCaption,
  StatsCardHeader,
  StatsCardTitle,
  StatsCardValue,
} from "@/components/StatsCard"
import { api } from "@/lib/api"
import { formatNumber } from "@repo/utils"
import { useQuery } from "@tanstack/react-query"

export const StatsCards = () => {
  const statsQuery = useQuery(api.dashboard.getStatsQuery())
  const stats = statsQuery.data
    ? [
        { title: "إجمالي المستخدمين", value: statsQuery.data.totalUsers, caption: "جميع الحسابات المسجلة" },
        { title: "إجمالي الإعلانات", value: statsQuery.data.totalListings, caption: "الإعلانات الموجودة في المنصة" },
        { title: "قيمة إعلانات الشهر", value: statsQuery.data.monthlyListingValue, caption: "إجمالي أسعار الإعلانات المنشورة هذا الشهر", suffix: " د.ع" },
      ]
    : []

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {statsQuery.isPending
        ? Array.from({ length: 3 }, (_, index) => <StatsCard isPending key={index} />)
        : stats.map((stat) => (
        <StatsCard key={stat.title}>
          <StatsCardHeader>
            <StatsCardTitle>{stat.title}</StatsCardTitle>
          </StatsCardHeader>
          <StatsCardValue value={stat.value} format={(value) => `${formatNumber(value)}${stat.suffix ?? ""}`} />
          <StatsCardCaption>{stat.caption}</StatsCardCaption>
        </StatsCard>
      ))}
    </div>
  )
}

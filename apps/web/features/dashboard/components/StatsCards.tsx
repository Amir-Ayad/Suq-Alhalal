import {
  StatsCard,
  StatsCardCaption,
  StatsCardHeader,
  StatsCardTitle,
  StatsCardValue,
} from "@/components/StatsCard"
import { formatNumber } from "@repo/utils"

// TODO: Replace these placeholders with dashboard aggregate endpoints.
const adminStats = [
  {
    title: "إجمالي المستخدمين",
    value: 1248,
    caption: "جميع الحسابات المسجلة",
  },
  {
    title: "إجمالي الإعلانات",
    value: 324,
    caption: "الإعلانات الموجودة في المنصة",
  },
  {
    title: "الإعلانات الجديدة اليوم",
    value: 18,
    caption: "منشورة خلال آخر 24 ساعة",
  },
]

export const StatsCards = () => {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {adminStats.map((stat) => (
        <StatsCard key={stat.title}>
          <StatsCardHeader>
            <StatsCardTitle>{stat.title}</StatsCardTitle>
          </StatsCardHeader>
          <StatsCardValue>{formatNumber(stat.value)}</StatsCardValue>
          <StatsCardCaption>{stat.caption}</StatsCardCaption>
        </StatsCard>
      ))}
    </div>
  )
}

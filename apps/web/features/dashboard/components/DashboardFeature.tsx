import { StatsCards } from "./StatsCards"
import { DashboardCharts } from "./dashboard-charts"
import { LatestListings } from "./LatestListings"

export const DashboardFeature = () => {
  return (
    <section className="space-y-5">
      <div>
        <h1 className="text-2xl font-bold text-foreground">نظرة عامة</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          ملخص سريع لنشاط سوق الحلال
        </p>
      </div>
      <StatsCards />
      <DashboardCharts />
      <LatestListings />
    </section>
  )
}

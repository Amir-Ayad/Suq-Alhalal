import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@repo/ui/components/card"
import { GovernorateChart } from "./GovernorateChart"
import { GrowthChart } from "./GrowthChart"

export function DashboardCharts() {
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
          <GrowthChart />
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>الأكثر نشاطاً بالمحافظات</CardTitle>
          <p className="text-sm text-muted-foreground">
            الإعلانات النشطة حسب المحافظة
          </p>
        </CardHeader>
        <CardContent>
          <GovernorateChart />
        </CardContent>
      </Card>
    </div>
  )
}

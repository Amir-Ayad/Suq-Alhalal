import { Card, CardContent, CardHeader, CardTitle } from "@repo/ui/components/card"

const listings = [
  { title: "عجل هولندي حلاب عالي الإنتاج", seller: "أحمد الجبوري", governorate: "بابل", price: "2,100,000 د.ع", status: "نشط" },
  { title: "خروف عواسي سمين جاهز للأضحية", seller: "أم كربلاء", governorate: "كربلاء", price: "650,000 د.ع", status: "نشط" },
  { title: "جمل هجين للبيع فرصة نادرة", seller: "ستار السعدي", governorate: "الأنبار", price: "4,800,000 د.ع", status: "بانتظار المراجعة" },
  { title: "خرفان بأسعار مغرية جداً!!!", seller: "حساب جديد ...0790", governorate: "واسط", price: "50,000 د.ع", status: "بانتظار المراجعة" },
]

export function LatestListings() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>آخر الإعلانات المضافة</CardTitle>
        <button className="text-sm text-muted-foreground underline underline-offset-4">عرض الكل</button>
      </CardHeader>
      <CardContent className="overflow-x-auto">
        <table className="w-full min-w-180 text-sm" dir="rtl">
          <thead className="text-muted-foreground">
            <tr className="border-b text-right"><th className="px-3 py-3 font-medium">الإعلان</th><th className="px-3 py-3 font-medium">البائع</th><th className="px-3 py-3 font-medium">المحافظة</th><th className="px-3 py-3 font-medium">السعر</th><th className="px-3 py-3 font-medium">الحالة</th></tr>
          </thead>
          <tbody>{listings.map((listing) => <tr key={listing.title} className="border-b last:border-0"><td className="px-3 py-4 font-medium">{listing.title}</td><td className="px-3 py-4">{listing.seller}</td><td className="px-3 py-4">{listing.governorate}</td><td className="px-3 py-4 font-medium text-money">{listing.price}</td><td className="px-3 py-4"><span className={listing.status === "نشط" ? "rounded-md bg-green-100 px-2 py-1 text-xs text-green-700" : "rounded-md bg-amber-100 px-2 py-1 text-xs text-amber-700"}>{listing.status}</span></td></tr>)}</tbody>
        </table>
      </CardContent>
    </Card>
  )
}

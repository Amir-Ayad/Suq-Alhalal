"use client"

import { IRAQI_LIVESTOCK_ANIMALS } from "@repo/constants"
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

const listings = [
  {
    title: "عجل هولندي حلاب عالي الإنتاج",
    animalType: "cattle",
    price: "2,100,000 د.ع",
    state: "بابل",
  },
  {
    title: "خروف عواسي سمين جاهز للأضحية",
    animalType: "sheep",
    price: "650,000 د.ع",
    state: "كربلاء",
  },
  {
    title: "جمل هجين للبيع فرصة نادرة",
    animalType: "camel",
    price: "4,800,000 د.ع",
    state: "الأنبار",
  },
  {
    title: "خرفان بأسعار مغرية جداً!!!",
    animalType: "sheep",
    price: "50,000 د.ع",
    state: "واسط",
  },
]

export function ListingsFeature() {
  const [search, setSearch] = useState("")
  const [animal, setAnimal] = useState("all")
  const filtered = useMemo(
    () =>
      listings.filter(
        (item) =>
          item.title.includes(search) &&
          (animal === "all" || item.animalType === animal)
      ),
    [search, animal]
  )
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
                onChange={(e) => setSearch(e.target.value)}
                placeholder="البحث بالكلمة المفتاحية..."
                className="ps-9"
              />
            </div>
            <Select value={animal} onValueChange={setAnimal}>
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
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>الإعلان</TableHead>
                <TableHead>النوع</TableHead>
                <TableHead>المحافظة</TableHead>
                <TableHead>السعر</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((item) => (
                <TableRow key={item.title}>
                  <TableCell className="font-medium">{item.title}</TableCell>
                  <TableCell>
                    {
                      IRAQI_LIVESTOCK_ANIMALS.find(
                        (animal) => animal.id === item.animalType
                      )?.nameAr
                    }
                  </TableCell>
                  <TableCell>{item.state}</TableCell>
                  <TableCell className="font-medium text-money">
                    {item.price}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          {filtered.length === 0 && (
            <p className="py-8 text-center text-sm text-muted-foreground">
              لا توجد إعلانات مطابقة
            </p>
          )}
        </CardContent>
      </Card>
    </section>
  )
}

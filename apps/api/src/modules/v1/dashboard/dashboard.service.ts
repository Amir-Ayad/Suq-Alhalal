import { Database, listings, users } from "@repo/database"
import { count, desc, gte, sql } from "drizzle-orm"

const BAGHDAD_TIME_ZONE = "Asia/Baghdad"

const toBaghdadDateKey = (date: Date) => {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: BAGHDAD_TIME_ZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(date)
  const value = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((part) => part.type === type)?.value

  return `${value("year")}-${value("month")}-${value("day")}`
}

export class DashboardService {
  constructor(private readonly db: Database) {}

  getStats = async () => {
    const startOfMonth = sql<Date>`
      date_trunc('month', now() AT TIME ZONE 'Asia/Baghdad')
      AT TIME ZONE 'Asia/Baghdad'
    `

    const [[usersResult], [listingsResult], [monthlyValueResult]] =
      await Promise.all([
        this.db.select({ count: count() }).from(users),
        this.db.select({ count: count() }).from(listings),
        this.db
          .select({ value: sql<string>`coalesce(sum(${listings.price}), 0)` })
          .from(listings)
          .where(gte(listings.createdAt, startOfMonth)),
      ])
    return {
      totalUsers: Number(usersResult?.count ?? 0),
      totalListings: Number(listingsResult?.count ?? 0),
      monthlyListingValue: Number(monthlyValueResult?.value ?? 0),
    }
  }

  getCharts = async () => {
    const sevenDaysAgo = sql<Date>`
      (date_trunc('day', now() AT TIME ZONE ${BAGHDAD_TIME_ZONE}) - interval '6 days')
      AT TIME ZONE ${BAGHDAD_TIME_ZONE}
    `
    const listingDay = sql<string>`
      to_char(
        ${listings.createdAt} AT TIME ZONE ${BAGHDAD_TIME_ZONE},
        'YYYY-MM-DD'
      )
    `
    const listingCount = count()
    const [growthRows, governorateRows] = await Promise.all([
      this.db
        .select({
          date: listingDay,
          count: listingCount,
        })
        .from(listings)
        .where(gte(listings.createdAt, sevenDaysAgo))
        .groupBy(sql`1`)
        .orderBy(sql`1`),
      this.db
        .select({ state: listings.state, count: listingCount })
        .from(listings)
        .groupBy(listings.state)
        .orderBy(desc(listingCount))
        .limit(5),
    ])

    const growthByDate = new Map(
      growthRows.map((row) => [row.date, Number(row.count)])
    )
    const listingGrowth = Array.from({ length: 7 }, (_, index) => {
      const date = new Date()
      date.setDate(date.getDate() - (6 - index))
      const key = toBaghdadDateKey(date)

      return { date: key, count: growthByDate.get(key) ?? 0 }
    })

    return {
      listingGrowth,
      topGovernorates: governorateRows.map((row) => ({
        state: row.state,
        count: Number(row.count),
      })),
    }

  }

  getRecentListings = async () => {
    // TODO: Return the newest listings for the dashboard table.
  }
}

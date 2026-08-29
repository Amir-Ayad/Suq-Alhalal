export const getPages = (totalPages: number, page: number) => {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, index) => index + 1)
  }

  const pages: (number | "start" | "end")[] = [1]
  const start = Math.max(2, page - 1)
  const end = Math.min(totalPages - 1, page + 1)

  if (start > 2) pages.push("start")
  for (let value = start; value <= end; value++) pages.push(value)
  if (end < totalPages - 1) pages.push("end")
  pages.push(totalPages)

  return pages
}

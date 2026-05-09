import { ChevronLeft, ChevronRight } from "lucide-react"

import { Button } from "@/app/_components/ui/button"

function getVisiblePages(page: number, totalPages: number) {
  const pages = new Set<number>([1, totalPages, page - 1, page, page + 1])
  return Array.from(pages)
    .filter((value) => value >= 1 && value <= totalPages)
    .sort((a, b) => a - b)
}

export function Pagination({
  page,
  totalPages,
  total,
  limit,
  label = "barang",
  onPageChange,
}: {
  page: number
  totalPages: number
  total: number
  limit: number
  label?: string
  onPageChange: (page: number) => void
}) {
  const start = total === 0 ? 0 : (page - 1) * limit + 1
  const end = Math.min(page * limit, total)
  const visiblePages = getVisiblePages(page, totalPages)

  return (
    <div className="flex flex-col gap-4 border-t border-border/70 pt-6 sm:flex-row sm:items-center sm:justify-between">
      <p className="text-sm leading-6 text-muted-foreground">
        {start}–{end} dari {total} {label}
      </p>
      <div className="flex flex-wrap items-center gap-2">
        <Button
          variant="outline"
          size="sm"
          disabled={page <= 1}
          className="rounded-xl"
          onClick={() => onPageChange(page - 1)}
        >
          <ChevronLeft className="h-4 w-4" />
          Prev
        </Button>
        {visiblePages.map((value, index) => {
          const previous = visiblePages[index - 1]
          const showGap = previous && value - previous > 1

          return (
            <div key={value} className="flex items-center gap-1">
              {showGap ? <span className="px-1 text-muted-foreground">…</span> : null}
              <Button
                variant={value === page ? "default" : "outline"}
                size="sm"
                className="min-w-9 rounded-xl"
                onClick={() => onPageChange(value)}
              >
                {value}
              </Button>
            </div>
          )
        })}
        <Button
          variant="outline"
          size="sm"
          disabled={page >= totalPages}
          className="rounded-xl"
          onClick={() => onPageChange(page + 1)}
        >
          Next
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  )
}

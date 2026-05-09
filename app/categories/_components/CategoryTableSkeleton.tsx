import { Skeleton } from "@/app/_components/ui/skeleton"

export function CategoryTableSkeleton() {
  return (
    <div className="surface-panel space-y-6 p-6 sm:p-8">
      <Skeleton className="h-24 rounded-[calc(var(--radius)*1.25)]" />
      <Skeleton className="h-96 rounded-[calc(var(--radius)*1.25)]" />
    </div>
  )
}

import { Skeleton } from "@/app/_components/ui/skeleton"

export function DashboardSkeleton() {
  return (
    <div className="space-y-8">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 4 }).map((_, index) => (
          <Skeleton key={index} className="h-28 rounded-2xl" />
        ))}
      </div>
      <section className="surface-panel space-y-6 p-6 sm:p-8">
        <Skeleton className="h-24 rounded-[calc(var(--radius)*1.25)]" />
        <Skeleton className="h-96 rounded-[calc(var(--radius)*1.25)]" />
      </section>
    </div>
  )
}

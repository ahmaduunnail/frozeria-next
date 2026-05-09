import { Skeleton } from "@/app/_components/ui/skeleton"

export function ItemDetailSkeleton() {
  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <Skeleton className="h-10 w-28 rounded-xl" />
        <div className="flex gap-2">
          <Skeleton className="h-10 w-28 rounded-xl" />
          <Skeleton className="h-10 w-24 rounded-xl" />
        </div>
      </div>
      <div className="surface-panel p-6 sm:p-8">
        <div className="grid gap-8 lg:grid-cols-[280px_minmax(0,1fr)]">
          <Skeleton className="h-72 rounded-[calc(var(--radius)*1.25)]" />
          <div className="space-y-4">
            <Skeleton className="h-10 w-1/2" />
            <Skeleton className="h-6 w-36" />
            <div className="grid gap-4 md:grid-cols-2">
              {Array.from({ length: 6 }).map((_, index) => (
                <Skeleton
                  key={index}
                  className="h-24 rounded-[calc(var(--radius)*1.25)]"
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

import { Skeleton } from "@/app/_components/ui/skeleton"

export function ItemFormSkeleton() {
  return (
    <div className="surface-panel space-y-8 p-6 sm:p-8">
      <div className="surface-subtle space-y-6 p-6">
        <Skeleton className="h-6 w-40 rounded-xl" />
        <Skeleton className="h-44 rounded-xl" />
        <Skeleton className="h-10 rounded-xl" />
        <div className="grid gap-6 md:grid-cols-2">
          <Skeleton className="h-10 rounded-xl" />
          <Skeleton className="h-10 rounded-xl" />
        </div>
      </div>
      <div className="surface-subtle space-y-6 p-6">
        <Skeleton className="h-6 w-40 rounded-xl" />
        <div className="grid gap-6 md:grid-cols-2">
          <Skeleton className="h-10 rounded-xl" />
          <Skeleton className="h-10 rounded-xl" />
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          <Skeleton className="h-10 rounded-xl" />
          <Skeleton className="h-10 rounded-xl" />
        </div>
      </div>
      <div className="surface-subtle space-y-6 p-6">
        <Skeleton className="h-6 w-40 rounded-xl" />
        <div className="grid gap-6 md:grid-cols-2">
          <Skeleton className="h-10 rounded-xl" />
          <Skeleton className="h-10 rounded-xl" />
        </div>
        <Skeleton className="h-28 rounded-xl" />
      </div>
    </div>
  )
}

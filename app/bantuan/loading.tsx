import { PageWrapper } from "@/app/_components/PageWrapper"
import { Skeleton } from "@/app/_components/ui/skeleton"

export default function Loading() {
  return (
    <PageWrapper>
      <Skeleton className="h-10 w-48 rounded-2xl" />
      <Skeleton className="h-40 rounded-2xl" />
      <Skeleton className="h-40 rounded-2xl" />
    </PageWrapper>
  )
}

import { PageWrapper } from "@/app/_components/PageWrapper"
import { CategoryTableSkeleton } from "@/app/categories/_components/CategoryTableSkeleton"

export default function Loading() {
  return (
    <PageWrapper>
      <CategoryTableSkeleton />
    </PageWrapper>
  )
}

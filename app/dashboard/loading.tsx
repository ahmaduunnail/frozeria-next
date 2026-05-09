import { PageWrapper } from "@/app/_components/PageWrapper"
import { DashboardSkeleton } from "@/app/dashboard/_components/DashboardSkeleton"

export default function Loading() {
  return (
    <PageWrapper>
      <DashboardSkeleton />
    </PageWrapper>
  )
}

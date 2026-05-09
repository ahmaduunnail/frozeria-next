import { PageWrapper } from "@/app/_components/PageWrapper"
import { ItemDetailSkeleton } from "@/app/items/_components/ItemDetailSkeleton"

export default function Loading() {
  return (
    <PageWrapper>
      <ItemDetailSkeleton />
    </PageWrapper>
  )
}

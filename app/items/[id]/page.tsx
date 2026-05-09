import { Suspense } from "react"
import type { Metadata } from "next"

import { createTRPCServerCaller } from "@/backend/trpc/trpc.server"
import { PageWrapper } from "@/app/_components/PageWrapper"
import { ItemDetail } from "@/app/items/_components/ItemDetail"
import { ItemDetailSkeleton } from "@/app/items/_components/ItemDetailSkeleton"

type ItemDetailPageProps = {
  params: Promise<{ id: string }>
}

export async function generateMetadata({
  params,
}: ItemDetailPageProps): Promise<Metadata> {
  const { id } = await params
  const caller = await createTRPCServerCaller()

  try {
    const item = await caller.item.getById({ id })

    return {
      title: item.name,
    }
  } catch {
    return {
      title: "Detail Barang",
    }
  }
}

export default async function ItemDetailPage({ params }: ItemDetailPageProps) {
  const { id } = await params

  return (
    <PageWrapper>
      <Suspense fallback={<ItemDetailSkeleton />}>
        <ItemDetail id={id} />
      </Suspense>
    </PageWrapper>
  )
}

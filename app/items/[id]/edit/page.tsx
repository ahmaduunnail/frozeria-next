import { Suspense } from "react"

import { ItemForm } from "@/app/items/_components/ItemForm"
import { ItemFormSkeleton } from "@/app/items/_components/ItemFormSkeleton"

type EditItemPageProps = {
  params: Promise<{ id: string }>
}

export async function generateMetadata({
  params,
}: EditItemPageProps) {
  const { id } = await params

  return {
    title: `Edit Barang ${id}`,
  }
}

export default async function EditItemPage({ params }: EditItemPageProps) {
  const { id } = await params

  return (
    <Suspense fallback={<ItemFormSkeleton />}>
      <ItemForm mode="edit" itemId={id} />
    </Suspense>
  )
}

import { Suspense } from "react"

import { ItemForm } from "@/app/items/_components/ItemForm"
import { ItemFormSkeleton } from "@/app/items/_components/ItemFormSkeleton"

export default function NewItemPage() {
  return (
    <Suspense fallback={<ItemFormSkeleton />}>
      <ItemForm mode="create" />
    </Suspense>
  )
}

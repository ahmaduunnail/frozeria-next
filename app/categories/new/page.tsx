import { Suspense } from "react"

import { CategoryForm } from "@/app/categories/_components/CategoryForm"
import { CategoryFormSkeleton } from "@/app/categories/_components/CategoryFormSkeleton"

export default function NewCategoryPage() {
  return (
    <Suspense fallback={<CategoryFormSkeleton />}>
      <CategoryForm mode="create" />
    </Suspense>
  )
}

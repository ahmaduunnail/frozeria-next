import { Suspense } from "react"

import { CategoryForm } from "@/app/categories/_components/CategoryForm"
import { CategoryFormSkeleton } from "@/app/categories/_components/CategoryFormSkeleton"

type EditCategoryPageProps = {
  params: Promise<{ id: string }>
}

export async function generateMetadata({
  params,
}: EditCategoryPageProps) {
  const { id } = await params

  return {
    title: `Edit Kategori ${id}`,
  }
}

export default async function EditCategoryPage({
  params,
}: EditCategoryPageProps) {
  const { id } = await params

  return (
    <Suspense fallback={<CategoryFormSkeleton />}>
      <CategoryForm mode="edit" categoryId={id} />
    </Suspense>
  )
}

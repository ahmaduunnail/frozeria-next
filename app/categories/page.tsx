import { Suspense } from "react"
import Link from "next/link"
import { Plus } from "lucide-react"

import { Button } from "@/app/_components/ui/button"
import { PageWrapper } from "@/app/_components/PageWrapper"
import { CategoryTable } from "@/app/categories/_components/CategoryTable"
import { CategoryTableSkeleton } from "@/app/categories/_components/CategoryTableSkeleton"

export default function CategoriesPage() {
  return (
    <PageWrapper>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-3">
          <p className="page-eyebrow">Manajemen kategori</p>
          <div className="space-y-2">
            <h1 className="page-title">Kategori Produk</h1>
            <p className="page-copy">
              Kelola pengelompokan produk agar pencarian, pelaporan, dan
              pembaruan stok tetap rapi.
            </p>
          </div>
        </div>
        <Button asChild className="h-10 w-fit rounded-xl px-4">
          <Link href="/categories/new" className="flex items-center gap-2">
            <Plus className="h-4 w-4" />
            Tambah Kategori
          </Link>
        </Button>
      </div>
      <Suspense fallback={<CategoryTableSkeleton />}>
        <CategoryTable />
      </Suspense>
    </PageWrapper>
  )
}

import { Suspense } from "react"

import { PageWrapper } from "@/app/_components/PageWrapper"
import { DashboardContent } from "@/app/dashboard/_components/DashboardContent"
import { DashboardSkeleton } from "@/app/dashboard/_components/DashboardSkeleton"

export default function DashboardPage() {
  return (
    <PageWrapper>
      <div className="space-y-3">
        <p className="page-eyebrow">Ikhtisar stok opname</p>
        <div className="space-y-2">
          <h1 className="page-title">Dashboard Inventaris</h1>
          <p className="page-copy">
            Pantau stok, telusuri barang, dan ambil tindakan cepat dari satu
            tampilan kerja yang ringkas.
          </p>
        </div>
      </div>
      <Suspense fallback={<DashboardSkeleton />}>
        <DashboardContent />
      </Suspense>
    </PageWrapper>
  )
}

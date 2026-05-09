"use client"

import { AlertCircle, Package, Layers3, SquareDashed } from "lucide-react"

import { api } from "@/app/_lib/trpc"
import { StatCard } from "@/app/dashboard/_components/StatCard"

export function StatsRow() {
  const { data: stats } = api.item.stats.useQuery()

  if (!stats) {
    return null
  }

  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      <StatCard
        label="Total Barang"
        value={stats.totalItems}
        icon={<Package className="h-5 w-5" />}
      />
      <StatCard
        label="Total Kategori"
        value={stats.totalCategories}
        icon={<Layers3 className="h-5 w-5" />}
      />
      <StatCard
        label="Stok Menipis"
        value={stats.lowStock}
        tone="warning"
        icon={<AlertCircle className="h-5 w-5" />}
      />
      <StatCard
        label="Stok Habis"
        value={stats.outOfStock}
        tone="danger"
        icon={<SquareDashed className="h-5 w-5" />}
      />
    </div>
  )
}

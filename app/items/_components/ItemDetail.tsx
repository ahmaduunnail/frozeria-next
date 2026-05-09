"use client"

import * as React from "react"
import Image from "next/image"
import { useRouter } from "next/navigation"
import { ArrowLeft, Pencil, Trash2, Package2 } from "lucide-react"

import { Badge } from "@/app/_components/ui/badge"
import { Button } from "@/app/_components/ui/button"
import { Card, CardContent } from "@/app/_components/ui/card"
import { ConfirmModal } from "@/app/_components/ConfirmModal"
import { EmptyState } from "@/app/_components/EmptyState"
import { Separator } from "@/app/_components/ui/separator"
import { formatCurrency, formatStockLabel } from "@/app/_lib/format"
import { getCategoryBadgeClass } from "@/app/_lib/category"
import { api } from "@/app/_lib/trpc"
import { ItemDetailSkeleton } from "@/app/items/_components/ItemDetailSkeleton"

type ItemDetailData = {
  _id: string
  name: string
  stock: number
  minStock: number
  unit: string
  sellPrice: number
  buyPrice: number
  weight: string
  storageLocation: string
  description: string
  photoUrl: string
  categoryId: { _id: string; name: string } | null
}

export function ItemDetail({ id }: { id: string }) {
  const router = useRouter()
  const { data: item, isLoading, isError } = api.item.getById.useQuery({ id })
  const utils = api.useUtils()
  const [deleteOpen, setDeleteOpen] = React.useState(false)
  const deleteMutation = api.item.delete.useMutation({
    onSuccess: async () => {
      await utils.item.list.invalidate()
      await utils.item.stats.invalidate()
      router.push("/dashboard")
    },
  })

  const itemData = item as ItemDetailData | undefined

  if (isLoading) {
    return <ItemDetailSkeleton />
  }

  if (isError || !itemData) {
    return (
      <EmptyState
        title="Barang tidak ditemukan"
        description="Data barang yang Anda cari tidak tersedia atau sudah dihapus."
        actionLabel="Kembali ke Dashboard"
        onAction={() => router.push("/dashboard")}
      />
    )
  }

  const categoryName = itemData.categoryId?.name ?? "Tidak berkategori"

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Button
          variant="outline"
          onClick={() => router.back()}
          className="h-10 w-fit rounded-xl px-4"
        >
          <ArrowLeft className="h-4 w-4" />
          Kembali
        </Button>
        <div className="flex flex-wrap gap-2">
          <Button
            variant="outline"
            className="h-10 rounded-xl px-4"
            onClick={() => router.push(`/items/${id}/edit`)}
          >
            <Pencil className="h-4 w-4" />
            Edit Barang
          </Button>
          <Button
            variant="destructive"
            className="h-10 rounded-xl px-4"
            onClick={() => setDeleteOpen(true)}
          >
            <Trash2 className="h-4 w-4" />
            Hapus
          </Button>
        </div>
      </div>

      <Card className="surface-panel gap-0 border-0 py-0 shadow-none">
        <CardContent className="space-y-8 p-6 sm:p-8">
          <div className="grid gap-8 lg:grid-cols-[280px_minmax(0,1fr)]">
            <div className="surface-subtle overflow-hidden bg-muted/40">
              {itemData.photoUrl ? (
                <Image
                  src={itemData.photoUrl}
                  alt={itemData.name}
                  width={512}
                  height={256}
                  className="h-72 w-full object-cover"
                />
              ) : (
                <div className="flex h-72 items-center justify-center text-muted-foreground">
                  <Package2 className="h-14 w-14" />
                </div>
              )}
            </div>
            <div className="space-y-6">
              <div className="space-y-3">
                <p className="page-eyebrow">Detail barang</p>
                <h1 className="page-title text-3xl sm:text-4xl">{itemData.name}</h1>
                <Badge variant="outline" className={getCategoryBadgeClass(categoryName)}>
                  {categoryName}
                </Badge>
              </div>
              <p className="page-copy max-w-none">
                Ringkasan berikut memudahkan pengecekan stok, harga, ukuran, dan
                lokasi penyimpanan tanpa membuka mode edit.
              </p>
              <div className="grid gap-4 md:grid-cols-2">
                <div className="surface-subtle p-4">
                  <p className="text-sm leading-6 text-muted-foreground">Jumlah Stok</p>
                  <p className="mt-2 text-lg leading-7 font-semibold">
                    {formatStockLabel(itemData.stock, itemData.unit)}
                  </p>
                </div>
                <div className="surface-subtle p-4">
                  <p className="text-sm leading-6 text-muted-foreground">Stok Minimum</p>
                  <p className="mt-2 text-lg leading-7 font-semibold">
                    {formatStockLabel(itemData.minStock, itemData.unit)}
                  </p>
                </div>
                <div className="surface-subtle p-4">
                  <p className="text-sm leading-6 text-muted-foreground">Harga Jual</p>
                  <p className="mt-2 text-lg leading-7 font-semibold">
                    {formatCurrency(itemData.sellPrice)}
                  </p>
                </div>
                <div className="surface-subtle p-4">
                  <p className="text-sm leading-6 text-muted-foreground">Harga Beli</p>
                  <p className="mt-2 text-lg leading-7 font-semibold">
                    {formatCurrency(itemData.buyPrice)}
                  </p>
                </div>
                <div className="surface-subtle p-4">
                  <p className="text-sm leading-6 text-muted-foreground">Berat / Ukuran</p>
                  <p className="mt-2 text-lg leading-7 font-semibold">{itemData.weight || "-"}</p>
                </div>
                <div className="surface-subtle p-4">
                  <p className="text-sm leading-6 text-muted-foreground">Lokasi Simpan</p>
                  <p className="mt-2 text-lg leading-7 font-semibold">
                    {itemData.storageLocation || "-"}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <Separator />

          <div className="space-y-3">
            <p className="text-sm font-medium text-muted-foreground">Deskripsi</p>
            <p className="whitespace-pre-line text-sm leading-7">
              {itemData.description || "-"}
            </p>
          </div>
        </CardContent>
      </Card>

      <ConfirmModal
        isOpen={deleteOpen}
        onClose={() => setDeleteOpen(false)}
        onConfirm={() => deleteMutation.mutate({ id })}
        isLoading={deleteMutation.isPending}
        title="Hapus barang?"
        message={`Data ${itemData.name} akan dihapus secara permanen dan foto yang terkait akan ikut dibersihkan.`}
      />
    </div>
  )
}

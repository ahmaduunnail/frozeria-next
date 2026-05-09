"use client"

import * as React from "react"
import { useRouter } from "next/navigation"

import { ConfirmModal } from "@/app/_components/ConfirmModal"
import { EmptyState } from "@/app/_components/EmptyState"
import { Pagination } from "@/app/_components/Pagination"
import {
  Table,
  TableBody,
  TableHead,
  TableHeader,
  TableRow,
} from "@/app/_components/ui/table"
import { api } from "@/app/_lib/trpc"
import {
  ItemTableRow,
  type DashboardItemRow,
} from "@/app/dashboard/_components/ItemTableRow"

export function ItemTable({
  search,
  categoryId,
}: {
  search: string
  categoryId: string
}) {
  const router = useRouter()
  const [page, setPage] = React.useState(1)
  const [deleteTarget, setDeleteTarget] = React.useState<DashboardItemRow | null>(null)
  const utils = api.useUtils()
  const deleteMutation = api.item.delete.useMutation({
    onSuccess: async () => {
      await utils.item.list.invalidate()
      await utils.item.stats.invalidate()
      setDeleteTarget(null)
    },
  })

  const { data: result, isLoading, isError } = api.item.list.useQuery({
    search: search || undefined,
    categoryId: categoryId || undefined,
    page,
    limit: 10,
  })

  const items = (result?.items ?? []) as DashboardItemRow[]

  return (
    <section className="space-y-6">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-1">
          <h2 className="text-2xl leading-tight font-semibold tracking-[-0.03em]">
            Daftar Barang
          </h2>
          <p className="text-sm leading-7 text-muted-foreground">
            Monitor stok aktif, cek kategori, dan buka detail barang untuk
            pembaruan lebih lanjut.
          </p>
        </div>
        {!isLoading && !isError && result ? (
          <p className="text-sm leading-6 text-muted-foreground">
            {result.total} barang terdaftar
          </p>
        ) : null}
      </div>

      {isLoading ? (
        <div className="space-y-3">
          {Array.from({ length: 5 }).map((_, index) => (
            <div key={index} className="surface-subtle h-16 bg-muted/20" />
          ))}
        </div>
      ) : isError ? (
        <EmptyState
          title="Gagal memuat barang"
          description="Terjadi masalah saat mengambil data. Silakan coba lagi."
          actionLabel="Muat Ulang"
          onAction={() => window.location.reload()}
        />
      ) : items.length === 0 ? (
        <EmptyState
          title="Barang belum ditemukan"
          description="Coba ubah kata kunci pencarian atau tambahkan barang baru."
          actionLabel="Tambah Barang"
          onAction={() => router.push("/items/new")}
        />
      ) : (
        <div className="space-y-4">
          <div className="surface-subtle overflow-hidden">
            <Table>
              <TableHeader className="bg-muted/35">
                <TableRow className="hover:bg-transparent">
                  <TableHead className="h-12 px-4 text-xs uppercase tracking-[0.14em] text-muted-foreground">
                    Nama Barang
                  </TableHead>
                  <TableHead className="h-12 px-4 text-xs uppercase tracking-[0.14em] text-muted-foreground">
                    Kategori
                  </TableHead>
                  <TableHead className="h-12 px-4 text-xs uppercase tracking-[0.14em] text-muted-foreground">
                    Stok
                  </TableHead>
                  <TableHead className="h-12 px-4 text-xs uppercase tracking-[0.14em] text-muted-foreground">
                    Satuan
                  </TableHead>
                  <TableHead className="h-12 px-4 text-xs uppercase tracking-[0.14em] text-muted-foreground">
                    Harga Jual
                  </TableHead>
                  <TableHead className="h-12 px-4 text-xs uppercase tracking-[0.14em] text-muted-foreground">
                    Aksi
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {items.map((item) => (
                  <ItemTableRow
                    key={item._id}
                    item={item}
                    onDetail={() => router.push(`/items/${item._id}`)}
                    onEdit={() => router.push(`/items/${item._id}/edit`)}
                    onDelete={() => setDeleteTarget(item)}
                  />
                ))}
              </TableBody>
            </Table>
          </div>
          <Pagination
            page={result?.page ?? 1}
            totalPages={result?.totalPages ?? 1}
            total={result?.total ?? 0}
            limit={10}
            label="barang"
            onPageChange={setPage}
          />
        </div>
      )}

      <ConfirmModal
        isOpen={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={() => {
          if (!deleteTarget) {
            return
          }

          deleteMutation.mutate({ id: deleteTarget._id })
        }}
        isLoading={deleteMutation.isPending}
        message={`Data ${deleteTarget?.name ?? "barang ini"} akan dihapus secara permanen dan tidak dapat dikembalikan.`}
      />
    </section>
  )
}

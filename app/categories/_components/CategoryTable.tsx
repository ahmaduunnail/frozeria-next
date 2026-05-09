"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { Pencil, Trash2, Search } from "lucide-react"

import { Button } from "@/app/_components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/app/_components/ui/card"
import { ConfirmModal } from "@/app/_components/ConfirmModal"
import { EmptyState } from "@/app/_components/EmptyState"
import { Input } from "@/app/_components/ui/input"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/app/_components/ui/table"
import { useDebounce } from "@/app/_hooks/useDebounce"
import { formatDate } from "@/app/_lib/format"
import { api } from "@/app/_lib/trpc"

type CategoryRow = {
  _id: string
  name: string
  description: string
  createdAt: string
  itemCount: number
}

export function CategoryTable() {
  const router = useRouter()
  const [search, setSearch] = React.useState("")
  const debouncedSearch = useDebounce(search, 400)
  const [deleteTarget, setDeleteTarget] = React.useState<CategoryRow | null>(null)
  const utils = api.useUtils()
  const deleteMutation = api.category.delete.useMutation({
    onSuccess: async () => {
      await utils.category.list.invalidate()
      await utils.item.list.invalidate()
      await utils.item.stats.invalidate()
      setDeleteTarget(null)
    },
  })

  const { data: categoriesData = [], isLoading, isError } = api.category.list.useQuery({
    search: debouncedSearch || undefined,
  })
  const categories = categoriesData as CategoryRow[]

  return (
    <Card className="surface-panel gap-0 border-0 py-0 shadow-none">
      <CardHeader className="gap-6 px-6 py-6 sm:px-8 sm:py-8">
        <div className="space-y-1">
          <CardTitle className="text-2xl leading-tight font-semibold tracking-[-0.03em]">
            Daftar Kategori
          </CardTitle>
          <p className="text-sm leading-7 text-muted-foreground">
            Kategori aktif membantu penyaringan barang dan menjaga struktur data
            inventaris tetap konsisten.
          </p>
        </div>
        <div className="relative max-w-md">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Cari kategori..."
            className="h-10 rounded-xl bg-background pl-9"
          />
        </div>
      </CardHeader>
      <CardContent className="space-y-6 px-6 pb-6 sm:px-8 sm:pb-8">
        {isLoading ? (
          <div className="space-y-3">
            {Array.from({ length: 5 }).map((_, index) => (
              <div key={index} className="surface-subtle h-16 bg-muted/20" />
            ))}
          </div>
        ) : isError ? (
          <EmptyState
            title="Gagal memuat kategori"
            description="Terjadi masalah saat mengambil data. Silakan coba lagi."
            actionLabel="Muat Ulang"
            onAction={() => window.location.reload()}
          />
        ) : categories.length === 0 ? (
          <EmptyState
            title="Kategori belum ditemukan"
            description="Buat kategori baru untuk membantu pengelompokan barang."
            actionLabel="Tambah Kategori"
            onAction={() => router.push("/categories/new")}
          />
        ) : (
          <div className="space-y-4">
            <div className="surface-subtle overflow-hidden">
              <Table>
                <TableHeader className="bg-muted/35">
                  <TableRow className="hover:bg-transparent">
                    <TableHead className="h-12 px-4 text-xs uppercase tracking-[0.14em] text-muted-foreground">
                      Nama Kategori
                    </TableHead>
                    <TableHead className="h-12 px-4 text-xs uppercase tracking-[0.14em] text-muted-foreground">
                      Jumlah Barang
                    </TableHead>
                    <TableHead className="h-12 px-4 text-xs uppercase tracking-[0.14em] text-muted-foreground">
                      Dibuat
                    </TableHead>
                    <TableHead className="h-12 px-4 text-xs uppercase tracking-[0.14em] text-muted-foreground">
                      Aksi
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {categories.map((category) => (
                    <TableRow key={category._id} className="bg-background/60">
                      <TableCell className="px-4 py-4">
                        <div className="space-y-1">
                          <p className="font-medium leading-6">{category.name}</p>
                          <p className="text-xs leading-5 text-muted-foreground">
                            {category.description || "Belum ada deskripsi kategori."}
                          </p>
                        </div>
                      </TableCell>
                      <TableCell className="px-4 py-4 font-medium">
                        {category.itemCount} barang
                      </TableCell>
                      <TableCell className="px-4 py-4 text-muted-foreground">
                        {formatDate(category.createdAt)}
                      </TableCell>
                      <TableCell className="px-4 py-4">
                        <div className="flex flex-wrap gap-2">
                          <Button
                            variant="ghost"
                            size="sm"
                            className="rounded-xl px-3"
                            onClick={() => router.push(`/categories/${category._id}/edit`)}
                          >
                            <Pencil className="h-4 w-4" />
                            Edit
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="rounded-xl px-3 text-destructive hover:text-destructive"
                            onClick={() => setDeleteTarget(category)}
                          >
                            <Trash2 className="h-4 w-4" />
                            Hapus
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
            <p className="text-sm leading-6 text-muted-foreground">
              {categories.length} kategori terdaftar
            </p>
          </div>
        )}
      </CardContent>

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
        title="Hapus kategori?"
        message={`Kategori ${deleteTarget?.name ?? "ini"} akan dihapus. Barang yang terkait tidak akan ikut terhapus.`}
      />
    </Card>
  )
}

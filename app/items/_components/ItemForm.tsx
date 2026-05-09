"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm, type Resolver } from "react-hook-form"

import { Button } from "@/app/_components/ui/button"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/app/_components/ui/form"
import { Input } from "@/app/_components/ui/input"
import { PageWrapper } from "@/app/_components/PageWrapper"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/app/_components/ui/select"
import { Textarea } from "@/app/_components/ui/textarea"
import { ImageUpload } from "@/app/items/_components/ImageUpload"
import {
  createItemSchema,
  type CreateItemInput,
} from "@/backend/validators/item.schema"
import { api } from "@/app/_lib/trpc"
import { ItemFormSkeleton } from "@/app/items/_components/ItemFormSkeleton"

type CategoryOption = {
  _id: string
  name: string
}

type ItemQueryData = {
  _id: string
  name: string
  categoryId: { _id: string; name: string } | null
  stock: number
  minStock: number
  unit: string
  sellPrice: number
  buyPrice: number
  weight: string
  storageLocation: string
  description: string
  photoUrl: string
}

type ItemInitialData = {
  id?: string
  name: string
  categoryId: { _id: string; name: string } | string | null
  stock: number
  minStock?: number
  unit: string
  sellPrice: number
  buyPrice?: number
  weight?: string
  storageLocation?: string
  description?: string
  photoUrl?: string
}

export function ItemForm({
  mode,
  initialData,
  itemId,
}: {
  mode: "create" | "edit"
  initialData?: ItemInitialData
  itemId?: string
}) {
  const router = useRouter()
  const utils = api.useUtils()
  const { data: categoriesData = [] } = api.category.list.useQuery({
    search: undefined,
  })
  const { data: fetchedItem } = api.item.getById.useQuery(
    { id: itemId ?? "" },
    { enabled: mode === "edit" && !initialData && Boolean(itemId) }
  )
  const fetchedItemData = fetchedItem as ItemQueryData | undefined
  const categories = categoriesData as CategoryOption[]
  const resolvedInitialData = React.useMemo<ItemInitialData | undefined>(() => {
    if (initialData) {
      return initialData
    }

    if (!fetchedItemData) {
      return undefined
    }

    return {
      id: String(fetchedItemData._id),
      name: fetchedItemData.name,
      categoryId: fetchedItemData.categoryId
        ? {
            _id: String(fetchedItemData.categoryId._id),
            name: fetchedItemData.categoryId.name,
          }
        : null,
      stock: fetchedItemData.stock,
      minStock: fetchedItemData.minStock,
      unit: fetchedItemData.unit,
      sellPrice: fetchedItemData.sellPrice,
      buyPrice: fetchedItemData.buyPrice,
      weight: fetchedItemData.weight,
      storageLocation: fetchedItemData.storageLocation,
      description: fetchedItemData.description,
      photoUrl: fetchedItemData.photoUrl,
    }
  }, [fetchedItemData, initialData])
  const createMutation = api.item.create.useMutation({
    onSuccess: async () => {
      await utils.item.list.invalidate()
      await utils.item.stats.invalidate()
      router.push("/dashboard")
    },
  })
  const updateMutation = api.item.update.useMutation({
    onSuccess: async () => {
      await utils.item.list.invalidate()
      await utils.item.stats.invalidate()
      const nextId = resolvedInitialData?.id ?? itemId
      router.push(nextId ? `/items/${nextId}` : "/dashboard")
    },
  })

  const form = useForm<CreateItemInput>({
    resolver: zodResolver(createItemSchema) as Resolver<CreateItemInput>,
    defaultValues: {
      name: resolvedInitialData?.name ?? "",
      categoryId:
        typeof resolvedInitialData?.categoryId === "string"
          ? resolvedInitialData.categoryId
          : (resolvedInitialData?.categoryId?._id ?? ""),
      stock: resolvedInitialData?.stock ?? 0,
      minStock: resolvedInitialData?.minStock ?? 0,
      unit: resolvedInitialData?.unit ?? "",
      sellPrice: resolvedInitialData?.sellPrice ?? 0,
      buyPrice: resolvedInitialData?.buyPrice ?? 0,
      weight: resolvedInitialData?.weight ?? "",
      storageLocation: resolvedInitialData?.storageLocation ?? "",
      description: resolvedInitialData?.description ?? "",
      photoUrl: resolvedInitialData?.photoUrl ?? "",
    },
  })

  React.useEffect(() => {
    form.reset({
      name: resolvedInitialData?.name ?? "",
      categoryId:
        typeof resolvedInitialData?.categoryId === "string"
          ? resolvedInitialData.categoryId
          : (resolvedInitialData?.categoryId?._id ?? ""),
      stock: resolvedInitialData?.stock ?? 0,
      minStock: resolvedInitialData?.minStock ?? 0,
      unit: resolvedInitialData?.unit ?? "",
      sellPrice: resolvedInitialData?.sellPrice ?? 0,
      buyPrice: resolvedInitialData?.buyPrice ?? 0,
      weight: resolvedInitialData?.weight ?? "",
      storageLocation: resolvedInitialData?.storageLocation ?? "",
      description: resolvedInitialData?.description ?? "",
      photoUrl: resolvedInitialData?.photoUrl ?? "",
    })
  }, [form, resolvedInitialData])

  const isLoadingEdit =
    mode === "edit" && !resolvedInitialData && Boolean(itemId)

  if (isLoadingEdit) {
    return (
      <PageWrapper>
        <div className="space-y-3">
          <p className="page-eyebrow">Barang</p>
          <div className="space-y-2">
            <h1 className="page-title">Edit Barang</h1>
            <p className="page-copy">
              Perbarui rincian produk, stok, dan lokasi penyimpanan dengan
              struktur data yang konsisten.
            </p>
          </div>
        </div>
        <ItemFormSkeleton />
      </PageWrapper>
    )
  }

  const isPending = createMutation.isPending || updateMutation.isPending

  return (
    <PageWrapper>
      <div className="space-y-3">
        <p className="page-eyebrow">Barang</p>
        <div className="space-y-2">
          <h1 className="page-title">
            {mode === "create" ? "Tambah Barang" : "Edit Barang"}
          </h1>
          <p className="page-copy">
            Catat data barang dengan lengkap agar proses opname, pencarian, dan
            evaluasi stok tetap akurat.
          </p>
        </div>
      </div>

      <div className="surface-panel p-6 sm:p-8">
        <Form {...form}>
          <form
            className="space-y-8"
            onSubmit={form.handleSubmit((values) => {
              if (mode === "edit") {
                if (!resolvedInitialData?.id && !itemId) {
                  return
                }

                updateMutation.mutate({
                  id: resolvedInitialData?.id ?? itemId ?? "",
                  ...values,
                })
                return
              }

              createMutation.mutate(values)
            })}
          >
            <section className="surface-subtle space-y-6 p-6">
              <div className="space-y-1">
                <h2 className="text-lg leading-7 font-semibold">
                  Identitas Barang
                </h2>
                <p className="text-sm leading-7 text-muted-foreground">
                  Unggah foto seperlunya lalu pastikan nama, kategori, dan
                  satuan mengikuti standar pencatatan toko.
                </p>
              </div>

              <FormField
                control={form.control}
                name="photoUrl"
                render={({ field }) => (
                  <FormItem className="space-y-2">
                    <FormLabel>Foto Barang</FormLabel>
                    <FormControl>
                      <ImageUpload
                        value={field.value}
                        onChange={field.onChange}
                        disabled={isPending}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem className="space-y-2">
                    <FormLabel>
                      Nama barang <span className="text-destructive">*</span>
                    </FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Ayam nugget crispy"
                        className="h-10 rounded-xl"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="grid gap-6 md:grid-cols-2">
                <FormField
                  control={form.control}
                  name="categoryId"
                  render={({ field }) => (
                    <FormItem className="space-y-2">
                      <FormLabel>
                        Kategori <span className="text-destructive">*</span>
                      </FormLabel>
                      <FormControl>
                        <Select
                          value={field.value}
                          onValueChange={field.onChange}
                        >
                          <SelectTrigger className="w-full rounded-xl bg-background">
                            <SelectValue placeholder="Pilih kategori" />
                          </SelectTrigger>
                          <SelectContent>
                            {categories.map((category) => (
                              <SelectItem
                                key={category._id}
                                value={category._id}
                              >
                                {category.name}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="unit"
                  render={({ field }) => (
                    <FormItem className="space-y-2">
                      <FormLabel>
                        Satuan <span className="text-destructive">*</span>
                      </FormLabel>
                      <FormControl>
                        <Input
                          placeholder="pcs"
                          className="h-10 rounded-xl"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            </section>

            <section className="surface-subtle space-y-6 p-6">
              <div className="space-y-1">
                <h2 className="text-lg leading-7 font-semibold">
                  Stok dan Harga
                </h2>
                <p className="text-sm leading-7 text-muted-foreground">
                  Simpan angka stok dan harga dengan format yang rapi agar
                  evaluasi margin dan kebutuhan restock tetap akurat.
                </p>
              </div>

              <div className="grid gap-6 md:grid-cols-2">
                <FormField
                  control={form.control}
                  name="stock"
                  render={({ field }) => (
                    <FormItem className="space-y-2">
                      <FormLabel>
                        Jumlah stok <span className="text-destructive">*</span>
                      </FormLabel>
                      <FormControl>
                        <Input
                          type="number"
                          min="0"
                          inputMode="numeric"
                          className="h-10 rounded-xl"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="minStock"
                  render={({ field }) => (
                    <FormItem className="space-y-2">
                      <FormLabel>Stok minimum</FormLabel>
                      <FormControl>
                        <Input
                          type="number"
                          min="0"
                          inputMode="numeric"
                          className="h-10 rounded-xl"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <div className="grid gap-6 md:grid-cols-2">
                <FormField
                  control={form.control}
                  name="sellPrice"
                  render={({ field }) => (
                    <FormItem className="space-y-2">
                      <FormLabel>
                        Harga jual (Rp){" "}
                        <span className="text-destructive">*</span>
                      </FormLabel>
                      <FormControl>
                        <Input
                          type="number"
                          min="0"
                          inputMode="numeric"
                          className="h-10 rounded-xl"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="buyPrice"
                  render={({ field }) => (
                    <FormItem className="space-y-2">
                      <FormLabel>Harga beli (Rp)</FormLabel>
                      <FormControl>
                        <Input
                          type="number"
                          min="0"
                          inputMode="numeric"
                          className="h-10 rounded-xl"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            </section>

            <section className="surface-subtle space-y-6 p-6">
              <div className="space-y-1">
                <h2 className="text-lg leading-7 font-semibold">
                  Detail Tambahan
                </h2>
                <p className="text-sm leading-7 text-muted-foreground">
                  Lengkapi ukuran, lokasi penyimpanan, dan catatan produk bila
                  dibutuhkan saat operasional.
                </p>
              </div>

              <div className="grid gap-6 md:grid-cols-2">
                <FormField
                  control={form.control}
                  name="weight"
                  render={({ field }) => (
                    <FormItem className="space-y-2">
                      <FormLabel>Berat / ukuran</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="500 gram"
                          className="h-10 rounded-xl"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="storageLocation"
                  render={({ field }) => (
                    <FormItem className="space-y-2">
                      <FormLabel>Lokasi simpan</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="Rak A-3"
                          className="h-10 rounded-xl"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <FormField
                control={form.control}
                name="description"
                render={({ field }) => (
                  <FormItem className="space-y-2">
                    <FormLabel>Deskripsi</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Deskripsi produk..."
                        className="min-h-28 rounded-xl"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </section>

            <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
              <Button
                type="button"
                variant="outline"
                className="h-10 rounded-xl px-4"
                onClick={() => router.back()}
              >
                Batal
              </Button>
              <Button
                type="submit"
                className="h-10 rounded-xl px-4"
                disabled={isPending}
              >
                {isPending ? "Menyimpan..." : "Simpan Barang"}
              </Button>
            </div>
          </form>
        </Form>
      </div>
    </PageWrapper>
  )
}

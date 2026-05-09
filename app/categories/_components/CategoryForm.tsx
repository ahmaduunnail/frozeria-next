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
import { Textarea } from "@/app/_components/ui/textarea"
import {
  createCategorySchema,
  type CreateCategoryInput,
} from "@/backend/validators/category.schema"
import { api } from "@/app/_lib/trpc"
import { CategoryFormSkeleton } from "@/app/categories/_components/CategoryFormSkeleton"

type CategoryFormValues = CreateCategoryInput
type CategoryFormData = {
  id?: string
  name: string
  description?: string
}

export function CategoryForm({
  mode,
  initialData,
  categoryId,
}: {
  mode: "create" | "edit"
  initialData?: {
    id?: string
    name: string
    description?: string
  }
  categoryId?: string
}) {
  const router = useRouter()
  const utils = api.useUtils()
  const { data: fetchedCategory } = api.category.getById.useQuery(
    { id: categoryId ?? "" },
    { enabled: mode === "edit" && !initialData && Boolean(categoryId) }
  )
  const resolvedInitialData = React.useMemo<CategoryFormData | undefined>(() => {
    if (initialData) {
      return initialData
    }

    if (!fetchedCategory) {
      return undefined
    }

    return {
      id: String(fetchedCategory._id),
      name: fetchedCategory.name,
      description: fetchedCategory.description ?? "",
    }
  }, [fetchedCategory, initialData])
  const createMutation = api.category.create.useMutation({
    onSuccess: async () => {
      await utils.category.list.invalidate()
      router.push("/categories")
    },
  })
  const updateMutation = api.category.update.useMutation({
    onSuccess: async () => {
      await utils.category.list.invalidate()
      router.push("/categories")
    },
  })

  const form = useForm<CategoryFormValues>({
    resolver: zodResolver(createCategorySchema) as Resolver<CategoryFormValues>,
    defaultValues: {
      name: resolvedInitialData?.name ?? "",
      description: resolvedInitialData?.description ?? "",
    },
  })

  React.useEffect(() => {
    form.reset({
      name: resolvedInitialData?.name ?? "",
      description: resolvedInitialData?.description ?? "",
    })
  }, [form, resolvedInitialData])

  const isLoadingEdit = mode === "edit" && !resolvedInitialData && Boolean(categoryId)

  if (isLoadingEdit) {
    return (
      <PageWrapper>
        <div className="space-y-3">
          <p className="page-eyebrow">Kategori</p>
          <div className="space-y-2">
            <h1 className="page-title">Edit Kategori</h1>
            <p className="page-copy">
              Perbarui nama dan deskripsi kategori agar struktur katalog tetap
              mudah dipahami tim operasional.
            </p>
          </div>
        </div>
        <CategoryFormSkeleton />
      </PageWrapper>
    )
  }

  return (
    <PageWrapper>
      <div className="space-y-3">
        <p className="page-eyebrow">Kategori</p>
        <div className="space-y-2">
          <h1 className="page-title">
            {mode === "create" ? "Tambah Kategori" : "Edit Kategori"}
          </h1>
          <p className="page-copy">
            Gunakan kategori yang jelas dan konsisten agar barang lebih mudah
            dicari, difilter, dan dikelola.
          </p>
        </div>
      </div>

      <div className="surface-panel p-6 sm:p-8">
        <Form {...form}>
          <form
            className="space-y-8"
            onSubmit={form.handleSubmit((values) => {
              if (mode === "edit") {
                if (!resolvedInitialData?.id && !categoryId) {
                  return
                }

                updateMutation.mutate({
                  id: resolvedInitialData?.id ?? categoryId ?? "",
                  ...values,
                })
                return
              }

              createMutation.mutate(values)
            })}
          >
            <section className="surface-subtle space-y-6 p-6">
              <div className="space-y-1">
                <h2 className="text-lg leading-7 font-semibold">Informasi Kategori</h2>
                <p className="text-sm leading-7 text-muted-foreground">
                  Tulis nama yang singkat dan deskripsi yang cukup untuk
                  membedakan kelompok produk.
                </p>
              </div>

              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem className="space-y-2">
                    <FormLabel>
                      Nama kategori <span className="text-destructive">*</span>
                    </FormLabel>
                    <FormControl>
                      <Input placeholder="Ayam" className="h-10 rounded-xl" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="description"
                render={({ field }) => (
                  <FormItem className="space-y-2">
                    <FormLabel>Deskripsi (opsional)</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Produk berbahan dasar ayam beku..."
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
                disabled={createMutation.isPending || updateMutation.isPending}
              >
                {createMutation.isPending || updateMutation.isPending
                  ? "Menyimpan..."
                  : "Simpan Kategori"}
              </Button>
            </div>
          </form>
        </Form>
      </div>
    </PageWrapper>
  )
}

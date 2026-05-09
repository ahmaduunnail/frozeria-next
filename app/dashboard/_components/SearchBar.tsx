"use client"

import { Search } from "lucide-react"

import { Button } from "@/app/_components/ui/button"
import { Input } from "@/app/_components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/app/_components/ui/select"
import { api } from "@/app/_lib/trpc"

type CategoryOption = {
  _id: string
  name: string
}

export function SearchBar({
  search,
  categoryId,
  onSearchChange,
  onCategoryChange,
}: {
  search: string
  categoryId: string
  onSearchChange: (value: string) => void
  onCategoryChange: (value: string) => void
}) {
  const { data: categoriesData = [] } = api.category.list.useQuery({
    search: undefined,
  })
  const categories = categoriesData as CategoryOption[]

  return (
    <form
      className="surface-subtle grid gap-4 p-4 lg:grid-cols-[minmax(0,1fr)_240px_auto]"
      onSubmit={(event) => {
        event.preventDefault()
      }}
    >
      <div className="space-y-2">
        <p className="text-xs font-medium tracking-[0.14em] text-muted-foreground uppercase">
          Pencarian barang
        </p>
        <div className="relative">
          <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={search}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Cari nama barang..."
            className="h-10 rounded-xl bg-background pl-9"
          />
        </div>
      </div>
      <div className="space-y-2">
        <p className="text-xs font-medium tracking-[0.14em] text-muted-foreground uppercase">
          Filter kategori
        </p>
        <Select value={categoryId} onValueChange={onCategoryChange}>
          <SelectTrigger className="w-full rounded-xl bg-background">
            <SelectValue placeholder="Semua kategori" />
          </SelectTrigger>
          <SelectContent>
            {categories.map((category) => (
              <SelectItem key={category._id} value={category._id}>
                {category.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <div className="flex items-end">
        <Button
          type="submit"
          variant="outline"
          className="h-10 w-full rounded-xl px-4 lg:w-auto"
        >
          Cari
        </Button>
      </div>
    </form>
  )
}

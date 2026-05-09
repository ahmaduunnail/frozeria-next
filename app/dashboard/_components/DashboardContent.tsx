"use client"

import * as React from "react"

import { useDebounce } from "@/app/_hooks/useDebounce"
import { ItemTable } from "@/app/dashboard/_components/ItemTable"
import { SearchBar } from "@/app/dashboard/_components/SearchBar"
import { StatsRow } from "@/app/dashboard/_components/StatsRow"

export function DashboardContent() {
  const [search, setSearch] = React.useState("")
  const [categoryId, setCategoryId] = React.useState("")
  const debouncedSearch = useDebounce(search, 400)

  return (
    <div className="space-y-8">
      <StatsRow />
      <section className="surface-panel space-y-6 p-6 sm:p-8">
        <SearchBar
          search={search}
          categoryId={categoryId}
          onSearchChange={setSearch}
          onCategoryChange={setCategoryId}
        />
        <ItemTable
          key={`${debouncedSearch}:${categoryId}`}
          search={debouncedSearch}
          categoryId={categoryId}
        />
      </section>
    </div>
  )
}

"use client"

import { Eye, Pencil, Trash2 } from "lucide-react"

import { Badge } from "@/app/_components/ui/badge"
import { Button } from "@/app/_components/ui/button"
import { TableCell, TableRow } from "@/app/_components/ui/table"
import { formatCurrency } from "@/app/_lib/format"
import { getCategoryBadgeClass, getStockTone } from "@/app/_lib/category"

export type DashboardItemRow = {
  _id: string
  name: string
  stock: number
  minStock: number
  unit: string
  sellPrice: number
  categoryId: { _id: string; name: string } | null
}

export function ItemTableRow({
  item,
  onDetail,
  onEdit,
  onDelete,
}: {
  item: DashboardItemRow
  onDetail: () => void
  onEdit: () => void
  onDelete: () => void
}) {
  const categoryName = item.categoryId?.name ?? "Tidak berkategori"

  return (
    <TableRow className="bg-background/60">
      <TableCell className="px-4 py-4">
        <div className="space-y-1">
          <p className="font-medium leading-6 text-foreground">{item.name}</p>
          <p className="text-xs leading-5 text-muted-foreground">
            ID barang: {item._id}
          </p>
        </div>
      </TableCell>
      <TableCell className="px-4 py-4">
        <Badge variant="outline" className={getCategoryBadgeClass(categoryName)}>
          {categoryName}
        </Badge>
      </TableCell>
      <TableCell
        className={`px-4 py-4 font-medium ${getStockTone(item.stock, item.minStock)}`}
      >
        {item.stock}
      </TableCell>
      <TableCell className="px-4 py-4 text-muted-foreground">{item.unit}</TableCell>
      <TableCell className="px-4 py-4 font-medium">
        {formatCurrency(item.sellPrice)}
      </TableCell>
      <TableCell className="px-4 py-4">
        <div className="flex flex-wrap gap-2">
          <Button
            variant="ghost"
            size="sm"
            className="rounded-xl px-3"
            onClick={onDetail}
          >
            <Eye className="h-4 w-4" />
            Detail
          </Button>
          <Button
            variant="ghost"
            size="sm"
            className="rounded-xl px-3"
            onClick={onEdit}
          >
            <Pencil className="h-4 w-4" />
            Edit
          </Button>
          <Button
            variant="ghost"
            size="sm"
            className="rounded-xl px-3 text-destructive hover:text-destructive"
            onClick={onDelete}
          >
            <Trash2 className="h-4 w-4" />
            Hapus
          </Button>
        </div>
      </TableCell>
    </TableRow>
  )
}

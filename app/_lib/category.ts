const BADGE_PALETTE = [
  "bg-blue-100 text-blue-700 border-blue-200",
  "bg-emerald-100 text-emerald-700 border-emerald-200",
  "bg-amber-100 text-amber-700 border-amber-200",
  "bg-purple-100 text-purple-700 border-purple-200",
  "bg-rose-100 text-rose-700 border-rose-200",
  "bg-teal-100 text-teal-700 border-teal-200",
  "bg-slate-100 text-slate-700 border-slate-200",
]

export function getCategoryBadgeClass(name: string) {
  if (!name) {
    return BADGE_PALETTE[0]
  }

  const index = Math.abs(name.charCodeAt(0)) % BADGE_PALETTE.length
  return BADGE_PALETTE[index]
}

export function getStockTone(stock: number, minStock: number) {
  if (stock === 0) {
    return "text-destructive"
  }

  if (stock <= minStock) {
    return "text-amber-600"
  }

  return "text-foreground"
}

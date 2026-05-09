import type { ReactNode } from "react"

import { Card, CardContent } from "@/app/_components/ui/card"
import { cn } from "@/app/_lib/utils"

export function StatCard({
  label,
  value,
  icon,
  tone = "default",
}: {
  label: string
  value: string | number
  icon?: ReactNode
  tone?: "default" | "success" | "warning" | "danger"
}) {
  const toneClass =
    tone === "success"
      ? "border-emerald-200/80 bg-emerald-50 text-emerald-700 dark:border-emerald-400/20 dark:bg-emerald-500/10 dark:text-emerald-300"
      : tone === "warning"
        ? "border-amber-200/80 bg-amber-50 text-amber-700 dark:border-amber-400/20 dark:bg-amber-500/10 dark:text-amber-300"
        : tone === "danger"
          ? "border-rose-200/80 bg-rose-50 text-rose-700 dark:border-rose-400/20 dark:bg-rose-500/10 dark:text-rose-300"
          : "border-border/80 bg-muted/70 text-muted-foreground"

  return (
    <Card className="surface-panel overflow-hidden">
      <CardContent className="flex items-center justify-between gap-4 p-6">
        <div className="space-y-2">
          <p className="text-sm leading-6 text-muted-foreground">{label}</p>
          <p className="font-heading text-3xl leading-none font-semibold tracking-[-0.03em]">
            {value}
          </p>
        </div>
        {icon ? (
          <div
            className={cn(
              "flex size-11 items-center justify-center rounded-[calc(var(--radius)*1.1)] border",
              toneClass
            )}
          >
            {icon}
          </div>
        ) : null}
      </CardContent>
    </Card>
  )
}

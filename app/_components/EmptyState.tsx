import { Box } from "lucide-react"

import { Button } from "@/app/_components/ui/button"
import { Card, CardContent } from "@/app/_components/ui/card"

export function EmptyState({
  title,
  description,
  actionLabel,
  onAction,
}: {
  title: string
  description: string
  actionLabel?: string
  onAction?: () => void
}) {
  return (
    <Card className="surface-panel border-dashed shadow-none">
      <CardContent className="flex flex-col items-center gap-6 p-8 text-center sm:p-10">
        <div className="flex size-16 items-center justify-center rounded-[calc(var(--radius)*1.25)] bg-secondary text-muted-foreground">
          <Box className="h-6 w-6" />
        </div>
        <div className="space-y-2">
          <h3 className="font-heading text-xl font-semibold tracking-[-0.02em]">{title}</h3>
          <p className="max-w-md text-sm leading-7 text-muted-foreground">{description}</p>
        </div>
        {actionLabel && onAction ? (
          <Button onClick={onAction} className="rounded-xl px-4">
            {actionLabel}
          </Button>
        ) : null}
      </CardContent>
    </Card>
  )
}

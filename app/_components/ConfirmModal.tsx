"use client"

import { AlertTriangle } from "lucide-react"

import { Button } from "@/app/_components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/app/_components/ui/dialog"

export function ConfirmModal({
  isOpen,
  onClose,
  onConfirm,
  title = "Hapus barang?",
  message,
  isLoading = false,
}: {
  isOpen: boolean
  onClose: () => void
  onConfirm: () => void
  title?: string
  message: string
  isLoading?: boolean
}) {
  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-md rounded-[calc(var(--radius)*1.5)] p-6">
        <DialogHeader className="gap-4">
          <div className="flex items-start gap-4">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-700">
              <AlertTriangle className="h-5 w-5" />
            </div>
            <div className="space-y-2">
            <DialogTitle>{title}</DialogTitle>
              <p className="text-sm leading-6 text-muted-foreground">{message}</p>
            </div>
          </div>
        </DialogHeader>
        <DialogFooter className="gap-2 pt-2 sm:gap-2">
          <Button variant="outline" onClick={onClose} disabled={isLoading}>
            Batal
          </Button>
          <Button variant="destructive" onClick={onConfirm} disabled={isLoading}>
            {isLoading ? "Menghapus..." : "Ya, Hapus"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

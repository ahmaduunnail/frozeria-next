"use client"

import * as React from "react"
import Image from "next/image"
import { Upload, X, Image as ImageIcon } from "lucide-react"

import { Button } from "@/app/_components/ui/button"
import { Card, CardContent } from "@/app/_components/ui/card"
import { cn } from "@/app/_lib/utils"

const MAX_FILE_SIZE = 2 * 1024 * 1024
const ALLOWED_TYPES = ["image/jpeg", "image/png"]

export function ImageUpload({
  value,
  onChange,
  disabled,
}: {
  value?: string
  onChange: (value: string) => void
  disabled?: boolean
}) {
  const inputRef = React.useRef<HTMLInputElement>(null)
  const [isUploading, setIsUploading] = React.useState(false)
  const [error, setError] = React.useState<string | null>(null)
  const [dragging, setDragging] = React.useState(false)

  async function uploadFile(file: File) {
    if (!ALLOWED_TYPES.includes(file.type)) {
      setError("Format file harus JPG atau PNG.")
      return
    }

    if (file.size > MAX_FILE_SIZE) {
      setError("Ukuran file maksimal 2 MB.")
      return
    }

    setError(null)
    setIsUploading(true)

    try {
      const formData = new FormData()
      formData.append("file", file)

      const response = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      })

      if (!response.ok) {
        throw new Error("Gagal mengunggah foto.")
      }

      const data = (await response.json()) as { url: string }
      onChange(data.url)
    } catch (uploadError) {
      setError(
        uploadError instanceof Error
          ? uploadError.message
          : "Gagal mengunggah foto."
      )
    } finally {
      setIsUploading(false)
    }
  }

  return (
    <div className="space-y-3">
      <Card
        className={cn(
          "surface-subtle border-dashed bg-background/80 transition-colors",
          dragging && "border-primary bg-primary/5"
        )}
        onDragEnter={(event) => {
          event.preventDefault()
          setDragging(true)
        }}
        onDragOver={(event) => {
          event.preventDefault()
          setDragging(true)
        }}
        onDragLeave={(event) => {
          event.preventDefault()
          setDragging(false)
        }}
        onDrop={(event) => {
          event.preventDefault()
          setDragging(false)
          const file = event.dataTransfer.files[0]
          if (file) {
            void uploadFile(file)
          }
        }}
        onClick={() => inputRef.current?.click()}
      >
        <CardContent className="flex cursor-pointer flex-col items-center gap-6 p-6 text-center sm:p-8">
          {value ? (
            <div className="relative overflow-hidden rounded-[calc(var(--radius)*1.25)] border">
              <Image
                src={value}
                alt="Preview foto barang"
                width={384}
                height={192}
                className="h-52 w-full max-w-sm object-cover"
              />
              <button
                type="button"
                className="absolute right-2 top-2 rounded-full bg-background/90 p-2 text-foreground shadow-sm"
                onClick={(event) => {
                  event.stopPropagation()
                  onChange("")
                }}
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          ) : (
            <div className="flex size-16 items-center justify-center rounded-[calc(var(--radius)*1.25)] bg-muted text-muted-foreground">
              <ImageIcon className="h-7 w-7" />
            </div>
          )}
          <div className="space-y-2">
            <p className="font-medium leading-6">
              Klik untuk memilih foto, atau seret file ke sini
            </p>
            <p className="text-sm leading-6 text-muted-foreground">
              Format: JPG, PNG - Maks. 2 MB
            </p>
          </div>
          <Button
            type="button"
            variant="outline"
            className="h-10 rounded-xl px-4"
            disabled={disabled || isUploading}
          >
            <Upload className="h-4 w-4" />
            {isUploading ? "Mengunggah..." : "Pilih Foto"}
          </Button>
        </CardContent>
      </Card>
      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png"
        className="hidden"
        disabled={disabled || isUploading}
        onChange={(event) => {
          const file = event.target.files?.[0]
          if (file) {
            void uploadFile(file)
          }
          event.currentTarget.value = ""
        }}
      />
      {error ? <p className="text-sm font-medium text-destructive">{error}</p> : null}
    </div>
  )
}
